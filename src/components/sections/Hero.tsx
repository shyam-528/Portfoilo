import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { styles } from "../../constants/styles";
import { config } from "../../constants/config";
import SceneBoundary from "../canvas/SceneBoundary";

const ComputersCanvas = lazy(() => import("../canvas/Computers"));

const actionFocus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300";

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const inView = useInView(heroRef, { margin: "120px" });
  const reduceMotion = useReducedMotion();
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const viewport = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(viewport.matches);
    update();
    viewport.addEventListener("change", update);
    return () => viewport.removeEventListener("change", update);
  }, []);

  return (
    <section ref={heroRef} className="relative mx-auto min-h-[60svh] w-full md:h-screen">
      {inView && desktop && !reduceMotion && (
        <div aria-hidden="true" className="absolute inset-0">
          <SceneBoundary>
            <Suspense fallback={null}>
              <ComputersCanvas />
            </Suspense>
          </SceneBoundary>
        </div>
      )}

      <div
        className={`pointer-events-none relative z-10 mx-auto flex max-w-7xl items-start gap-3 pb-16 pt-28 sm:gap-5 md:pt-32 ${styles.paddingX}`}
      >
        <div aria-hidden="true" className="mt-3 flex shrink-0 flex-col items-center sm:mt-5">
          <div className="bg-accent h-3 w-3 rounded-full sm:h-5 sm:w-5" />
          <div className="violet-gradient h-32 w-0.5 sm:h-72 sm:w-1" />
        </div>

        <div className="min-w-0">
          <h1 className={styles.heroHeadText}>
            Hi, I’m <span className="text-accent whitespace-nowrap">{config.hero.name}</span>
          </h1>
          <p className={`${styles.heroSubText} mt-3 max-w-[28rem] sm:max-w-2xl lg:max-w-3xl`}>
            {config.hero.p.join(" ")}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className={`pointer-events-auto inline-flex min-h-[44px] items-center rounded-xl bg-violet-700 px-5 text-sm font-semibold text-white transition hover:bg-violet-600 ${actionFocus}`}
            >
              View Projects
            </a>
            <a
              href="https://github.com/shyam-528"
              target="_blank"
              rel="noreferrer"
              className={`bg-primary/60 pointer-events-auto inline-flex min-h-[44px] items-center rounded-xl border border-white/25 px-5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10 ${actionFocus}`}
            >
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 hidden justify-center md:flex">
        <a
          href="#about"
          aria-label="Scroll to About"
          className={`border-secondary pointer-events-auto flex h-16 w-9 items-start justify-center rounded-3xl border-4 p-2 ${actionFocus}`}
        >
          <motion.span
            aria-hidden="true"
            animate={reduceMotion ? undefined : { y: [0, 24, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
            className="bg-secondary h-3 w-3 shrink-0 rounded-full"
          />
        </a>
      </div>
    </section>
  );
};

export default Hero;
