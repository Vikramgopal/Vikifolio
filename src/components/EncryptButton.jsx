import { useEffect, useRef, useState } from "react";
import { FiLock, FiUnlock } from "react-icons/fi";
import { motion } from "framer-motion";

const TARGET_TEXT = "Encrypted";
const REVEAL_TEXT = "DECRYPTED";
const CYCLES_PER_LETTER = 2;
const SHUFFLE_TIME = 75;
const CHARS = "!@#$%^&*():{};|,.<>/?";

const EncryptButton = ({ knowMe, setKnowMe }) => {
  const intervalRef = useRef(null);
  const [text, setText] = useState(TARGET_TEXT);

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current || undefined);
    };
  }, []);

  const stopScramble = () => {
    clearInterval(intervalRef.current || undefined);
    setText("CLICK ME");
  };

  const scramble = () => {
    let pos = 0;
    clearInterval(intervalRef.current || undefined);

    intervalRef.current = setInterval(() => {
      const scrambled = REVEAL_TEXT.split("")
        .map((char, index) => {
          if (pos / CYCLES_PER_LETTER > index) {
            return char;
          }
          const randomCharIndex = Math.floor(Math.random() * CHARS.length);
          return CHARS[randomCharIndex];
        })
        .join("");

      setText(scrambled);
      pos++;

      if (pos >= TARGET_TEXT.length * CYCLES_PER_LETTER) {
        stopScramble();
      }
    }, SHUFFLE_TIME);
  };

  return (
    <motion.button
      type="button"
      onClick={() => setKnowMe(!knowMe)}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.975 }}
      onMouseEnter={scramble}
      onMouseLeave={stopScramble}
      className="group relative overflow-hidden rounded-lg border-[1px] border-neutral-800 bg-neutral-900 px-4 py-2 font-mono font-medium uppercase text-neutral-100 transition-colors duration-500 hover:text-green dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100"
    >
      <div className="relative z-10 flex items-center gap-2">
        {text === "CLICK ME" ? (
          <FiUnlock aria-hidden="true" />
        ) : (
          <FiLock aria-hidden="true" />
        )}
        <span>{text}</span>
      </div>
      <motion.span
        initial={{ y: "100%" }}
        animate={{ y: "-100%" }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          duration: 1,
          ease: "linear",
        }}
        className="duration-300 absolute inset-0 z-0 scale-125 bg-gradient-to-t from-green-500/0 from-40% via-green/60 to-green-500/0 to-60% opacity-0 transition-opacity group-hover:opacity-100"
      />
    </motion.button>
  );
};

export default EncryptButton;
