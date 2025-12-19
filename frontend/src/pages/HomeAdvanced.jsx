import { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useInView,
  useAnimation,
} from "framer-motion";

const HomeAdvanced = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const { scrollYProgress } = useScroll();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const cursorVariants = {
    default: {
      height: 32,
      width: 32,
      backgroundColor: "rgba(59, 130, 246, 0.5)",
    },
    hover: {
      height: 80,
      width: 80,
      backgroundColor: "rgba(147, 51, 234, 0.3)",
    },
  };

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full mix-blend-difference hidden lg:block"
        variants={cursorVariants}
        animate={cursorVariant}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Hero Section */}
      <HeroSection setCursorVariant={setCursorVariant} />

      {/* About Section */}
      <AboutSection />

      {/* Products Section */}
      <ProductsSection
        mousePosition={mousePosition}
        setCursorVariant={setCursorVariant}
      />

      {/* Stats Section */}
      <StatsSection />

      {/* Footer Section */}
      <FooterSection setCursorVariant={setCursorVariant} />
    </div>
  );
};

const HeroSection = ({ setCursorVariant }) => {
  const text = "Transform Learning Spaces";
  const words = text.split(" ");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Liquid Blob Background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Animated Heading */}
        <div className="mb-6 sm:mb-8">
          {words.map((word, wordIndex) => (
            <motion.span
              key={wordIndex}
              className="inline-block mr-3 sm:mr-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
              initial={{ opacity: 0, y: 50 }}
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
                  className="inline-block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: wordIndex * 0.2 + letterIndex * 0.05,
                  }}
                  whileHover={{
                    y: -10,
                    color: "#fff",
                    transition: { duration: 0.2 },
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.span>
          ))}
        </div>

        {/* Subheading */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-12 px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Durable, comfortable, and colorful furniture designed for schools
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.button
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold text-base sm:text-lg shadow-lg min-h-[56px] touch-manipulation"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            Explore Products 🚀
          </motion.button>
          <motion.button
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold text-base sm:text-lg shadow-lg min-h-[56px] touch-manipulation"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(147, 51, 234, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            Get Quote 📞
          </motion.button>
        </motion.div>
      </div>

      {/* Floating Elements */}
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
    </section>
  );
};

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const features = [
    {
      icon: "💎",
      title: "Premium Quality Materials",
      description:
        "We use only the finest materials to ensure durability and longevity",
    },
    {
      icon: "🏥",
      title: "Ergonomic Design",
      description: "Designed keeping student comfort and health in mind",
    },
    {
      icon: "🎨",
      title: "Customization Options",
      description:
        "Tailored solutions to match your institution's requirements",
    },
    {
      icon: "🚚",
      title: "Nationwide Service",
      description: "Pan-India delivery and installation support",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Side - Classroom Scene */}
          <motion.div
            className="relative"
            initial={{ x: -400, opacity: 0, rotateY: 90 }}
            animate={controls}
            variants={{
              visible: {
                x: 0,
                opacity: 1,
                rotateY: 0,
                transition: {
                  duration: 1.2,
                  ease: [0.6, 0.05, 0.01, 0.9],
                },
              },
            }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="relative bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl p-8 sm:p-12 backdrop-blur-sm border border-white/10">
              <motion.div
                className="grid grid-cols-2 gap-6 sm:gap-8"
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={{
                  visible: {
                    transition: {
                      staggerChildren: 0.2,
                    },
                  },
                }}
              >
                {["🏫", "🪑", "📚", "✏️"].map((icon, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center justify-center text-6xl sm:text-7xl md:text-8xl"
                    variants={{
                      hidden: { scale: 0, rotate: -180 },
                      visible: {
                        scale: 1,
                        rotate: 0,
                        transition: {
                          type: "spring",
                          stiffness: 200,
                          damping: 15,
                        },
                      },
                    }}
                    whileHover={{
                      scale: 1.2,
                      rotate: 360,
                      transition: { duration: 0.6 },
                    }}
                  >
                    {icon}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={controls}
            variants={{
              visible: {
                x: 0,
                opacity: 1,
                transition: {
                  duration: 1.2,
                  ease: [0.6, 0.05, 0.01, 0.9],
                },
              },
            }}
          >
            <motion.h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              Since 1998
            </motion.h2>
            <motion.p
              className="text-base sm:text-lg text-gray-300 mb-8 sm:mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              With over 27 years of excellence, Kaushal School Furniture has
              been the trusted choice for educational institutions across India.
              We combine traditional craftsmanship with modern design to create
              furniture that enhances the learning experience.
            </motion.p>

            {/* Features */}
            <div className="space-y-4 sm:space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-4 sm:p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                >
                  <motion.div
                    className="text-3xl sm:text-4xl flex-shrink-0"
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    {feature.icon}
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProductsSection = ({ mousePosition, setCursorVariant }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  const products = [
    {
      icon: "🪑",
      title: "Student Chairs",
      subtitle: "Seating Solutions",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: "📝",
      title: "Study Tables",
      subtitle: "Classroom Furniture",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: "🗄️",
      title: "Storage Units",
      subtitle: "Organization",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: "🎓",
      title: "Classroom Desks",
      subtitle: "Educational Furniture",
      gradient: "from-green-500 to-teal-500",
    },
    {
      icon: "📚",
      title: "Library Furniture",
      subtitle: "Reading Spaces",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: "🔬",
      title: "Lab Equipment",
      subtitle: "Science Labs",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: "🎨",
      title: "Play Equipment",
      subtitle: "Activity Areas",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: "💼",
      title: "Staff Furniture",
      subtitle: "Administrative",
      gradient: "from-gray-600 to-gray-800",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-12 sm:mb-16 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Our Product Range
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.slice(0, 4).map((product, index) => (
            <MagneticCard
              key={index}
              product={product}
              index={index}
              mousePosition={mousePosition}
              isInView={isInView}
              setCursorVariant={setCursorVariant}
            />
          ))}
        </div>

        <motion.div
          className="mt-8 sm:mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold text-base sm:text-lg shadow-lg min-h-[56px] touch-manipulation"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            View All Products ({products.length})
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const MagneticCard = ({
  product,
  index,
  mousePosition,
  isInView,
  setCursorVariant,
}) => {
  const cardRef = useRef(null);
  const [cardPosition, setCardPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCardPosition({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }
  }, []);

  const distance = Math.sqrt(
    Math.pow(mousePosition.x - cardPosition.x, 2) +
      Math.pow(mousePosition.y - cardPosition.y, 2)
  );

  const maxDistance = 200;
  const magneticStrength = Math.max(0, 1 - distance / maxDistance);

  const offsetX = (mousePosition.x - cardPosition.x) * magneticStrength * 0.3;
  const offsetY = (mousePosition.y - cardPosition.y) * magneticStrength * 0.3;

  return (
    <motion.div
      ref={cardRef}
      className={`relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${product.gradient} overflow-hidden group cursor-pointer touch-manipulation`}
      initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
      animate={
        isInView
          ? {
              opacity: 1,
              scale: 1,
              rotateY: 0,
              x: offsetX,
              y: offsetY,
            }
          : {}
      }
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{
        scale: 1.05,
        rotateZ: 2,
        boxShadow: "0 25px 50px rgba(0, 0, 0, 0.3)",
      }}
      onMouseEnter={() => setCursorVariant("hover")}
      onMouseLeave={() => setCursorVariant("default")}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />

      <motion.div
        className="text-6xl sm:text-7xl mb-4 sm:mb-6"
        animate={{
          rotateY: [0, 360],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
          delay: index * 0.2,
        }}
      >
        {product.icon}
      </motion.div>

      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
        {product.title}
      </h3>
      <p className="text-sm sm:text-base text-white/80">{product.subtitle}</p>

      {/* Hover Arrow */}
      <motion.div
        className="absolute bottom-6 right-6 text-white text-2xl"
        initial={{ opacity: 0, x: -10 }}
        whileHover={{ opacity: 1, x: 0 }}
      >
        →
      </motion.div>
    </motion.div>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const stats = [
    {
      icon: "🏆",
      number: 27,
      suffix: "+",
      label: "Years Experience",
      sublabel: "Since 1998",
    },
    {
      icon: "🎓",
      number: 500,
      suffix: "+",
      label: "Happy Schools",
      sublabel: "Across India",
    },
    {
      icon: "✅",
      number: 1000,
      suffix: "+",
      label: "Projects Completed",
      sublabel: "Successfully",
    },
    {
      icon: "⭐",
      number: 100,
      suffix: "%",
      label: "Quality Assured",
      sublabel: "Premium Materials",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-12 sm:mb-16 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Our Achievements
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              stat={stat}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ stat, index, isInView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = stat.number;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, stat.number]);

  return (
    <motion.div
      className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 overflow-hidden group"
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{
        scale: 1.05,
        backgroundColor: "rgba(255, 255, 255, 0.15)",
      }}
    >
      {/* Animated Icon */}
      <motion.div
        className="text-5xl sm:text-6xl mb-4"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
          delay: index * 0.3,
        }}
      >
        {stat.icon}
      </motion.div>

      {/* Counter */}
      <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
        {count}
        {stat.suffix}
      </div>

      {/* Label */}
      <div className="text-lg sm:text-xl font-semibold text-white/90 mb-1">
        {stat.label}
      </div>

      {/* Sublabel */}
      <div className="text-sm sm:text-base text-white/60">{stat.sublabel}</div>

      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/20 to-pink-500/0 opacity-0 group-hover:opacity-100"
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

const FooterSection = ({ setCursorVariant }) => {
  const [wavePhase, setWavePhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWavePhase((prev) => (prev + 0.05) % (Math.PI * 2));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const generateWavePath = () => {
    const width = 1920;
    const height = 100;
    const amplitude = 30;
    const frequency = 0.01;

    let path = `M 0 ${height}`;

    for (let x = 0; x <= width; x += 10) {
      const y = height / 2 + Math.sin(x * frequency + wavePhase) * amplitude;
      path += ` L ${x} ${y}`;
    }

    path += ` L ${width} ${height} L 0 ${height} Z`;
    return path;
  };

  return (
    <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Wave */}
      <div className="absolute top-0 left-0 right-0 h-32 overflow-hidden">
        <svg
          className="absolute top-0 left-0 w-full h-full"
          viewBox="0 0 1920 100"
          preserveAspectRatio="none"
        >
          <motion.path
            d={generateWavePath()}
            fill="url(#waveGradient)"
            animate={{ d: generateWavePath() }}
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
        >
          Ready to Transform Your School?
        </motion.h2>

        <motion.p
          className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12 px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false }}
        >
          Get in touch with us today for a free consultation and quote
        </motion.p>

        <motion.button
          className="px-10 py-5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-full font-semibold text-lg sm:text-xl shadow-2xl min-h-[56px] touch-manipulation"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false }}
          whileHover={{
            scale: 1.1,
            boxShadow: "0 25px 50px rgba(139, 92, 246, 0.5)",
          }}
          whileTap={{ scale: 0.95 }}
          onMouseEnter={() => setCursorVariant("hover")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          Contact Us Today! 📞
        </motion.button>

        {/* Floating Contact Icons */}
        <motion.div
          className="mt-12 sm:mt-16 flex justify-center gap-6 sm:gap-8 flex-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: false }}
        >
          {["📧", "📱", "🌐", "📍"].map((icon, index) => (
            <motion.div
              key={index}
              className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-white/10 rounded-full backdrop-blur-sm border border-white/20 text-2xl sm:text-3xl cursor-pointer touch-manipulation"
              whileHover={{
                scale: 1.2,
                rotate: 360,
                backgroundColor: "rgba(255, 255, 255, 0.2)",
              }}
              whileTap={{ scale: 0.9 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                y: {
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                },
              }}
              onMouseEnter={() => setCursorVariant("hover")}
              onMouseLeave={() => setCursorVariant("default")}
            >
              {icon}
            </motion.div>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.p
          className="mt-12 sm:mt-16 text-sm sm:text-base text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: false }}
        >
          © 1998-2024 Kaushal School Furniture. All rights reserved.
        </motion.p>
      </div>
    </section>
  );
};

export default HomeAdvanced;
