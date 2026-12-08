import { Suspense, lazy, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import BackToTop from "./components/BackToTop";
import CustomCursor from "./components/CustomCursor";
import GsapLenisSync from "./components/GsapLenisSync";
import Nav from "./components/Nav";
import SectionLoader from "./components/SectionLoader";
import Hero from "./sections/Hero";
import terminalbg from "./assets/images/bg8.jpg";

const About = lazy(() => import("./sections/About"));
const Skills = lazy(() => import("./sections/Skills"));
const Projects = lazy(() => import("./sections/Projects"));
const Footer = lazy(() => import("./sections/Footer"));

const LENIS_OPTIONS = {
  lerp: 0.1,
  smoothWheel: true,
  allowNestedScroll: true,
};

const getInitialDarkMode = () => {
  try {
    return window.localStorage.getItem("theme") === "dark";
  } catch {
    return false;
  }
};

const App = () => {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);
  const [isOpen, setIsOpen] = useState(false);
  const [isFullSize, setIsFullSize] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      window.localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [darkMode]);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={LENIS_OPTIONS}>
        <GsapLenisSync />
        <CustomCursor />
        <BackToTop hide={isFullSize} />
        <main className="relative component bg-white dark:bg-black transition-colors duration-500">
      <section className={darkMode ? "dark" : ""}>
        <Nav
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />

        <section
          id="home"
          className="bg-white dark:bg-black transition-colors duration-500"
        >
          <Hero darkMode={darkMode} setDarkMode={setDarkMode} />
        </section>

        <section
          id="about"
          className="bg-white dark:bg-black transition-colors duration-500"
        >
          <Suspense fallback={<SectionLoader />}>
            <About darkMode={darkMode} />
          </Suspense>
        </section>

        <section
          id="skills"
          className="bg-white dark:bg-black transition-colors duration-500"
        >
          <Suspense fallback={<SectionLoader />}>
            <Skills darkMode={darkMode} />
          </Suspense>
        </section>

        <section
          id="projects"
          className="bg-white dark:bg-black transition-colors duration-500"
        >
          <Suspense fallback={<SectionLoader />}>
            <Projects darkMode={darkMode} />
          </Suspense>
        </section>

        <section
          id="contact"
          style={{ backgroundImage: `url(${terminalbg})` }}
          className={
            isFullSize
              ? "h-screen h-[100dvh] w-full flex flex-col bg-cover bg-center"
              : "min-h-screen min-h-[100dvh] w-full px-4 sm:px-8 md:px-12 lg:px-16 py-8 sm:py-16 flex items-center justify-center bg-cover bg-center"
          }
        >
          <Suspense fallback={<SectionLoader />}>
            <Footer isFullSize={isFullSize} setIsFullSize={setIsFullSize} />
          </Suspense>
        </section>
      </section>
        </main>
      </ReactLenis>
    </MotionConfig>
  );
};

export default App;
