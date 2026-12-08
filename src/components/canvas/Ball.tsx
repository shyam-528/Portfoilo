import { useRef } from "react";
import { MathUtils, type Mesh } from "three";
import { useFrame } from "@react-three/fiber";
import { Decal, Float, useTexture } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";

export const Ball = ({
  imgUrl,
  active = false,
  dimmed = false,
}: {
  imgUrl: string;
  active?: boolean;
  dimmed?: boolean;
}) => {
  const [decal] = useTexture([imgUrl]);
  const meshRef = useRef<Mesh>(null);
  const reduceMotion = useReducedMotion();

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const targetScale = active ? 3.15 : dimmed ? 2.45 : 2.75;
    const scale = MathUtils.damp(
      meshRef.current.scale.x,
      targetScale,
      6,
      delta
    );
    meshRef.current.scale.setScalar(scale);

    if (active && !reduceMotion) {
      meshRef.current.rotation.y += delta * 1.25;
    }
  });

  return (
    <Float
      speed={reduceMotion ? 0 : active ? 3 : 1.75}
      rotationIntensity={reduceMotion ? 0 : active ? 2 : 1}
      floatIntensity={reduceMotion ? 0 : 2}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh ref={meshRef} castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#fff8eb"
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={decal}
          // @ts-expect-error
          flatShading
        />
      </mesh>
    </Float>
  );
};
