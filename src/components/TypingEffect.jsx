import { useState, useEffect } from "react";

const TypingEffect = ({
  texts = [],
  speed = 100,
  delayBetweenParagraphs = 1000,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentParagraph, setCurrentParagraph] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (!texts.length || currentParagraph >= texts.length) return;

    const currentText = texts[currentParagraph];

    if (charIndex < currentText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + currentText[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }

    if (currentParagraph < texts.length - 1) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + "\n\n");
        setCurrentParagraph((prev) => prev + 1);
        setCharIndex(0);
      }, delayBetweenParagraphs);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, currentParagraph, texts, speed, delayBetweenParagraphs]);

  return (
    <div className="text-base sm:text-lg leading-relaxed font-mono text-green-600 dark:text-green whitespace-pre-wrap">
      {displayedText}
      {currentParagraph < texts.length && (
        <span className="blinking-cursor" aria-hidden="true">
          |
        </span>
      )}
    </div>
  );
};

export default TypingEffect;
