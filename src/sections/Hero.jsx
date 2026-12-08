import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import {
  AiFillBehanceCircle,
  AiFillGithub,
  AiFillLinkedin,
} from "react-icons/ai";
import { image1, message } from "../constant";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../data/navigation";

const HERO_NAME_LETTERS = [
  { char: "V", delay: 0.25 },
  { char: "I", delay: 0.33 },
  { char: "K", delay: 0.41 },
  { char: "R", delay: 0.49 },
  { char: "A", delay: 0.57 },
  { char: "M", delay: 0.65 },
  { char: "\u00A0", delay: null },
  { char: "B", delay: 0.73 },
  { char: "\u00A0", delay: null },
  { char: "G", delay: 0.81 },
];

const SOCIAL_ICONS = {
  LinkedIn: <AiFillLinkedin size={22} aria-hidden="true" />,
  Github: <AiFillGithub size={22} aria-hidden="true" />,
  Behance: <AiFillBehanceCircle size={22} aria-hidden="true" />,
};

const Hero = ({ darkMode }) => {
  const heroVisualRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!heroVisualRef.current) return;

      gsap.fromTo(
        heroVisualRef.current,
        { opacity: 0, y: 28, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          onComplete: () => {
            if (!heroVisualRef.current) return;
            gsap.to(heroVisualRef.current, {
              y: -12,
              duration: 2.8,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div className={`${darkMode ? "dark" : ""} transition-colors duration-500`}>
      <div className="padding-x py-6 sm:py-12 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
        <div className="dark:text-white transition-colors duration-500 hero-text-grid text-black flex justify-center items-center flex-col text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.1,
              type: "spring",
              stiffness: 460,
              damping: 15,
            }}
            className="message relative mt-4 mb-2 text-black dark:text-white transition-colors duration-500"
          >
            <img
              src={message}
              className="message-icon relative"
              alt="Greeting badge"
              height={125}
              width={125}
            />
          </motion.div>

          <h1
            className="flex flex-row justify-center tracking-tight"
            aria-label="VIKRAM B G"
          >
            {HERO_NAME_LETTERS.map((item, index) => (
              <motion.span
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={item.delay ? { delay: item.delay } : undefined}
                className="font-poppins text-3xl sm:text-5xl xl:text-6xl font-bold"
              >
                {item.char}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.95 }}
            className="font-inter text-xl sm:text-3xl xl:text-4xl mt-3 text-green-600 dark:text-green transition-colors duration-500 font-semibold"
          >
            <div className="text-changer h-[38px] sm:h-[48px] xl:h-[52px] p-[4px] flex">
              <div className="roles-container overflow-hidden">
                <span className="role">Frontend Developer</span>
                <span className="role">Web Developer</span>
                <span className="role">Graphic Designer</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap justify-center gap-3 sm:gap-5 mt-6"
          >
            {SOCIAL_LINKS.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                className={social.className}
              >
                {SOCIAL_ICONS[social.name]}
                <span>{social.name}</span>
              </motion.a>
            ))}
          </motion.div>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            aria-label="Email Vikram"
            className="my-6 sm:my-10 inline-flex relative items-center justify-center"
          >
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.24, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-rose-400/40 dark:bg-rose-500/35 pointer-events-none"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{
                scale: [0, 1.4, 1],
                rotate: [360, -360, 360],
                borderRadius: ["100%", "100%", "100%"],
              }}
              whileHover={{ scale: 1.08, rotate: 6 }}
              whileTap={{ scale: 0.94 }}
              transition={{
                duration: 1.1,
                ease: "easeInOut",
                times: [0, 0.3, 0.6],
                delay: 1.25,
              }}
              className="bg-rose-400 orange-cicle border-2 scale-100 border-black dark:border-white transition-colors duration-500 relative rounded-full h-[6.5rem] w-[6.5rem]"
            >
              <span className="bg-[#ef233c] absolute rounded-full h-[4.75rem] w-[4.75rem] top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
              <p className="absolute font-semibold top-[35%] left-[37%] text-lg translate-x-[-30%] font-nunito text-white duration-500 translate-y-[-30%]">
                let&apos;s
              </p>
              <p className="absolute font-semibold top-[54%] left-[59%] translate-x-[-50%] text-lg text-white duration-500 font-nunito translate-y-[-30%]">
                talk
              </p>
            </motion.div>
          </a>
        </div>

        <div className="flex justify-center items-center">
          <img
            ref={heroVisualRef}
            className="w-full max-w-[480px] xl:max-w-[560px] h-auto will-change-transform"
            src={image1}
            alt="vikram"
            height={560}
            width={560}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
