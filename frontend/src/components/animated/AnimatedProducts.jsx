import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const AnimatedProducts = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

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
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            Our Product Categories
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comprehensive range of educational furniture and equipment
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <MagneticCard
              key={index}
              product={product}
              index={index}
              mousePosition={mousePosition}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const MagneticCard = ({ product, index, mousePosition, isInView }) => {
  const cardRef = useRef(null);
  const [cardCenter, setCardCenter] = useState({ x: 0, y: 0 });
  const [magneticPosition, setMagneticPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (cardRef.current) {
      const updateCardCenter = () => {
        const rect = cardRef.current.getBoundingClientRect();
        setCardCenter({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      };

      updateCardCenter();
      window.addEventListener("resize", updateCardCenter);
      window.addEventListener("scroll", updateCardCenter);

      return () => {
        window.removeEventListener("resize", updateCardCenter);
        window.removeEventListener("scroll", updateCardCenter);
      };
    }
  }, []);

  useEffect(() => {
    if (window.innerWidth >= 1024) {
      const deltaX = mousePosition.x - cardCenter.x;
      const deltaY = mousePosition.y - cardCenter.y;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const maxDistance = 200;

      if (distance < maxDistance) {
        const force = (maxDistance - distance) / maxDistance;
        setMagneticPosition({
          x: deltaX * force * 0.2,
          y: deltaY * force * 0.2,
        });
      } else {
        setMagneticPosition({ x: 0, y: 0 });
      }
    }
  }, [mousePosition, cardCenter]);

  return (
    <motion.div
      ref={cardRef}
      className={`relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${product.gradient} overflow-hidden group cursor-pointer touch-manipulation`}
      initial={{ opacity: 0, scale: 0, rotateY: -90 }}
      animate={
        isInView
          ? {
              opacity: 1,
              scale: 1,
              x: magneticPosition.x,
              y: magneticPosition.y,
              rotateX: -magneticPosition.y * 0.1,
              rotateY: magneticPosition.x * 0.1,
            }
          : {}
      }
      transition={{
        opacity: { duration: 0.6, delay: index * 0.1 },
        scale: { duration: 0.6, delay: index * 0.1 },
        rotateY: { duration: 0.6, delay: index * 0.1 },
        x: { type: "spring", stiffness: 200, damping: 20 },
        y: { type: "spring", stiffness: 200, damping: 20 },
      }}
      whileHover={{
        scale: 1.05,
        zIndex: 10,
        boxShadow: "0 25px 50px rgba(0, 0, 0, 0.3)",
      }}
      whileTap={{ scale: 0.95 }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />

      <motion.div
        className="text-6xl sm:text-7xl mb-4 sm:mb-6"
        animate={{
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        }}
      >
        {product.icon}
      </motion.div>

      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
        {product.title}
      </h3>
      <p className="text-sm sm:text-base text-white/80">{product.subtitle}</p>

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

export default AnimatedProducts;
