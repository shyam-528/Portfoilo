import {
  Suspense,
  useMemo,
  useRef,
  useState,
  createRef,
  type MutableRefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Preload, View } from "@react-three/drei";
import { useInView } from "framer-motion";

import { Ball } from "../canvas/Ball";
import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";

const CanvasClear = () => {
  const gl = useThree((state) => state.gl);

  useFrame(() => {
    gl.setScissorTest(false);
    gl.clear();
  }, -1);

  return null;
};

const Tech = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: "200px 0px" });
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const viewRefs = useMemo(
    () => technologies.map(() => createRef<HTMLButtonElement>()),
    []
  );

  return (
    <div ref={containerRef} className="relative">
      <Canvas
        aria-hidden="true"
        style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
        dpr={[1, 2]}
        frameloop={inView ? "always" : "never"}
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

      <div className="flex flex-row flex-wrap justify-center gap-10">
        {technologies.map((technology, index) => {
          const isActive = activeTech === technology.name;

          return (
            <button
              key={technology.name}
              ref={viewRefs[index]}
              type="button"
              aria-label={technology.name}
              className="group relative h-28 w-28 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/20"
              onMouseEnter={() => setActiveTech(technology.name)}
              onMouseLeave={() => setActiveTech(null)}
              onFocus={() => setActiveTech(technology.name)}
              onBlur={() => setActiveTech(null)}
            >
              <span
                className={`pointer-events-none absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-sm transition-all duration-300 ${
                  isActive
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-1 opacity-0"
                }`}
              >
                {technology.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, "tech");
