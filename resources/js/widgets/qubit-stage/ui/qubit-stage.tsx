import { Html, Line } from "@react-three/drei";
import { Canvas, type ThreeEvent, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { type ReactNode, useRef, useState } from "react";
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Color,
  type Group,
  LineBasicMaterial,
  type Mesh,
  type Quaternion,
  type Ray,
  Line as ThreeLine,
  Vector2,
  Vector3,
} from "three";
import { SCENE } from "@/shared/config/scene";
import { SCREEN_VERTEX } from "@/shared/lib/screen-vertex";
import { isSideBySide } from "@/shared/lib/side-by-side";
import { BACKDROP_FRAGMENT, SHELL_FRAGMENT, SHELL_VERTEX } from "../lib/shaders";

const SEGMENTS = 96;
const TRAIL = 90;
const MERIDIANS = 6;
const PARALLELS = [
  0.5,
  1,
  1.5708,
  2.1416,
  2.6416,
];
const UP = new Vector3(0, 1, 0);

type Direction = [
  number,
  number,
  number,
];

const meridian = (phi: number): Direction[] => {
  return Array.from(
    {
      length: SEGMENTS + 1,
    },
    (_, index): Direction => {
      const theta = (index / SEGMENTS) * Math.PI * 2;

      return [
        Math.sin(theta) * Math.cos(phi),
        Math.cos(theta),
        Math.sin(theta) * Math.sin(phi),
      ];
    }
  );
};

const parallel = (theta: number): Direction[] => {
  return Array.from(
    {
      length: SEGMENTS + 1,
    },
    (_, index): Direction => {
      const phi = (index / SEGMENTS) * Math.PI * 2;

      return [
        Math.sin(theta) * Math.cos(phi),
        Math.cos(theta),
        Math.sin(theta) * Math.sin(phi),
      ];
    }
  );
};

const MERIDIAN_LINES = Array.from(
  {
    length: MERIDIANS,
  },
  (_, index) => {
    return meridian((index / MERIDIANS) * Math.PI);
  }
);
const PARALLEL_LINES = PARALLELS.map(parallel);

const DUST = (() => {
  const positions = new Float32Array(360 * 3);

  // Deterministic «dust»: identical on server and client
  for (let index = 0; index < 360; index++) {
    const turn = index * 2.399_963;
    const height = 1 - (2 * (index + 0.5)) / 360;
    const ring = Math.sqrt(1 - height * height);
    const radius = 2.4 + ((index * 37) % 23) / 6;

    positions[index * 3] = Math.cos(turn) * ring * radius;
    positions[index * 3 + 1] = height * radius;
    positions[index * 3 + 2] = Math.sin(turn) * ring * radius;
  }

  return positions;
})();

// The sphere point under the pointer; if the ray misses, the direction closest to the sphere.
const directionFromRay = (ray: Ray, center: Vector3): Vector3 => {
  const origin = ray.origin.clone().sub(center);
  const along = -origin.dot(ray.direction);
  const closest = origin.clone().addScaledVector(ray.direction, along);
  const miss = closest.lengthSq();

  if (miss < 1) {
    return origin.addScaledVector(ray.direction, along - Math.sqrt(1 - miss)).normalize();
  }

  return closest.normalize();
};

const createTrail = (color: string): ThreeLine => {
  const geometry = new BufferGeometry();
  const tint = new Color(color);
  const colors = new Float32Array(TRAIL * 3);

  for (let index = 0; index < TRAIL; index++) {
    const fade = (index / (TRAIL - 1)) ** 2;

    colors[index * 3] = tint.r * fade;
    colors[index * 3 + 1] = tint.g * fade;
    colors[index * 3 + 2] = tint.b * fade;
  }

  geometry.setAttribute("position", new BufferAttribute(new Float32Array(TRAIL * 3), 3));
  geometry.setAttribute("color", new BufferAttribute(colors, 3));

  const line = new ThreeLine(
    geometry,
    new LineBasicMaterial({
      vertexColors: true,
      blending: AdditiveBlending,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    })
  );

  line.frustumCulled = false;

  return line;
};

// Moves the tip toward the target. On the unfolded sphere the tip stays on the surface and goes around
// an exactly opposite target from the side: a straight path would pass through the center.
const steer = (tip: Vector3, target: Vector3, onSphere: boolean, ease: number) => {
  if (onSphere && tip.dot(target) < -0.96) {
    target.set(1, 0, 0.3).normalize();
  }

  tip.lerp(target, ease);

  if (onSphere && tip.lengthSq() > 0.0001) {
    tip.normalize();
  }
};

