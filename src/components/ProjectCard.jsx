import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import TiltCard from "./TiltCard";
import useIsMobile from "../hooks/useIsMobile";

const TECH_BADGE_CLASS =
  "px-4 py-1.5 rounded-full flex items-center gap-2 text-sm sm:text-base font-medium bg-white text-neutral-700 shadow-[-5px_-5px_10px_rgba(255,_255,_255,_0.8),_5px_5px_10px_rgba(0,_0,_0,_0.25)] dark:shadow-[-5px_-5px_10px_rgba(255,_255,_255,_0.04),_5px_5px_15px_rgba(0,_0,_0,_0.8)] dark:hover:shadow-[-2px_-2px_5px_rgba(255,_255,_255,_0.08),_2px_2px_5px_rgba(0,_0,_0,_0.6),inset_-2px_-2px_5px_rgba(255,_255,_255,_0.1),inset_2px_2px_5px_rgba(0,_0,_0,_0.7)] dark:bg-neutral-800 dark:text-neutral-200 transition-all duration-500 hover:shadow-[-1px_-1px_5px_rgba(255,_255,_255,_0.6),_1px_1px_5px_rgba(0,_0,_0,_0.3),inset_-2px_-2px_5px_rgba(255,_255,_255,_1),inset_2px_2px_4px_rgba(0,_0,_0,_0.3)] hover:text-green-600 dark:hover:text-green";

const ProjectCard = ({ project }) => {
  const isMobile = useIsMobile();
  const previewImage = isMobile ? project.mobileImage : project.desktopImage;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sm:bg-slate-100 dark:text-neutral-100 max-sm:text-black max-sm:dark:text-white sm:dark:bg-neutral-900 transition-colors duration-500 grid grid-cols-1 lg:grid-cols-2 items-center gap-6 sm:gap-8 lg:gap-12 p-2 sm:p-8 lg:p-10 rounded-3xl overflow-hidden"
    >
      <div className="flex justify-center items-center w-full">
        <TiltCard backgroundImage={previewImage} />
      </div>
      <div className="flex flex-col justify-center max-sm:px-2 min-w-0">
        <h3 className="text-start font-bold pb-4 text-xl sm:text-2xl font-palanquin flex justify-between items-center gap-3 flex-wrap">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center cursor-pointer gap-2.5 hover:text-green-600 dark:hover:text-green transition-colors"
          >
            {project.title}
            <FaExternalLinkAlt className="pt-0.5" size={20} aria-hidden="true" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source code on GitHub`}
            className="hover:text-green-600 dark:hover:text-green transition-colors"
          >
            <FaGithub size={28} aria-hidden="true" />
          </a>
        </h3>
        <p className="text-start font-inter text-neutral-600 dark:text-neutral-300 leading-relaxed text-base sm:text-lg">
          <span className="text-green-600 dark:text-green font-poppins font-semibold">
            Description:
          </span>{" "}
          {project.description}
        </p>
        <div className="flex flex-row gap-2.5 sm:gap-3.5 pt-5 sm:pt-6 pb-2 flex-wrap">
          {project.techStack.map((tech) => (
            <span key={tech} className={TECH_BADGE_CLASS}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
