import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AiFillBehanceCircle } from "react-icons/ai";
import ProjectCard from "../components/ProjectCard";
import { GRAPHIC_PROJECTS, WEB_PROJECTS } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const Projects = ({ darkMode }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".projects-heading", {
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

        gsap.from(".graphic-card", {
          y: 30,
          scale: 0.96,
          opacity: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".graphic-grid",
            start: "top 84%",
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
        <h2 className="projects-heading mb-8 sm:mb-12 font-poppins text-2xl sm:text-3xl custom-border relative inline-block font-bold tracking-tight">
          My Projects
        </h2>

        <div className="mb-6 sm:mb-8 flex flex-col items-center justify-center sm:bg-slate-100 dark:text-neutral-100 max-sm:text-black max-sm:dark:text-white sm:dark:bg-neutral-900 rounded-3xl py-3.5 px-6 text-center transition-colors duration-500">
          <h3 className="font-poppins text-lg sm:text-xl font-semibold">
            Web Development
          </h3>
          <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            Interactive builds engineered with React, Tailwind CSS, and modern UI motion.
          </p>
        </div>

        <div className="flex flex-col gap-8 sm:gap-10">
          {WEB_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-14 mb-8 flex flex-col items-center justify-center sm:bg-slate-100 dark:text-neutral-100 max-sm:text-black max-sm:dark:text-white sm:dark:bg-neutral-900 rounded-3xl py-3.5 px-6 text-center transition-colors duration-500">
          <h3 className="font-poppins text-lg sm:text-xl font-semibold">
            Graphic Design
          </h3>
          <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            Visual identities, product posters, and packaging concepts.
          </p>
        </div>

        <div className="graphic-grid sm:bg-slate-100 dark:text-neutral-100 max-sm:text-black max-sm:dark:text-white sm:dark:bg-neutral-900 grid grid-cols-1 lg:grid-cols-3 justify-center items-stretch gap-5 p-2 sm:p-8 lg:p-10 rounded-3xl transition-colors duration-500">
          {GRAPHIC_PROJECTS.map((item) => (
            <div
              key={item.id}
              className={`graphic-card relative overflow-hidden ${item.wrapperClass} group`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-50"
              />
              <a
                href={item.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${item.alt} on Behance`}
                className="absolute inset-0 flex items-center justify-center opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300"
              >
                <AiFillBehanceCircle
                  size={50}
                  fill="#1769ff"
                  className="bg-white rounded-full p-1 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
