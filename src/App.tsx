import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
import { useEffect } from "react";
import { config } from "./constants/config";

const App = () => {
  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <div className="bg-primary relative isolate">
        <StarsCanvas />
        <Navbar />
        <div className="relative">
          <div
            aria-hidden="true"
            className="bg-hero-pattern pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
          />
          <div className="relative z-10">
            <Hero />
          </div>
        </div>
        <div className="relative z-10">
          <About />
          <Experience />
          <Tech />
          <Works />
          <Contact />
          <footer className="relative z-10 border-t border-white/10 py-8 text-center">
            <p className="text-secondary text-sm">
              © {new Date().getFullYear()} Shyam S · Built with React, Three.js
              & Tailwind CSS
            </p>
            <div className="mt-3 flex justify-center gap-6 text-sm">
              <a
                href="https://github.com/shyam-528"
                target="_blank"
                rel="noreferrer"
                className="hover:text-secondary font-medium text-white transition"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/shyam4"
                target="_blank"
                rel="noreferrer"
                className="hover:text-secondary font-medium text-white transition"
              >
                LinkedIn
              </a>
              <a
                href="mailto:shyam05028@gmail.com"
                className="hover:text-secondary font-medium text-white transition"
              >
                Email
              </a>
            </div>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
