import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  base: command === "build" && !process.env.VERCEL ? "/Portfoilo/" : "/",
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom", "framer-motion"],
          three: ["three", "@react-three/fiber", "@react-three/drei", "maath"],
        },
      },
    },
  },
}));
