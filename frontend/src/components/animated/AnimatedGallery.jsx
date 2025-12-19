import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const AnimatedGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  const categories = ["all", "chairs", "tables", "storage", "labs"];

  const images = [
    {
      id: 1,
      category: "chairs",
      url: "/images/chair1.jpg",
      title: "Student Chair",
    },
    {
      id: 2,
      category: "tables",
      url: "/images/table1.jpg",
      title: "Study Table",
    },
    {
      id: 3,
      category: "storage",
      url: "/images/storage1.jpg",
      title: "Storage Unit",
    },
    {
      id: 4,
      category: "labs",
      url: "/images/lab1.jpg",
      title: "Lab Equipment",
    },
    {
      id: 5,
      category: "chairs",
      url: "/images/chair2.jpg",
      title: "Classroom Chair",
    },
    { id: 6, category: "tables", url: "/images/table2.jpg", title: "Desk" },
    {
      id: 7,
      category: "storage",
      url: "/images/storage2.jpg",
      title: "Cabinet",
    },
    { id: 8, category: "labs", url: "/images/lab2.jpg", title: "Science Lab" },
  ];

  const filteredImages =
    filter === "all" ? images : images.filter((img) => img.category === filter);

  return (
    <section
      ref={ref}
      className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-8 sm:mb-12 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Our Gallery
        </motion.h2>

        <motion.div
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              className={`px-6 py-3 rounded-full font-semibold capitalize transition-all min-h-[48px] touch-manipulation ${
                filter === category
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                  : "bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
              onClick={() => setFilter(category)}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0, rotate: 45 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: -45 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
                onClick={() => setSelectedImage(image)}
                whileHover={{ scale: 1.05, zIndex: 10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                >
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-lg">
                      {image.title}
                    </h3>
                    <p className="text-gray-300 text-sm capitalize">
                      {image.category}
                    </p>
                  </div>
                </motion.div>
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-4xl">
                  {image.title.charAt(0)}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            />
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="relative max-w-4xl w-full bg-gradient-to-br from-slate-900 to-purple-900 rounded-3xl overflow-hidden">
                <motion.button
                  className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white z-10"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedImage(null)}
                >
                  <X size={24} />
                </motion.button>
                <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-8xl">
                  {selectedImage.title.charAt(0)}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {selectedImage.title}
                  </h3>
                  <p className="text-gray-300 capitalize">
                    {selectedImage.category}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AnimatedGallery;
