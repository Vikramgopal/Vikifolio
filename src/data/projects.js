import litloompc from "../assets/images/litloompc.png";
import litloommbl from "../assets/images/litloommbl.png";
import lendandlearnpc from "../assets/images/lendandlearn-pc.png";
import lendandlearnmbl from "../assets/images/lendandlearn-mbl.png";
import nikepc from "../assets/images/nikepc.png";
import nikembl from "../assets/images/nike-mbl.png";
import pepsipc from "../assets/images/pepsi-pc.png";
import pepsimbl from "../assets/images/pepsi-mbl.png";
import luxurypc from "../assets/images/luxury-chronoluxe-pc.png";
import luxurymbl from "../assets/images/luxury-mbl.png";
import applhealdphone from "../assets/images/healdphone.jpg";
import movieposter from "../assets/images/lovebro.jpg";
import amudhanfoods from "../assets/images/amudhan.jpg";

export const WEB_PROJECTS = [
  {
    id: "lit-loom",
    title: "Lit Loom",
    liveUrl: "https://litloom.netlify.app/",
    githubUrl: "https://github.com/Vikramgopal/Book-Vault",
    desktopImage: litloompc,
    mobileImage: litloommbl,
    description:
      'A sleek reading-tracker web app backed by Firebase and book search APIs. Users can discover titles, build a personal bookshelf, and organize reading progress cleanly across "To Read", "Reading", and "Completed" stages.',
    techStack: ["React JS", "Tailwind CSS", "Firebase", "API"],
  },
  {
    id: "lend-and-learn",
    title: "Lend & Learn",
    liveUrl: "https://lendandlearn.netlify.app/",
    githubUrl: "https://github.com/Vikramgopal/Nike",
    desktopImage: lendandlearnpc,
    mobileImage: lendandlearnmbl,
    description:
      "A streamlined library operations dashboard built to simplify member onboarding, staff management, book cataloging, and issue/return workflows with built-in form validations and responsive multi-device layouts.",
    techStack: ["React JS", "Tailwind CSS"],
  },
  {
    id: "nike-clone",
    title: "Nike Clone",
    liveUrl: "https://nikeindia-clone.netlify.app/",
    githubUrl: "https://github.com/Vikramgopal/Nike",
    desktopImage: nikepc,
    mobileImage: nikembl,
    description:
      "A responsive Nike India e-commerce showcase featuring scroll-triggered AOS animations, bold product cards, and direct deep links to official Nike product pages for a fast, high-energy browsing flow.",
    techStack: ["React JS", "Tailwind CSS", "AOS Library"],
  },
  {
    id: "pepsi-clone",
    title: "Pepsi Clone",
    liveUrl: "https://pepsiindia.netlify.app/",
    githubUrl: "https://github.com/Vikramgopal/pepsi",
    desktopImage: pepsipc,
    mobileImage: pepsimbl,
    description:
      "An interactive beverage showcase where users switch smoothly between Pepsi variants with dynamic color themes, crisp Bootstrap responsiveness, and fast-loading product transitions across mobile and desktop.",
    techStack: ["JavaScript", "Bootstrap", "HTML", "CSS"],
  },
  {
    id: "luxury-chronoluxe",
    title: "Luxury Chronoluxe",
    liveUrl: "https://luxurychronoluxe.netlify.app/",
    githubUrl: "https://github.com/Vikramgopal/Luxury_chronoluxe",
    desktopImage: luxurypc,
    mobileImage: luxurymbl,
    description:
      "An editorial timepiece storefront crafted with custom HTML & CSS to highlight luxury watch collections through refined typography, high-contrast framing, and an elevated boutique browsing experience.",
    techStack: ["HTML", "CSS"],
  },
];

export const GRAPHIC_PROJECTS = [
  {
    id: "headphone-design",
    image: applhealdphone,
    alt: "Apple Headphone Poster Design",
    behanceUrl:
      "https://www.behance.net/gallery/233331391/Product-Poster-Design-Collection",
    wrapperClass: "max-lg:rounded-t-2xl lg:rounded-l-2xl",
  },
  {
    id: "movie-poster",
    image: movieposter,
    alt: "Cinematic Movie Poster Design",
    behanceUrl:
      "https://www.behance.net/gallery/235279855/Cinematic-Poster-Design",
    wrapperClass: "",
  },
  {
    id: "amudhan-foods",
    image: amudhanfoods,
    alt: "Amudhan Foods Product Package Design",
    behanceUrl:
      "https://www.behance.net/gallery/235349253/Product-Package-Design",
    wrapperClass: "max-lg:rounded-b-2xl lg:rounded-r-2xl",
  },
];