// Trail behind the arrow tip: until the sphere unfolds, all trail points sit on the tip.
const advanceTrail = (trail: ThreeLine, tip: Vector3, drawing: boolean) => {
  const positions = trail.geometry.getAttribute("position") as BufferAttribute;
  const points = positions.array as Float32Array;

  if (drawing) {
    points.copyWithin(0, 3);
    points.set(
      [
        tip.x,
        tip.y,
        tip.z,
      ],
      TRAIL * 3 - 3
    );
  } else {
    for (let index = 0; index < TRAIL; index++) {
      points.set(
        [
          tip.x,
          tip.y,
          tip.z,
        ],
        index * 3
      );
    }
  }

  positions.needsUpdate = true;
  trail.visible = drawing;
};

// The shaft is a cylinder from the center to the tip; the handle ring always faces the camera.
const placeArrow = (shaft: Mesh | null, handle: Mesh | null, tip: Vector3, facing: Quaternion, pulse: number) => {
  if (shaft) {
    shaft.position.copy(tip).multiplyScalar(0.5);
    shaft.scale.set(1, Math.max(tip.length(), 0.0001), 1);
    shaft.quaternion.setFromUnitVectors(UP, tip.clone().normalize());
  }

  if (handle) {
    handle.position.copy(tip);
    handle.quaternion.copy(facing);
    handle.scale.setScalar(pulse);
  }
};

// Orients a line (an axis or a dashed arrow) along a direction; with no direction the line is hidden.
const aim = (line: Group | null, direction: Vector3 | null) => {
  if (!line) {
    return;
  }

  line.visible = direction !== null;

  if (direction) {
    line.quaternion.setFromUnitVectors(UP, direction.clone().normalize());
  }
};

// What a chapter scene sets every frame. Before onFrame is called the fields are reset to defaults,
// except target: the arrow's target stays the same until changed.
export type StageFrame = {
  // seconds since the scene started and the duration of the previous frame
  readonly time: number;
  readonly delta: number;
  // where the arrow tip is now
  readonly tip: Vector3;
  // where the arrow is heading; a unit vector, y axis up: the «0» pole on top
  target: Vector3;
  // 0: two points on a rail, 1: the full sphere
  unfold: number;
  // speed at which the arrow catches up with the target
  rate: number;
  // handle ring on the tip: «you can grab the arrow»
  handle: boolean;
  // glowing trail behind the tip
  trail: boolean;
  // shell flash from 0 to 1, e.g. at the moment of measurement
  flash: number;
  // axis of the current rotation, shown as a line through the sphere
  axis: Vector3 | null;
  // faint dashed arrow: «as it was» or «as it really is»
  ghost: Vector3 | null;
};

type StageProps = {
  onFrame: (frame: StageFrame) => void;
  // the reader grabbed the arrow, is dragging it, or released it (null)
  onDrag?: ((direction: Vector3 | null) => void) | undefined;
  // extra objects in sphere coordinates
  children?: ReactNode;
};

const AXIS_POINTS: Direction[] = [
  [
    0,
    -1.45,
    0,
  ],
  [
    0,
    1.45,
    0,
  ],
];
const GHOST_POINTS: Direction[] = [
  [
    0,
    0,
    0,
  ],
  [
    0,
    1,
    0,
  ],
];

