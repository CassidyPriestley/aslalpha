import { useRef, useEffect, useState } from "react";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";

interface ASLCarouselProps {
  setTargetLetter: (letter: string) => void;
  setPrediction: (prediction: string | null) => void;
  setFeedback: (feedback: string) => void;
}

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const ASLCarousel = ({
  setTargetLetter,
  setPrediction,
  setFeedback,
}: ASLCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const scrollSpeed = 0.7;

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationFrame: number;

    const autoScroll = () => {
      if (!el || isHovered) return;

      el.scrollLeft += scrollSpeed;

      // When we've scrolled halfway (end of first set), reset seamlessly
      if (el.scrollLeft >= el.scrollWidth / 2) {
        el.scrollLeft = 0;
      }

      animationFrame = requestAnimationFrame(autoScroll);
    };

    animationFrame = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationFrame);
  }, [isHovered]);

  const scrollLeft = () =>
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  const scrollRight = () =>
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });

  const handleSelectLetter = (letter: string) => {
    setTargetLetter(letter);
    setPrediction("");
    setFeedback("");
  };

  return (
    <div
      className="relative w-full overflow-hidden group select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth px-8 py-6 hide-scrollbar"
      >
        {letters.concat(letters).map((letter, idx) => (
          <div
            key={`${letter}-${idx}`}
            onClick={() => handleSelectLetter(letter)}
            className="flex-shrink-0 p-4 w-[400px] h-[400px] rounded-md overflow-hidden 
                       bg-gradient-to-b from-grey-950 border border-white/10 
                       hover:scale-105 transition-transform cursor-pointer 
                       shadow-[0_4px_15px_rgba(0,0,0,0.3)] flex items-center justify-center"
          >
            <img
              src={`/images/letters_labels/${letter}.png`}
              alt={`ASL ${letter}`}
              className="w-full h-full object-contain"
            />
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={scrollLeft}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 
                   p-3 bg-black/40 hover:bg-black/60 rounded-full text-white 
                   backdrop-blur-md opacity-0 group-hover:opacity-100 transition"
      >
        <MdArrowBackIos size={20} />
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 
                   p-3 bg-black/40 hover:bg-black/60 rounded-full text-white 
                   backdrop-blur-md opacity-0 group-hover:opacity-100 transition"
      >
        <MdArrowForwardIos size={20} />
      </button>
    </div>
  );
};
