import { DiIllustrator, DiPhotoshop } from "react-icons/di";
import { FaReact, FaBootstrap, FaGithub } from "react-icons/fa";
import { FaCss3Alt, FaHtml5 } from "react-icons/fa6";
import { RiTailwindCssFill, RiJavascriptFill } from "react-icons/ri";
import { SiFigma, SiFramer } from "react-icons/si";
import CanvaIcon from "../components/CanvaIcon";

export const SKILLS_LIST = [
  {
    name: "React.js",
    description:
      "Architecting modular, state-driven web applications with reusable components.",
  },
  {
    name: "Tailwind CSS & Bootstrap",
    description:
      "Crafting responsive, pixel-accurate layouts with utility-first speed and precision.",
  },
  {
    name: "JavaScript (ES6+)",
    description:
      "Powering rich client-side interactivity, async flows, and dynamic UI behavior.",
  },
  {
    name: "GSAP & Framer Motion",
    description:
      "Choreographing scroll-triggered timelines, micro-interactions, and fluid transitions.",
  },
  {
    name: "Lenis & AOS",
    description:
      "Delivering buttery-smooth scrolling and synchronized viewport reveal animations.",
  },
  {
    name: "HTML5 & CSS3",
    description:
      "Writing semantic, accessible markup with modern CSS layout and visual polish.",
  },
  {
    name: "Git & GitHub",
    description:
      "Managing clean version history, branching workflows, and team collaboration.",
  },
  {
    name: "Figma",
    description:
      "Designing wireframes, interactive prototypes, and scalable UI component systems.",
  },
  {
    name: "Adobe Photoshop",
    description:
      "Producing high-impact product posters, retouching, and realistic brand mockups.",
  },
  {
    name: "Adobe Illustrator",
    description:
      "Illustrating crisp vector graphics, custom iconography, and brand identities.",
  },
  {
    name: "Canva",
    description:
      "Rapidly creating clean marketing assets, decks, and social media visuals.",
  },
];

export const SKILL_CARDS = [
  {
    id: 9,
    title: "HTML5",
    body: "Semantic markup that structures content cleanly for accessibility, SEO, and modern web standards.",
    Icon: FaHtml5,
    color: "#E34F26",
  },
  {
    id: 10,
    title: "CSS3",
    body: "Modern responsive layouts, glassmorphism, Grid, Flexbox, and custom visual styling.",
    Icon: FaCss3Alt,
    color: "#1572B6",
  },
  {
    id: 11,
    title: "GitHub",
    body: "Version control, clean commit workflows, and collaborative code hosting with Git.",
    Icon: FaGithub,
    color: "#181717",
  },
  {
    id: 12,
    title: "Framer Motion",
    body: "Spring-physics gestures, layout transitions, and interactive React micro-animations.",
    Icon: SiFramer,
    color: "#0055FF",
  },
  {
    id: 8,
    title: "Figma",
    body: "Collaborative UI/UX design, component systems, and clickable product prototypes.",
    Icon: SiFigma,
    color: "#F24E1E",
  },
  {
    id: 7,
    title: "Canva",
    body: "Fast-turnaround marketing creatives, social posts, and crisp presentation decks.",
    Icon: CanvaIcon,
    color: "#00C4CC",
  },
  {
    id: 6,
    title: "Adobe Illustrator",
    body: "Scalable vector logos, custom icons, and sharp geometric brand illustrations.",
    Icon: DiIllustrator,
    color: "#FF9A00",
  },
  {
    id: 5,
    title: "Adobe Photoshop",
    body: "High-craft photo manipulation, product posters, packaging visuals, and mockups.",
    Icon: DiPhotoshop,
    color: "#31A8FF",
  },
  {
    id: 2,
    title: "Tailwind CSS",
    body: "Utility-first styling for rapid, consistent, dark-mode-ready responsive interfaces.",
    Icon: RiTailwindCssFill,
    color: "#38BDF8",
  },
  {
    id: 3,
    title: "Bootstrap",
    body: "Battle-tested responsive grid and component system for fast cross-device UIs.",
    Icon: FaBootstrap,
    color: "#7952B3",
  },
  {
    id: 4,
    title: "JavaScript",
    body: "ES6+ logic, asynchronous APIs, and dynamic DOM interactions that bring apps alive.",
    Icon: RiJavascriptFill,
    color: "#F7DF1E",
  },
  {
    id: 1,
    title: "React.js",
    body: "Component-driven architecture for fast, scalable, and interactive user interfaces.",
    Icon: FaReact,
    color: "#61DAFB",
  },
];
