import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from "lucide-react";

const AnimatedFooter = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [wavePhase, setWavePhase] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWavePhase((prev) => (prev + 0.05) % (Math.PI * 2));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const generateWavePath = (offset = 0) => {
    const width = 1440;
    const height = 100;
    const amplitude = 30;
    const frequency = 0.01;

    let path = `M 0 ${height}`;

    for (let x = 0; x <= width; x += 10) {
      const y =
        height / 2 + Math.sin(x * frequency + wavePhase + offset) * amplitude;
      path += ` L ${x} ${y}`;
    }

    path += ` L ${width} ${height} L 0 ${height} Z`;
    return path;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Story", href: "/about" },
      { name: "Careers", href: "#" },
      { name: "Blog", href: "#" },
    ],
    products: [
      { name: "Student Chairs", href: "/products" },
      { name: "Study Tables", href: "/products" },
      { name: "Storage Units", href: "/products" },
      { name: "Lab Equipment", href: "/products" },
    ],
    support: [
      { name: "Contact Us", href: "/contact" },
      { name: "FAQ", href: "#" },
      { name: "Shipping", href: "#" },
      { name: "Returns", href: "#" },
    ],
    admin: [{ name: "Admin Panel", href: "/admin" }],
  };

  const socialIcons = [
    {
      icon: <Facebook size={20} />,
      href: "#",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Twitter size={20} />,
      href: "#",
      color: "from-sky-500 to-sky-600",
    },
    {
      icon: <Instagram size={20} />,
      href: "#",
      color: "from-pink-500 to-purple-600",
    },
    {
      icon: <Linkedin size={20} />,
      href: "#",
      color: "from-blue-600 to-blue-700",
    },
  ];

  return (
    <footer
      className="relative bg-white overflow-hidden"
      style={{
        boxShadow:
          "0 -4px 6px -1px rgba(0, 0, 0, 0.1), 0 -2px 4px -1px rgba(0, 0, 0, 0.06)",
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-32 overflow-hidden">
        <svg
          className="absolute top-0 left-0 w-full h-full"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="waveGradient1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#007BFF" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#007BFF" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#007BFF" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient
              id="waveGradient2"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#007BFF" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#007BFF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#007BFF" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <motion.path
            d={generateWavePath(0)}
            fill="url(#waveGradient1)"
            animate={{ d: generateWavePath(0) }}
          />
          <motion.path
            d={generateWavePath(Math.PI)}
            fill="url(#waveGradient2)"
            animate={{ d: generateWavePath(Math.PI) }}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0 }}
            viewport={{ once: false }}
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                className="text-4xl"
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                🪑
              </motion.div>
              <div>
                <h3 className="text-xl font-bold text-[#007BFF]">Kaushal</h3>
                <p className="text-sm text-[#64748B]">School Furniture</p>
              </div>
            </div>
            <p className="text-[#64748B] text-sm leading-relaxed mb-4">
              Transforming learning spaces since 1998 with premium quality
              educational furniture.
            </p>
            <div className="flex gap-3">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-[#007BFF] rounded-full flex items-center justify-center text-white"
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: false }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: index * 0.1 },
                    scale: { duration: 0.5, delay: index * 0.1 },
                    rotate: { duration: 0.5, delay: index * 0.1 },
                    y: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    },
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(
            ([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (categoryIndex + 1) * 0.1 }}
                viewport={{ once: false }}
              >
                <h4 className="text-lg font-semibold text-[#1E293B] mb-4 capitalize">
                  {category}
                </h4>
                <ul className="space-y-2">
                  {links.map((link, linkIndex) => (
                    <motion.li
                      key={linkIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: linkIndex * 0.05 }}
                      viewport={{ once: false }}
                    >
                      <motion.a
                        href={link.href}
                        className="text-[#64748B] hover:text-[#007BFF] transition-colors text-sm inline-block"
                        whileHover={{ x: 5, color: "#007BFF" }}
                      >
                        {link.name}
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )
          )}
        </div>

        <motion.div
          className="border-t border-[#1E293B]/10 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: false }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[#64748B] text-sm text-center sm:text-left">
              © 1998-2024 Kaushal School Furniture. All rights reserved. |
              Designed by{" "}
              <a
                href="https://larawans.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#007BFF] hover:underline"
              >
                Larawans Digital Agency
              </a>
            </p>
            <div className="flex gap-6 text-sm">
              <motion.a
                href="#"
                className="text-[#64748B] hover:text-[#007BFF] transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#"
                className="text-[#64748B] hover:text-[#007BFF] transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Terms of Service
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#007BFF] rounded-full flex items-center justify-center text-white shadow-2xl z-50"
        initial={{ opacity: 0, y: 100 }}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          y: showBackToTop ? 0 : 100,
        }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.1, rotate: 360 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        style={{ pointerEvents: showBackToTop ? "auto" : "none" }}
      >
        <ArrowUp size={24} />
      </motion.button>
    </footer>
  );
};

export default AnimatedFooter;
