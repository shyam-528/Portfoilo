import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { random } from "maath";
import type { Points as ThreePoints } from "three";

const Stars = ({ animated }: { animated: boolean }) => {
  const ref = useRef<ThreePoints>(null);
  const [positions] = useState(() => {
    const points = new Float32Array(5001);
    random.inSphere(points, { radius: 1.2 });
    return points;
  });

  useFrame((_state, delta) => {
    if (animated && ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#f272c8"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const animated = !useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1]">
      <Canvas
        style={{ pointerEvents: "none" }}
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 1.5]}
        frameloop={animated ? "always" : "demand"}
      >
        <Stars animated={animated} />
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
