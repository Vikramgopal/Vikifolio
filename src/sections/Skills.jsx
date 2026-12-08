import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { FaFileDownload } from "react-icons/fa";
import resume from "../assets/resume/Vikram.pdf";
import SwipeCards from "../components/SwipeCards";
import { SKILLS_LIST } from "../data/skills";

gsap.registerPlugin(ScrollTrigger);

const Skills = ({ darkMode }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".skills-heading", {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".skill-item", {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.055,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".skills-list",
            start: "top 85%",
            once: true,
          },
        });

        gsap.from(".skills-cards-wrap", {
          scale: 0.94,
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".skills-cards-wrap",
            start: "top 85%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  return (
    <div ref={sectionRef} className={`${darkMode ? "dark" : ""} padding`}>
      <div className="transition-colors duration-500 text-black dark:text-white">
        <h2 className="skills-heading mb-8 sm:mb-12 font-poppins text-2xl sm:text-3xl custom-border relative inline-block font-bold tracking-tight">
          My Skills
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="text-neutral-700 dark:text-neutral-300 transition-colors duration-500">
            <h3 className="text-xl sm:text-2xl font-poppins font-bold mb-4 text-black dark:text-white transition-colors duration-500">
              Tools &amp; Craft
            </h3>
            <div className="mb-5 space-y-3 text-base leading-relaxed">
              <p>
                I combine modern front-end engineering with graphic design to
                deliver responsive, motion-rich web interfaces and cohesive
                brand visuals from wireframe to production.
              </p>
              <p className="font-medium text-neutral-900 dark:text-neutral-100">
                Core stack &amp; design toolkit:
              </p>
            </div>
            <ul className="skills-list list-disc list-inside space-y-2 text-sm sm:text-base leading-relaxed">
              {SKILLS_LIST.map((skill) => (
                <li key={skill.name} className="skill-item">
                  <span className="font-semibold text-black dark:text-white">
                    {skill.name}
                  </span>{" "}
                  – {skill.description}
                </li>
              ))}
            </ul>

            <motion.a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              download
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center gap-3 flex-row px-5 py-2.5 rounded-3xl font-bold dark:bg-black dark:border-white dark:hover:bg-white dark:hover:text-black dark:text-white bg-white text-black border-2 hover:bg-black hover:text-white transition-colors duration-500 border-black"
            >
              <span>Download Resume</span>
              <FaFileDownload size={20} aria-hidden="true" />
            </motion.a>
          </div>

          <div className="skills-cards-wrap flex justify-center items-center">
            <SwipeCards darkMode={darkMode} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
