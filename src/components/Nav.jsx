import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { GrMail } from "react-icons/gr";
import { IoMoon, IoSunny } from "react-icons/io5";
import logo from "../assets/images/portfolio-fav.png";
import { CONTACT_EMAIL, NAV_LINKS } from "../data/navigation";

const VARIANTS = {
  top: {
    open: {
      rotate: ["0deg", "0deg", "45deg"],
      top: ["35%", "50%", "50%"],
    },
    closed: {
      rotate: ["45deg", "0deg", "0deg"],
      top: ["50%", "50%", "35%"],
    },
  },
  middle: {
    open: {
      rotate: ["0deg", "0deg", "-45deg"],
    },
    closed: {
      rotate: ["-45deg", "0deg", "0deg"],
    },
  },
  bottom: {
    open: {
      rotate: ["0deg", "0deg", "45deg"],
      bottom: ["35%", "50%", "50%"],
      left: "50%",
    },
    closed: {
      rotate: ["45deg", "0deg", "0deg"],
      bottom: ["50%", "50%", "35%"],
      left: "calc(45% + 10px)",
    },
  },
};

const Nav = ({ darkMode, setDarkMode, isOpen, setIsOpen }) => {
  const lenis = useLenis();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  const handleAnchorClick = (event, href, closeMenu = false) => {
    if (closeMenu) {
      setIsOpen(false);
    }
    if (!lenis || !href.startsWith("#")) return;
    event.preventDefault();
    lenis.scrollTo(href, { duration: 1.2 });
    window.history.pushState(null, "", href);
  };

  return (
    <header className={`relative z-40 bg-white dark:bg-black transition-colors duration-500 ${darkMode ? "dark" : ""}`}>
      <nav className="flex transition-colors duration-500 padding-x items-center h-[76px] sm:h-[84px] lg:h-[96px] justify-between flex-row font-poppins text-lg font-semibold text-black dark:text-white">
        <div>
          <ul className="flex flex-row items-center gap-4 sm:gap-8 xl:gap-14 justify-start">
            <li>
              <img
                src={logo}
                width={58}
                height={42}
                alt="Vikram Dev logo"
                className="w-11 sm:w-14 h-auto"
              />
            </li>
            <li className="max-xl:hidden">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="rounded-2xl flex gap-2 items-center bg-white px-6 py-3 font-semibold dark:text-white dark:bg-black text-black transition-all duration-500 dark:hover:translate-x-[-4px] hover:translate-x-[-4px] hover:translate-y-[-4px] dark:hover:translate-y-[-4px] hover:rounded-md dark:hover:rounded-md hover:shadow-[4px_4px_0px_black] dark:hover:shadow-[4px_4px_0px_white] active:translate-x-[0px] dark:active:translate-x-[0px] active:translate-y-[0px] dark:active:translate-y-[0px] dark:active:rounded-2xl active:rounded-2xl active:shadow-none dark:active:shadow-none"
              >
                <GrMail size={25} aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </li>

            <li>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                className="cursor-pointer flex items-center justify-center text-neutral-800 dark:text-amber-300 transition-colors duration-500"
              >
                <motion.div whileTap={{ scale: 0 }}>
                  {darkMode ? (
                    <IoSunny size={24} aria-hidden="true" />
                  ) : (
                    <IoMoon size={24} aria-hidden="true" />
                  )}
                </motion.div>
              </button>
            </li>
          </ul>
        </div>

        <div className="max-lg:hidden">
          <SlideTabs onAnchorClick={handleAnchorClick} />
        </div>

        <div className="lg:hidden cursor-pointer">
          <MotionConfig transition={{ duration: 0.5, ease: "easeInOut" }}>
            <motion.button
              type="button"
              initial={false}
              animate={isOpen ? "open" : "closed"}
              onClick={() => setIsOpen((pv) => !pv)}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              className="relative h-14 w-[3.5rem] rounded-full bg-white/0 transition-colors hover:bg-black/20 dark:hover:bg-white/20"
            >
              <motion.span
                variants={VARIANTS.top}
                className="absolute h-[3px] w-[2rem] bg-black dark:bg-white"
                style={{ y: "-50%", left: "50%", x: "-50%", top: "35%" }}
              />
              <motion.span
                variants={VARIANTS.middle}
                className="absolute h-[3px] w-[2rem] bg-black dark:bg-white"
                style={{ left: "50%", x: "-50%", top: "50%", y: "-50%" }}
              />
              <motion.span
                variants={VARIANTS.bottom}
                className="absolute h-[3px] w-[1rem] bg-black dark:bg-white"
                style={{
                  x: "-50%",
                  y: "50%",
                  bottom: "35%",
                  left: "calc(50% + 10px)",
                }}
              />
            </motion.button>
          </MotionConfig>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute transition-colors duration-500 lg:hidden flex z-50 flex-row justify-center top-full text-black dark:bg-black dark:text-white bg-white w-full left-0 pb-4 shadow-lg border-b border-neutral-200 dark:border-neutral-800"
          >
            <ul className="w-full text-center">
              {NAV_LINKS.map((item) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: item.delay, duration: 0.5 }}
                  className="hover:text-green-600 dark:hover:text-green transition-colors"
                >
                  <a
                    href={item.href}
                    onClick={(event) => handleAnchorClick(event, item.href, true)}
                    className="block p-5"
                  >
                    {item.mobileLabel}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </nav>
    </header>
  );
};

const SlideTabs = ({ onAnchorClick }) => {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  return (
    <ul
      onMouseLeave={() => {
        setPosition((pv) => ({ ...pv, opacity: 0 }));
      }}
      className="relative mx-auto flex w-fit rounded-full border-2 border-black bg-white dark:border-white dark:bg-black transition-all duration-500 p-1"
    >
      {NAV_LINKS.map((item) => (
        <Tab
          key={item.href}
          href={item.href}
          setPosition={setPosition}
          onAnchorClick={onAnchorClick}
        >
          {item.label}
        </Tab>
      ))}
      <Cursor position={position} />
    </ul>
  );
};

const Tab = ({ children, href, setPosition, onAnchorClick }) => {
  const ref = useRef(null);

  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;
        const { width } = ref.current.getBoundingClientRect();
        setPosition({
          left: ref.current.offsetLeft,
          width,
          opacity: 1,
        });
      }}
      className="relative z-10 block cursor-pointer text-xs uppercase transition-colors duration-500 text-white dark:text-white mix-blend-difference md:text-base"
    >
      <a
        href={href}
        onClick={(event) => onAnchorClick(event, href)}
        className="block px-3 py-1.5 md:px-5 md:py-3"
      >
        {children}
      </a>
    </li>
  );
};

const Cursor = ({ position }) => {
  return (
    <motion.li
      aria-hidden="true"
      animate={{ ...position }}
      className="absolute z-0 h-7 rounded-full bg-black dark:bg-white transition-colors duration-500 md:h-12"
    />
  );
};

export default Nav;
