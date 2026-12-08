import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { FaArrowUp } from "react-icons/fa";

const RING_RADIUS = 21;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const BackToTop = ({ hide = false }) => {
  const ringRef = useRef(null);
  const progressRef = useRef(0);
  const [show, setShow] = useState(false);

  const updateRing = (progress) => {
    const clamped = Math.min(1, Math.max(0, progress));
    progressRef.current = clamped;
    if (ringRef.current) {
      ringRef.current.style.strokeDashoffset = String(
        RING_CIRCUMFERENCE * (1 - clamped)
      );
    }
  };

  const lenis = useLenis(({ progress, scroll }) => {
    updateRing(progress);
    const shouldShow = scroll > 220;
    setShow((prev) => (prev === shouldShow ? prev : shouldShow));
  });

  useEffect(() => {
    if (show) {
      updateRing(progressRef.current);
    }
  }, [show]);

  const handleScrollTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {show && !hide && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.22 }}
          className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white/25 dark:bg-neutral-900/40 text-neutral-900 dark:text-white backdrop-blur-xl border border-white/55 dark:border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.14),inset_0_1px_1px_rgba(255,255,255,0.65)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.14)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="2.5"
            />
            <circle
              ref={ringRef}
              cx="24"
              cy="24"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
              className="stroke-green-600 dark:stroke-green transition-colors duration-300"
            />
          </svg>

          <FaArrowUp
            size={15}
            aria-hidden="true"
            className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-green-600 dark:group-hover:text-green"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
