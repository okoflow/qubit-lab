import { useFrame } from "@react-three/fiber";
import { type RefObject, useRef, useState } from "react";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color } from "three";
import { SCENE } from "@/shared/config/scene";

const POOL = 240;
const PER_SHOT = 6;
const LIFE = 1.1;

export type SparkSource = {
  // index of the last measurement; when it changes, sparks fly out of the pole
  shot: number;
  // pole of the last answer: 1 is zero (top), −1 is one (bottom)
  pole: number;
};

type SparksProps = {
  source: RefObject<SparkSource>;
};

// Answer sparks: each measurement throws them out of the pole the arrow snapped to.
export const Sparks = ({ source }: SparksProps) => {
  const seen = useRef(0);
  const cursor = useRef(0);
  const [pool] = useState(() => {
    const geometry = new BufferGeometry();

    geometry.setAttribute("position", new BufferAttribute(new Float32Array(POOL * 3), 3));
    geometry.setAttribute("color", new BufferAttribute(new Float32Array(POOL * 3), 3));

    return {
      geometry,
      velocity: new Float32Array(POOL * 3),
      life: new Float32Array(POOL),
      tint: new Float32Array(POOL * 3),
      zero: new Color(SCENE.state),
      one: new Color(SCENE.one),
    };
  });

  useFrame((_, delta) => {
    const positions = pool.geometry.getAttribute("position") as BufferAttribute;
    const colors = pool.geometry.getAttribute("color") as BufferAttribute;
    const { shot, pole } = source.current;

    if (shot !== seen.current) {
      seen.current = shot;

      const tint = pole > 0 ? pool.zero : pool.one;

      for (let index = 0; index < PER_SHOT; index++) {
        const slot = cursor.current;
        // The golden angle spreads sparks evenly around the circle without random numbers
        const turn = (shot * PER_SHOT + index) * 2.399_963;
        const speed = 0.5 + ((slot * 37) % 17) / 28;

        cursor.current = (slot + 1) % POOL;
        positions.setXYZ(slot, 0, pole, 0);
        pool.velocity.set(
          [
            Math.cos(turn) * speed,
            pole * (0.25 + speed * 0.5),
            Math.sin(turn) * speed,
          ],
          slot * 3
        );
        pool.tint.set(
          [
            tint.r,
            tint.g,
            tint.b,
          ],
          slot * 3
        );
        pool.life[slot] = LIFE;
      }
    }

    for (let slot = 0; slot < POOL; slot++) {
      const life = Math.max(0, (pool.life[slot] ?? 0) - delta);
      const glow = (life / LIFE) ** 2 * 1.6;

      pool.life[slot] = life;
      positions.setXYZ(
        slot,
        positions.getX(slot) + (pool.velocity[slot * 3] ?? 0) * delta,
        positions.getY(slot) + (pool.velocity[slot * 3 + 1] ?? 0) * delta,
        positions.getZ(slot) + (pool.velocity[slot * 3 + 2] ?? 0) * delta
      );
      colors.setXYZ(
        slot,
        (pool.tint[slot * 3] ?? 0) * glow,
        (pool.tint[slot * 3 + 1] ?? 0) * glow,
        (pool.tint[slot * 3 + 2] ?? 0) * glow
      );
    }

    positions.needsUpdate = true;
    colors.needsUpdate = true;
  });

  return (
    <points frustumCulled={false} geometry={pool.geometry}>
      <pointsMaterial
        blending={AdditiveBlending}
        depthWrite={false}
        size={0.055}
        toneMapped={false}
        transparent
        vertexColors
      />
    </points>
  );
};
