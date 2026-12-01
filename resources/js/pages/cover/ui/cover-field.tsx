import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Color, type ShaderMaterial, Vector2 } from "three";
import { SCENE } from "@/shared/config/scene";
import { SCREEN_VERTEX } from "@/shared/lib/screen-vertex";
import { FIELD_FRAGMENT } from "../lib/field-shader";

const FieldPlane = () => {
  const material = useRef<ShaderMaterial>(null);
  const [uniforms] = useState(() => {
    return {
      uTime: {
        value: 0,
      },
      uAspect: {
        value: 1,
      },
      uPointer: {
        value: new Vector2(0, 0),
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
    };
  });

  useFrame((state, delta) => {
    const aspect = state.size.width / state.size.height;
    const ease = 1 - Math.exp(-delta * 4);

    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uAspect.value = aspect;
    uniforms.uPointer.value.x += (state.pointer.x * aspect - uniforms.uPointer.value.x) * ease;
    uniforms.uPointer.value.y += (state.pointer.y - uniforms.uPointer.value.y) * ease;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry
        args={[
          2,
          2,
        ]}
      />
      <shaderMaterial
        depthTest={false}
        depthWrite={false}
        fragmentShader={FIELD_FRAGMENT}
        ref={material}
        uniforms={uniforms}
        vertexShader={SCREEN_VERTEX}
      />
    </mesh>
  );
};

type CoverFieldProps = {
  active: boolean;
};

// Live interference field on the cover: the third wave source follows the cursor.
export const CoverField = ({ active }: CoverFieldProps) => {
  return (
    <Canvas
      dpr={[
        1,
        1.5,
      ]}
      flat
      frameloop={active ? "always" : "never"}
      gl={{
        antialias: false,
      }}
    >
      <FieldPlane />
    </Canvas>
  );
};
