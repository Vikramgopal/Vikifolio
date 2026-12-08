import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ImQuotesLeft, ImQuotesRight } from "react-icons/im";
import EncryptButton from "../components/EncryptButton";
import TypingEffect from "../components/TypingEffect";
import { ABOUT_PARAGRAPHS } from "../data/about";

gsap.registerPlugin(ScrollTrigger);

const About = ({ darkMode }) => {
  const [knowMe, setKnowMe] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".about-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [knowMe]);

  return (
    <div ref={sectionRef} className={`${darkMode ? "dark" : ""} padding`}>
      <div className="transition-colors duration-500 text-black dark:text-white">
        <h2 className="about-reveal mb-8 sm:mb-12 font-poppins text-2xl sm:text-3xl custom-border relative inline-block font-bold tracking-tight">
          About Me
        </h2>

        <div className="transition-colors duration-500 dark:text-neutral-300 text-neutral-700">
          {knowMe && (
            <div className="space-y-4">
              <TypingEffect
                texts={ABOUT_PARAGRAPHS}
                speed={16}
                delayBetweenParagraphs={240}
              />
            </div>
          )}
        </div>

        {!knowMe && (
          <div className="about-reveal max-w-3xl mx-auto text-center justify-center flex flex-row font-prosima text-sm sm:text-base md:text-lg leading-relaxed font-semibold items-center text-neutral-700 dark:text-neutral-300 px-2">
            <span
              className="max-lg:hidden pr-3 text-neutral-400 dark:text-neutral-500"
              aria-hidden="true"
            >
              <ImQuotesLeft />
            </span>
            <p>
              Are you{" "}
              <span className="text-rose-600 dark:text-rose-400">Loki</span>,{" "}
              <span className="text-blue-600 dark:text-blue-400">
                Captain America
              </span>
              , or{" "}
              <span className="text-green-600 dark:text-green">Thor</span>? Only
              the worthy can decrypt my story — hover and click to unlock!
            </p>
            <span
              className="pl-3 max-lg:hidden text-neutral-400 dark:text-neutral-500"
              aria-hidden="true"
            >
              <ImQuotesRight />
            </span>
          </div>
        )}

        {!knowMe && (
          <div className="about-reveal flex justify-center items-center pt-10">
            <EncryptButton knowMe={knowMe} setKnowMe={setKnowMe} />
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
