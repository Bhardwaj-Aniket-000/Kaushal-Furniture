import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const AnimatedStats = () => {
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
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
        >
          Why Choose Kaushal School Furniture?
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
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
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
  }, [isInView, stat.number, hasAnimated]);

  return (
    <motion.div
      className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 overflow-hidden group"
      initial={{ opacity: 0, y: 50, scale: 0.8, rotate: -180 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.2,
        type: "spring",
        stiffness: 200,
        damping: 15,
      }}
      whileHover={{
        scale: 1.05,
        backgroundColor: "rgba(255, 255, 255, 0.15)",
      }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/20 to-pink-500/0 opacity-0 group-hover:opacity-100"
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="text-5xl sm:text-6xl mb-4 relative z-10"
        animate={{
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.3,
        }}
      >
        {stat.icon}
      </motion.div>

      <motion.div
        className="text-4xl sm:text-5xl font-bold text-white mb-2 relative z-10"
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {count}
        {stat.suffix}
      </motion.div>

      <div className="text-lg sm:text-xl font-semibold text-white/90 mb-1 relative z-10">
        {stat.label}
      </div>

      <div className="text-sm sm:text-base text-white/60 relative z-10">
        {stat.sublabel}
      </div>
    </motion.div>
  );
};

export default AnimatedStats;
