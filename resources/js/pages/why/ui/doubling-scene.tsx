import { Canvas, useFrame } from "@react-three/fiber";
import { type RefObject, useRef, useState } from "react";
import { BufferAttribute, BufferGeometry, Color, Vector2 } from "three";
import { SCENE } from "@/shared/config/scene";
import { SCREEN_VERTEX } from "@/shared/lib/screen-vertex";
import { isSideBySide } from "@/shared/lib/side-by-side";
import { DRAWN, DRAWN_STOP, stopAt, switchesAt } from "../lib/doubling";
import { POINTS_FRAGMENT, POINTS_VERTEX, TILES_FRAGMENT } from "../lib/points-shader";

const COUNT = 2 ** DRAWN;
// Stacked layout, in CSS pixels and shares of the height: the readout with a two-line comparison ends near 150px,
// and the text card takes up to about a third of the screen
const READOUT_SPACE = 168;
const CARD_SHARE = 0.3;

// Even bits of the index go to the column, odd bits to the row.
const createGeometry = (): BufferGeometry => {
  const positions = new Float32Array(COUNT * 3);
  const indices = new Float32Array(COUNT);

  for (let index = 0; index < COUNT; index++) {
    let column = 0;
    let row = 0;

    for (let bit = 0; bit < DRAWN / 2; bit++) {
      column += Math.floor(index / 4 ** bit) % 2 === 1 ? 2 ** bit : 0;
      row += Math.floor(index / (2 * 4 ** bit)) % 2 === 1 ? 2 ** bit : 0;
    }

    positions[index * 3] = column;
    positions[index * 3 + 1] = row;
    indices[index] = index;
  }

  const geometry = new BufferGeometry();

  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aIndex", new BufferAttribute(indices, 1));

  return geometry;
};

type FieldProps = {
  progress: RefObject<number>;
  onSwitches: (switches: number) => void;
};

const Field = ({ progress, onSwitches }: FieldProps) => {
  const sent = useRef(0);
  const spread = useRef(new Vector2(1, 0));
  const shown = useRef(1);
  const drift = useRef(0);
  const [geometry] = useState(createGeometry);
  const [uniforms] = useState(() => {
    return {
      uLevel: {
        value: 1,
      },
      uExtent: {
        value: new Vector2(2, 1),
      },
      uFit: {
        value: new Vector2(0.1, 0.1),
      },
      uCenter: {
        value: new Vector2(0, 0),
      },
      uSize: {
        value: 20,
      },
      uRound: {
        value: 1,
      },
      uFade: {
        value: 0,
      },
      uColor: {
        value: new Color(SCENE.state),
      },
    };
  });
  const [zoom] = useState(() => {
    return {
      // same field center and size as the points: the objects are shared
      uCenter: uniforms.uCenter,
      uFit: uniforms.uFit,
      uFade: uniforms.uFade,
      uColor: uniforms.uColor,
      uBoxPixels: {
        value: 600,
      },
      uZoom: {
        value: 0,
      },
    };
  });

  useFrame((state, delta) => {
    const switches = switchesAt(progress.current);
    const ease = 1 - Math.exp(-delta * 3.2);

    // The scene follows scrolling smoothly: the mouse wheel scrolls in jumps, but the grid grows evenly
    shown.current += (Math.min(switches, DRAWN + 2) - shown.current) * ease;

    const level = Math.min(shown.current, DRAWN);
    const whole = Math.max(1, Math.ceil(level));
    const { width, height } = state.size;
    const wide = isSideBySide();

    // The grid grows alternately wider and taller; sizes are smoothed in powers of two so the zoom-out is even
    spread.current.x += (Math.ceil(whole / 2) - spread.current.x) * ease;
    spread.current.y += (Math.floor(whole / 2) - spread.current.y) * ease;

    const columns = 2 ** spread.current.x;
    const rows = 2 ** spread.current.y;
    // Stacked layout: the field sits between the readout with its comparison line and the text card below
    const top = wide ? 0 : READOUT_SPACE;
    const bottom = wide ? 0 : height * CARD_SHARE;
    const boxWidth = (wide ? 0.44 : 0.86) * width;
    const boxHeight = wide ? 0.76 * height : height - top - bottom;
    const cell = Math.min(boxWidth / columns, boxHeight / rows);
    // After the last drawn doubling, the points give way to the zoom-out over two switches
    const fade = Math.min(1, Math.max(0, (shown.current - DRAWN) / 2));

    // The zoom-out runs at a calm pace and is not tied to the number: one stop adds dozens of switches,
    // and a literal scale would turn into flicker
    drift.current += (Math.max(0, stopAt(progress.current) - DRAWN_STOP) * 2.2 - drift.current) * ease;

    uniforms.uLevel.value = level;
    uniforms.uExtent.value.set(columns, rows);
    uniforms.uFit.value.set((cell * columns) / width, (cell * rows) / height);
    // The field sits opposite the text: on the left in right-to-left scripts
    const side = document.documentElement.dir === "rtl" ? -1 : 1;

    uniforms.uCenter.value.set(wide ? 0.44 * side : 0, wide ? 0 : 1 - (2 * (top + boxHeight / 2)) / height);
    uniforms.uSize.value = Math.min(46, Math.max(1, cell * 0.66)) * state.viewport.dpr;
    uniforms.uRound.value = cell > 4 ? 1 : 0;
    uniforms.uFade.value = fade;
    zoom.uBoxPixels.value = cell * columns;
    zoom.uZoom.value = drift.current;

    const rounded = Math.round(switches);

    if (rounded !== sent.current) {
      sent.current = rounded;
      onSwitches(rounded);
    }
  });

  return (
    <>
      <points frustumCulled={false} geometry={geometry}>
        <shaderMaterial
          depthTest={false}
          depthWrite={false}
          fragmentShader={POINTS_FRAGMENT}
          transparent
          uniforms={uniforms}
          vertexShader={POINTS_VERTEX}
        />
      </points>
      <mesh frustumCulled={false} renderOrder={1}>
        <planeGeometry
          args={[
            2,
            2,
          ]}
        />
        <shaderMaterial
          depthTest={false}
          depthWrite={false}
          fragmentShader={TILES_FRAGMENT}
          transparent
          uniforms={zoom}
          vertexShader={SCREEN_VERTEX}
        />
      </mesh>
    </>
  );
};

type DoublingSceneProps = FieldProps & {
  active: boolean;
};

// Prologue scrolly scene: each point is one setting of the switches.
// Scrolling adds switches; the grid doubles and zooms out until the points merge.
export const DoublingScene = ({ active, ...field }: DoublingSceneProps) => {
  return (
    <Canvas
      dpr={[
        1,
        2,
      ]}
      flat
      frameloop={active ? "always" : "never"}
      gl={{
        antialias: false,
      }}
    >
      <color
        args={[
          SCENE.base,
        ]}
        attach="background"
      />
      <Field {...field} />
    </Canvas>
  );
};
