import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import {
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiCanva,
  SiFigma,
} from "react-icons/si";

import { FaReact, FaBootstrap, FaGithub } from "react-icons/fa";
import { RiTailwindCssFill, RiJavascriptFill } from "react-icons/ri";
import { FaCss3Alt, FaHtml5 } from "react-icons/fa6";
import {
  SiFramer,
  // SiAdobeillustrator,
  // SiCanva,
  // SiFigma,
  // SiAdobephotoshop,
} from "react-icons/si";

// eslint-disable-next-line react/prop-types
const SwipeCards = ({ darkMode }) => {
  const [cards, setCards] = useState(cardData);

  const handleCardSwipe = (swipedCardId) => {
    setCards((prevCards) => {
      const remainingCards = prevCards.filter(
        (card) => card.id !== swipedCardId
      );

      if (remainingCards.length === 0) {
        // When no more cards, reset to the original cardData
        setTimeout(() => {
          setCards(cardData); // Reset cards to original data
        }, 300); // Delay to give animation time
      }

      return remainingCards;
    });
  };

  return (
    <div className={`${darkMode} && "dark`}>
      <div
        className="grid h-[500px]  place-items-center bg-white dark:bg-black transition-colors duration-500"
        //   style={{
        //     backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke-width='2' stroke='%23d4d4d4'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e")`,
        //   }}
      >
        {cards.map((card) => {
          return (
            <Card
              key={card.id}
              cards={cards}
              setCards={setCards}
              onCardSwipe={handleCardSwipe}
              {...card}
            />
          );
        })}
      </div>
    </div>
  );
};

// eslint-disable-next-line react/prop-types
const Card = ({ id, body, url, title, cards, onCardSwipe, isMobile }) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [isSmall, setIsSmall] = useState(false);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    const handleResize = () => {
      setIsSmall(window.innerWidth <= 640); // Tailwind's `sm` breakpoint is 640px
    };

    // Check screen size on initial render and on every resize
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const x = useMotionValue(0);

  const rotateRaw = useTransform(x, [-150, 150], [-18, 18]);
  const opacity = useTransform(x, [-150, 0, 150], [0, 1, 0]);

  // eslint-disable-next-line react/prop-types
  const isFront = id === cards[cards.length - 1].id;

  const rotate = useTransform(() => {
    const offset = isFront ? 0 : id % 2 ? 6 : -6;
    return `${rotateRaw.get() + offset}deg`;
  });

  const handleDragEndPc = () => {
    if (Math.abs(x.get()) > 100) {
      onCardSwipe(id); // Handle swipe and reset cards if needed
    }
  };
  const handleDragEndMobile = () => {
    if (Math.abs(x.get()) > 50) {
      onCardSwipe(id); // Handle swipe and reset cards if needed
    }
  };

  return (
    <motion.div
      className=" shadow-lg overflow-hidden h-96 sm:w-72 w-[16rem]  origin-bottom rounded-lg dark:bg-neutral-300 bg-gray-300 transition-colors duration-500 opacity-0 object-center object-cover hover:cursor-grab active:cursor-grabbing"
      style={{
        gridRow: 1,
        gridColumn: 1,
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
      drag={isFront ? "x" : false}
      dragConstraints={{
        left: 0,
        right: 0,
      }}
      onDragEnd={isSmall ? handleDragEndMobile : handleDragEndPc}
    >
      <div className="  w-20 h-20 flex justify-center items-center mx-auto  my-8">
        {url}
      </div>
      <div className="p-4">
        <h3 className="text-xl  flex flex-row justify-center items-center gap-2 font-bold dark:text-black text-black text-center mb-4">
          {title}
        </h3>
        <p className="text-gray-800 dark:text-gray-800 text-center">{body}</p>
      </div>
    </motion.div>
  );
};

export default SwipeCards;
const cardData = [
  {
    id: 9,
    title: "HTML",
    body: "HTML structures the content of a web page and serves as the foundation of all websites.",
    url: <FaHtml5 color="#E34F26" size={100} />,
  },
  {
    id: 10,
    title: "CSS",
    body: "CSS styles and formats the structure built with HTML, enhancing the visual presentation of web pages.",
    url: <FaCss3Alt color="#1572B6" size={100} />,
  },
  {
    id: 11,
    title: "GitHub",
    body: "GitHub is a platform for version control and collaborative software development using Git.",
    url: <FaGithub color="#181717" size={100} />,
  },
  {
    id: 12,
    title: "Framer",
    body: "Framer is a design and prototyping tool for building interactive and animated web experiences.",
    url: <SiFramer color="#0055FF" size={100} />,
  },

  {
    id: 8,
    title: "Figma",
    body: "Figma is a collaborative interface design tool used for UI/UX design and prototyping.",
    // url: <SiFigma color="#F24E1E" size={100} />,
    url: <SiFigma color="#F24E1E" size={100} />, // Official Figma orange-red
  },
  {
    id: 7,
    title: "Canva",
    body: "Canva is an easy-to-use design platform for creating social media posts, presentations, and more.",
    // url: <SiCanva color="#00C4CC" size={100} />,
    url: <SiCanva color="#00C4CC" size={100} />, // Official Canva turquoise
  },

  {
    id: 6,
    title: "Adobe Illustrator",
    body: "Illustrator is used for creating vector-based graphics, logos, and illustrations with precision.",
    // url: <SiAdobeillustrator color="#FF9A00" size={100} />,
    url: <SiAdobeillustrator color="#FF9A00" size={100} />, // Official AI orange
  },
  {
    id: 5,
    title: "Adobe Photoshop",
    body: "Photoshop is a professional tool for creating, enhancing, and editing digital images and graphics.",
    // url: <SiAdobephotoshop color="#31A8FF" size={100} />,
    url: <SiAdobephotoshop color="#31A8FF" size={100} />, // Official PS blue
  },
  {
    id: 2,
    title: "Tailwind CSS",
    body: "Tailwind CSS is a utility-first CSS framework for building fast and responsive custom designs.",
    url: <RiTailwindCssFill color="#38BDF8" size={100} />,
  },
  {
    id: 3,
    title: "Bootstrap",
    body: "Bootstrap is a responsive CSS framework that simplifies front-end design and layout creation.",
    url: <FaBootstrap color="#7952B3" size={100} />,
  },
  {
    id: 4,
    title: "JavaScript",
    body: "JavaScript adds interactivity and dynamic features to websites, making them more engaging.",
    url: <RiJavascriptFill color="#F7DF1E" size={100} />,
  },
  {
    id: 1,
    title: "React.js",
    body: "React is a JavaScript library for building modern, reusable, and dynamic user interfaces.",
    url: <FaReact color="#61DAFB" size={100} />,
  },
];