const Stage = ({ onFrame, onDrag, children }: StageProps) => {
  const root = useRef<Group>(null);
  const cage = useRef<Group>(null);
  const shell = useRef<Mesh>(null);
  const shaft = useRef<Mesh>(null);
  const knob = useRef<Mesh>(null);
  const handle = useRef<Mesh>(null);
  const dust = useRef<Group>(null);
  const axis = useRef<Group>(null);
  const ghost = useRef<Group>(null);
  const dragging = useRef<boolean>(false);
  const [frame] = useState(() => {
    return {
      time: 0,
      delta: 0,
      tip: new Vector3(0, 1, 0),
      target: new Vector3(0, 1, 0),
      unfold: 1,
      rate: 7,
      handle: false,
      trail: false,
      flash: 0,
      axis: null as Vector3 | null,
      ghost: null as Vector3 | null,
    };
  });
  const [trail] = useState(() => {
    return createTrail(SCENE.state);
  });
  const [center] = useState(() => {
    return new Vector3();
  });
  const [backdrop] = useState(() => {
    return {
      uTime: {
        value: 0,
      },
      uAspect: {
        value: 1,
      },
      uBase: {
        value: new Color(SCENE.base),
      },
      uColorA: {
        value: new Color(SCENE.state),
      },
      uColorB: {
        value: new Color(SCENE.one),
      },
      uCenter: {
        value: new Vector2(0, 0),
      },
    };
  });
  const [glass] = useState(() => {
    return {
      uStrength: {
        value: 0,
      },
      uColorA: {
        value: new Color(SCENE.state),
      },
    };
  });
  const [bright] = useState(() => {
    return {
      state: new Color(SCENE.state).multiplyScalar(1.6),
      action: new Color(SCENE.action).multiplyScalar(1.6),
    };
  });

  useFrame((state, delta) => {
    const aspect = state.size.width / state.size.height;
    const wide = isSideBySide();
    const time = state.clock.elapsedTime;
    // The sphere sits opposite the text: on the left in right-to-left scripts
    const side = document.documentElement.dir === "rtl" ? -1 : 1;

    frame.time = time;
    frame.delta = delta;
    frame.unfold = 1;
    frame.rate = 7;
    frame.handle = false;
    frame.trail = false;
    frame.flash = 0;
    frame.axis = null;
    frame.ghost = null;
    onFrame(frame);

    const { unfold, tip } = frame;

    center.set(wide ? 1.25 * side : 0, wide ? 0 : 0.95, 0);
    root.current?.position.copy(center);
    // On narrow screens the camera pulls back so the sphere fits the width
    const retreat = Math.min(2.4, Math.max(1, 0.95 / aspect));

    state.camera.position.set(0, 0.55 * unfold, (6.8 - 1.3 * unfold) * retreat);
    state.camera.lookAt(0, 0, 0);

    steer(tip, frame.target.clone(), unfold > 0.02, 1 - Math.exp(-delta * frame.rate));

    const squash = Math.max(unfold, 0.0001);

    cage.current?.scale.set(squash, 1, squash);
    cage.current?.rotateY(delta * SCENE.spin * unfold);
    shell.current?.scale.set(squash, 1, squash);
    glass.uStrength.value = SCENE.shell * unfold * (1 + 2.2 * frame.flash);

    if (dust.current) {
      dust.current.rotation.y = time * 0.02;
    }

    if (shaft.current) {
      shaft.current.visible = unfold > 0.02;
    }

    if (handle.current) {
      handle.current.visible = frame.handle;
    }

    knob.current?.position.copy(tip);
    knob.current?.scale.setScalar(1 + 0.9 * frame.flash);
    placeArrow(shaft.current, handle.current, tip, state.camera.quaternion, 1 + 0.18 * Math.sin(time * 3.2));
    advanceTrail(trail, tip, frame.trail);
    aim(axis.current, frame.axis);
    aim(ghost.current, frame.ghost);

    const projected = center.clone().project(state.camera);

    backdrop.uTime.value = time;
    backdrop.uAspect.value = aspect;
    backdrop.uCenter.value.set(projected.x * aspect, projected.y);
  });

  const grab = (event: ThreeEvent<PointerEvent>) => {
    if (!onDrag) {
      return;
    }

    event.stopPropagation();
    dragging.current = true;
    onDrag(directionFromRay(event.ray, center));
    (event.target as Element).setPointerCapture(event.pointerId);
  };

  const drag = (event: ThreeEvent<PointerEvent>) => {
    if (dragging.current) {
      onDrag?.(directionFromRay(event.ray, center));
    }
  };

  const release = (event: ThreeEvent<PointerEvent>) => {
    dragging.current = false;
    (event.target as Element).releasePointerCapture(event.pointerId);
  };

  return (
    <>
      <mesh frustumCulled={false} renderOrder={-10}>
        <planeGeometry
          args={[
            2,
            2,
          ]}
        />
        <shaderMaterial
          depthTest={false}
          depthWrite={false}
          fragmentShader={BACKDROP_FRAGMENT}
          uniforms={backdrop}
          vertexShader={SCREEN_VERTEX}
        />
      </mesh>

      <group ref={dust}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              args={[
                DUST,
                3,
              ]}
              attach="attributes-position"
            />
          </bufferGeometry>
          <pointsMaterial color={SCENE.line} depthWrite={false} opacity={0.5} size={0.011} transparent />
        </points>
      </group>

      <group ref={root}>
        <group ref={cage}>
          {MERIDIAN_LINES.map((points, index) => {
            return (
              <Line
                color={SCENE.line}
                depthWrite={false}
                key={`meridian-${index.toString()}`}
                lineWidth={SCENE.lineWidth}
                opacity={SCENE.lineOpacity}
                points={points}
                transparent
              />
            );
          })}
          {PARALLEL_LINES.map((points, index) => {
            return (
              <Line
                color={SCENE.line}
                depthWrite={false}
                key={`parallel-${index.toString()}`}
                lineWidth={index === 2 ? SCENE.lineWidth * 1.6 : SCENE.lineWidth}
                opacity={index === 2 ? Math.min(1, SCENE.lineOpacity * 1.7) : SCENE.lineOpacity * 0.7}
                points={points}
                transparent
              />
            );
          })}
        </group>

        <mesh ref={shell}>
          <sphereGeometry
            args={[
              1,
              64,
              48,
            ]}
          />
          <shaderMaterial
            blending={AdditiveBlending}
            depthWrite={false}
            fragmentShader={SHELL_FRAGMENT}
            transparent
            uniforms={glass}
            vertexShader={SHELL_VERTEX}
          />
        </mesh>

        <mesh
          position={[
            0,
            1,
            0,
          ]}
        >
          <sphereGeometry
            args={[
              0.035,
              16,
              16,
            ]}
          />
          <meshBasicMaterial color={SCENE.state} toneMapped={false} />
          <Html center className="pole-label pole-zero" position-y={0.26}>
            0
          </Html>
        </mesh>
        <mesh
          position={[
            0,
            -1,
            0,
          ]}
        >
          <sphereGeometry
            args={[
              0.035,
              16,
              16,
            ]}
          />
          <meshBasicMaterial color={SCENE.one} toneMapped={false} />
          <Html center className="pole-label pole-one" position-y={-0.26}>
            1
          </Html>
        </mesh>

        <primitive object={trail} />

        <mesh ref={shaft}>
          <cylinderGeometry
            args={[
              0.012 * SCENE.lineWidth + 0.004,
              0.012 * SCENE.lineWidth + 0.004,
              1,
              12,
            ]}
          />
          <meshBasicMaterial color={bright.state} toneMapped={false} />
        </mesh>
        <mesh ref={knob}>
          <sphereGeometry
            args={[
              0.075,
              24,
              24,
            ]}
          />
          <meshBasicMaterial color={bright.state} toneMapped={false} />
        </mesh>
        <mesh ref={handle} visible={false}>
          <ringGeometry
            args={[
              0.15,
              0.17,
              48,
            ]}
          />
          <meshBasicMaterial color={bright.action} depthTest={false} toneMapped={false} transparent />
        </mesh>

        <group ref={axis} visible={false}>
          <Line
            color={SCENE.action}
            dashed
            dashSize={0.07}
            depthWrite={false}
            gapSize={0.05}
            lineWidth={1.6}
            opacity={0.9}
            points={AXIS_POINTS}
            transparent
          />
        </group>
        <group ref={ghost} visible={false}>
          <Line
            color={SCENE.action}
            dashed
            dashSize={0.06}
            depthWrite={false}
            gapSize={0.05}
            lineWidth={1.6}
            opacity={0.8}
            points={GHOST_POINTS}
            transparent
          />
        </group>
        {children}

        <mesh onPointerCancel={release} onPointerDown={grab} onPointerMove={drag} onPointerUp={release}>
          <sphereGeometry
            args={[
              1.7,
              24,
              16,
            ]}
          />
          <meshBasicMaterial depthWrite={false} opacity={0} side={BackSide} transparent />
        </mesh>
      </group>

      <EffectComposer multisampling={4}>
        <Bloom intensity={SCENE.bloom} luminanceSmoothing={0.4} luminanceThreshold={0.12} mipmapBlur />
      </EffectComposer>
    </>
  );
};

type QubitStageProps = StageProps & {
  // false while the scene is off-screen: no frames are rendered
  active: boolean;
};

// Shared qubit scene for chapters: night backdrop, a glass sphere with grid and poles, and the arrow.
// The chapter decides what the arrow does: every frame it receives a StageFrame and sets the target and effects.
export const QubitStage = ({ active, ...stage }: QubitStageProps) => {
  return (
    <Canvas
      camera={{
        fov: 34,
        near: 0.1,
        far: 60,
      }}
      dpr={[
        1,
        2,
      ]}
      flat
      frameloop={active ? "always" : "never"}
    >
      <Stage {...stage} />
    </Canvas>
  );
};
