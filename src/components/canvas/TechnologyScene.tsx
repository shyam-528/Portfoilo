import { Suspense, type MutableRefObject, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Preload, View } from "@react-three/drei";

import { Ball } from "./Ball";
import { technologies } from "../../constants";

const CanvasClear = () => {
  const gl = useThree((state) => state.gl);

  useFrame(() => {
    gl.setScissorTest(false);
    gl.clear();
  }, -1);

  return null;
};

type TechnologySceneProps = {
  inView: boolean;
  activeTech: string | null;
  viewRefs: RefObject<HTMLButtonElement>[];
  onReady: () => void;
};

const TechnologyScene = ({ inView, activeTech, viewRefs, onReady }: TechnologySceneProps) => (
  <Canvas
    aria-hidden="true"
    style={{
      position: "fixed",
      inset: 0,
      pointerEvents: "none",
      visibility: inView ? "visible" : "hidden",
    }}
    dpr={[1, 1.5]}
    frameloop={inView ? "always" : "never"}
    onCreated={onReady}
  >
    <CanvasClear />
    {technologies.map((technology, index) => (
      <View
        key={technology.name}
        track={viewRefs[index] as MutableRefObject<HTMLElement>}
      >
        <Suspense fallback={null}>
          <Ball
            imgUrl={technology.icon}
            active={activeTech === technology.name}
            dimmed={activeTech !== null && activeTech !== technology.name}
          />
        </Suspense>
      </View>
    ))}
    <Preload all />
  </Canvas>
);

export default TechnologyScene;
