import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { SKILL_CARDS } from "../data/skills";
import useIsMobile from "../hooks/useIsMobile";

const SwipeCards = ({ darkMode }) => {
  const [cards, setCards] = useState(SKILL_CARDS);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCardSwipe = (swipedCardId) => {
    setCards((prevCards) => {
      const remainingCards = prevCards.filter(
        (card) => card.id !== swipedCardId
      );

      if (remainingCards.length === 0) {
        if (resetTimerRef.current) {
          clearTimeout(resetTimerRef.current);
        }
        resetTimerRef.current = setTimeout(() => {
          setCards(SKILL_CARDS);
        }, 300);
      }

      return remainingCards;
    });
  };

  return (
    <div className={`${darkMode ? "dark" : ""} w-full overflow-hidden py-4`}>
      <div className="grid h-[380px] sm:h-[440px] place-items-center transition-colors duration-500">
        {cards.map((card) => (
          <Card
            key={card.id}
            cards={cards}
            darkMode={darkMode}
            onCardSwipe={handleCardSwipe}
            {...card}
          />
        ))}
      </div>
      <p className="mt-2 text-center font-mono text-xs text-neutral-500 dark:text-neutral-400">
        Drag or swipe card ({cards.length}/{SKILL_CARDS.length})
      </p>
    </div>
  );
};

const Card = ({ id, body, Icon, color, title, cards, darkMode, onCardSwipe }) => {
  const isSmall = useIsMobile();
  const x = useMotionValue(0);

  const rotateRaw = useTransform(x, [-150, 150], [-18, 18]);
  const opacity = useTransform(x, [-150, 0, 150], [0, 1, 0]);

  const isFront = id === cards[cards.length - 1]?.id;
  const iconColor =
    darkMode && color.toLowerCase() === "#181717" ? "#f4f4f5" : color;

  const rotate = useTransform(() => {
    const offset = isFront ? 0 : id % 2 ? 6 : -6;
    return `${rotateRaw.get() + offset}deg`;
  });

  const handleDragEnd = () => {
    const threshold = isSmall ? 50 : 100;
    if (Math.abs(x.get()) > threshold) {
      onCardSwipe(id);
    }
  };

  return (
    <motion.div
      className="shadow-lg overflow-hidden h-[22rem] sm:h-96 sm:w-72 w-[15rem] origin-bottom rounded-lg border border-neutral-200 bg-white text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 transition-colors duration-500 object-center object-cover hover:cursor-grab active:cursor-grabbing"
      style={{
        gridRow: 1,
        gridColumn: 1,
        zIndex: isFront ? 10 : 0,
        x,
        opacity,
        rotate,
        transition: "0.125s transform",
        boxShadow: isFront
          ? "0 20px 25px -5px rgb(1 1 1 / 0.5), 0 8px 10px -6px rgb(0 0 0 / 0.5)"
          : undefined,
      }}
      animate={{
        scale: isFront ? 1 : 0.98,
      }}
      whileHover={isFront ? { y: -4 } : undefined}
      drag={isFront ? "x" : false}
      dragConstraints={{
        left: 0,
        right: 0,
      }}
      onDragEnd={handleDragEnd}
    >
      <div className="w-16 h-16 sm:w-20 sm:h-20 flex justify-center items-center mx-auto my-6 sm:my-8">
        <Icon color={iconColor} size={76} aria-hidden="true" />
      </div>
      <div className="px-5 pb-5">
        <h3 className="text-xl flex flex-row justify-center items-center gap-2 font-bold dark:text-white text-black text-center mb-3">
          {title}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300 text-center">
          {body}
        </p>
      </div>
    </motion.div>
  );
};

export default SwipeCards;
