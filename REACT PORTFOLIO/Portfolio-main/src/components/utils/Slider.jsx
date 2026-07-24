import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

// Swap these with your own highlights / featured work / achievements
const slides = [
  {
    title: "Embedded Systems",
    text: "Designing firmware and microcontroller-based systems for real-world hardware.",
  },
  {
    title: "IoT Prototypes",
    text: "Connecting sensors, boards, and cloud dashboards into working end-to-end products.",
  },
  {
    title: "Circuit to Code",
    text: "Comfortable moving between schematics, PCB layout, and the software that drives them.",
  },
];

const AUTOPLAY_MS = 4500;

/**
 * Slider
 * A minimal autoplay slide/carousel section, separate in purpose from
 * the Header (navigation) and Work (grid) sections below it.
 */
const Slider = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (dir) => {
    setDirection(dir);
    setIndex((i) => (i + dir + slides.length) % slides.length);
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section
      id="slider"
      className="py-20 px-6 bg-[#01191d]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container mx-auto max-w-3xl text-center">
        <div className="relative h-56 flex items-center justify-center overflow-hidden">
          <button
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="absolute left-0 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-teal-400 hover:border-teal-500 transition-colors"
          >
            <HiChevronLeft size={20} />
          </button>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="px-16"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                {slides[index].title}
              </h3>
              <p className="text-gray-400 max-w-lg mx-auto">
                {slides[index].text}
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => go(1)}
            aria-label="Next slide"
            className="absolute right-0 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-teal-400 hover:border-teal-500 transition-colors"
          >
            <HiChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-teal-400" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Slider;
