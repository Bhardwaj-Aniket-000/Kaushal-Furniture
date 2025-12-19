import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useState, useEffect } from "react";
import banner1 from "../../assets/banner1.jpg";
import banner2 from "../../assets/banner2.jpg";
import banner3 from "../../assets/banner3.jpg";
import banner4 from "../../assets/banner4.jpg";
import banner5 from "../../assets/banner5.jpg";
import banner6 from "../../assets/banner6.jpg";
import banner7 from "../../assets/banner7.jpg";

const AnimatedHero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const text = "Transform Learning Spaces";
  const words = text.split(" ");

  const sliderImages = [
    { id: 1, url: banner1, alt: "School Furniture Banner 1" },
    { id: 2, url: banner2, alt: "School Furniture Banner 2" },
    { id: 3, url: banner3, alt: "School Furniture Banner 3" },
    { id: 4, url: banner4, alt: "School Furniture Banner 4" },
    { id: 5, url: banner5, alt: "School Furniture Banner 5" },
    { id: 6, url: banner6, alt: "School Furniture Banner 6" },
    { id: 7, url: banner7, alt: "School Furniture Banner 7" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderImages.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Image Slider Background - 80% width */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[80%] h-[70vh] rounded-3xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1 }}
            >
              <img
                src={sliderImages[currentSlide].url}
                alt={sliderImages[currentSlide].alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-slate-900/30" />
            </motion.div>
          </AnimatePresence>

          {/* Slider Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {sliderImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 touch-manipulation ${
                  index === currentSlide ? "w-12 bg-white" : "w-2 bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Liquid Blob Background Effects */}
      <motion.div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ y }}
      >
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </motion.div>

      <motion.div
        className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ opacity }}
      >
        <div className="mb-6 sm:mb-8">
          {words.map((word, wordIndex) => (
            <motion.span
              key={wordIndex}
              className="inline-block mr-3 sm:mr-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: wordIndex * 0.2,
                ease: [0.6, 0.05, 0.01, 0.9],
              }}
            >
              {word.split("").map((letter, letterIndex) => (
                <motion.span
                  key={letterIndex}
                  className="inline-block"
                  initial={{ opacity: 0, y: 100 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    color: ["#FFFFFF", "#007BFF", "#FFFFFF"],
                  }}
                  transition={{
                    duration: 0.5,
                    delay: wordIndex * 0.2 + letterIndex * 0.05,
                    color: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    },
                  }}
                  whileHover={{
                    y: [0, -20, 0],
                    scale: 1.2,
                    transition: { duration: 0.4 },
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.span>
          ))}
        </div>

        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 sm:mb-12 px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Durable, comfortable, and colorful furniture designed for schools
        </motion.p>

        <motion.div
          className="mt-16 sm:mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.div
            className="text-4xl"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            ↓
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute top-20 left-10 text-6xl hidden lg:block"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🪑
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-10 text-6xl hidden lg:block"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        📚
      </motion.div>
      <motion.div
        className="absolute top-1/2 left-20 text-5xl hidden lg:block"
        animate={{
          x: [0, 15, 0],
          rotate: [0, 15, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ✏️
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-20 text-5xl hidden lg:block"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🎓
      </motion.div>
    </section>
  );
};

export default AnimatedHero;
