import { useRef, useEffect } from "react";
import {
  motion,
  useInView,
  useAnimation,
  useScroll,
  useTransform,
} from "framer-motion";

const AnimatedAbout = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const controls = useAnimation();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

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
      className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <motion.div
        className="absolute top-1/2 left-1/2 text-[20rem] opacity-5 pointer-events-none"
        style={{ y, x: "-50%", translateY: "-50%" }}
      >
        🏆
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            className="relative"
            initial={{ x: -400, opacity: 0, rotateY: 90, scale: 0 }}
            animate={controls}
            variants={{
              visible: {
                x: 0,
                opacity: 1,
                rotateY: 0,
                scale: 1,
                transition: {
                  duration: 1.2,
                  ease: [0.6, 0.05, 0.01, 0.9],
                  type: "spring",
                  stiffness: 100,
                },
              },
            }}
            whileHover={{ scale: 1.05, rotateY: 2 }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
          >
            <div className="relative bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl p-8 sm:p-12 backdrop-blur-sm border border-white/10">
              <motion.div
                className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-2xl"
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="text-center">
                  <div className="text-sm">Since</div>
                  <div className="text-2xl">1998</div>
                </div>
              </motion.div>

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

          <motion.div
            initial={{ x: 400, opacity: 0, rotateY: -90, scale: 0 }}
            animate={controls}
            variants={{
              visible: {
                x: 0,
                opacity: 1,
                rotateY: 0,
                scale: 1,
                transition: {
                  duration: 1.2,
                  ease: [0.6, 0.05, 0.01, 0.9],
                },
              },
            }}
          >
            <motion.h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent inline-block"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                Since 1998
              </motion.span>
            </motion.h2>

            <motion.p
              className="text-base sm:text-lg text-gray-300 mb-8 sm:mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              With over 27 years of excellence, Kaushal School Furniture has
              been the trusted choice for educational institutions across India.
              We combine traditional craftsmanship with modern design to create
              furniture that enhances the learning experience.
            </motion.p>

            <div className="space-y-4 sm:space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-4 sm:p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                >
                  <motion.div
                    className="text-3xl sm:text-4xl flex-shrink-0"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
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

export default AnimatedAbout;
