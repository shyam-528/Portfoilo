import { createRef, lazy, Suspense, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

import SceneBoundary from "../canvas/SceneBoundary";
import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";

const TechnologyScene = lazy(() => import("../canvas/TechnologyScene"));

const Tech = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: "200px 0px" });
  const hasEntered = useInView(containerRef, { once: true, margin: "200px 0px" });
  const reduceMotion = useReducedMotion();
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const viewRefs = useMemo(
    () => technologies.map(() => createRef<HTMLButtonElement>()),
    []
  );
  const showIcons = !sceneReady || reduceMotion;

  return (
    <div ref={containerRef} className="relative">
      {hasEntered && !reduceMotion && (
        <SceneBoundary onSceneError={() => setSceneReady(false)}>
          <Suspense fallback={null}>
            <TechnologyScene
              inView={inView}
              activeTech={activeTech}
              viewRefs={viewRefs}
              onReady={() => setSceneReady(true)}
            />
          </Suspense>
        </SceneBoundary>
      )}

      <div className="flex flex-row flex-wrap justify-center gap-10">
        {technologies.map((technology, index) => {
          const isActive = activeTech === technology.name;

          return (
            <button
              key={technology.name}
              ref={viewRefs[index]}
              type="button"
              aria-label={technology.name}
              className="relative grid h-28 w-28 cursor-pointer place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              onMouseEnter={() => setActiveTech(technology.name)}
              onMouseLeave={() => setActiveTech(null)}
              onFocus={() => setActiveTech(technology.name)}
              onBlur={() => setActiveTech(null)}
            >
              {showIcons && (
                <span className="bg-tertiary grid h-20 w-20 place-items-center rounded-full border border-white/10">
                  <img
                    src={technology.icon}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-11 w-11 object-contain"
                  />
                </span>
              )}
              <span
                aria-hidden="true"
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
