import { useEffect, useRef } from "react";

const STAR_COUNT = 1667;
const FRAME_INTERVAL = 1000 / 30;

function createStars() {
  return Array.from({ length: STAR_COUNT }, () => {
    const angle = Math.random() * Math.PI * 2;
    const elevation = 2 * Math.random() - 1;
    const radius = 1.2 * Math.cbrt(Math.random());
    const horizontal = radius * Math.sqrt(1 - elevation * elevation);

    return {
      x: horizontal * Math.cos(angle),
      y: horizontal * Math.sin(angle),
      z: radius * elevation,
    };
  });
}

const StarsCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const stars = createStars();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const roll = Math.SQRT1_2;
    let frame = 0;
    let previousTime = 0;
    let elapsed = 0;
    let width = 0;
    let height = 0;

    const draw = () => {
      const cosX = Math.cos(-elapsed / 10);
      const sinX = Math.sin(-elapsed / 10);
      const cosY = Math.cos(-elapsed / 15);
      const sinY = Math.sin(-elapsed / 15);
      const centerX = width / 2;
      const centerY = height / 2;
      const focalLength = height / (2 * Math.tan((75 * Math.PI) / 360));

      context.clearRect(0, 0, width, height);
      context.fillStyle = "#f7b8e5";

      for (const star of stars) {
        const x = star.x * cosY + star.z * sinY;
        const z = star.z * cosY - star.x * sinY;
        const y = star.y * cosX - z * sinX;
        const depth = 1 - (z * cosX + star.y * sinX);
        if (depth <= 0.08) continue;

        const scale = focalLength / depth;
        const screenX = centerX + (x - y) * roll * scale;
        const screenY = centerY - (x + y) * roll * scale;
        if (screenX < 0 || screenX > width || screenY < 0 || screenY > height) continue;

        const size = Math.max(0.45, Math.min(3.5, 0.0012 * scale));
        context.globalAlpha = Math.min(0.8, 0.34 + 0.12 / depth);
        context.fillRect(screenX, screenY, size, size);
      }
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const animate = (now: number) => {
      const delta = now - previousTime;
      if (!previousTime || delta >= FRAME_INTERVAL) {
        if (previousTime) elapsed += Math.min(delta, 70) / 1000;
        previousTime = now;
        draw();
      }
      frame = window.requestAnimationFrame(animate);
    };

    const syncMotion = () => {
      window.cancelAnimationFrame(frame);
      previousTime = 0;
      if (!motion.matches && !document.hidden) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    resize();
    syncMotion();
    window.addEventListener("resize", resize);
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  );
};

export default StarsCanvas;
