import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "../../assets/Logo.png";

const AnimatedNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollDirection, setScrollDirection] = useState("up");
  const [lastScrollY, setLastScrollY] = useState(0);
  const { scrollY } = useScroll();

  const navbarHeight = useTransform(scrollY, [0, 100], [64, 56]);
  const navbarBlur = useTransform(scrollY, [0, 100], [0, 10]);
  const navbarOpacity = useTransform(scrollY, [0, 100], [0.95, 0.98]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setScrollDirection("down");
      } else {
        setScrollDirection("up");
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const logoVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
  };

  const menuItemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        type: "spring",
      },
    }),
  };

  const underlineVariants = {
    initial: { width: "0%" },
    hover: { width: "100%" },
  };

  const mobileMenuVariants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const mobileMenuItemVariants = {
    closed: { y: 20, opacity: 0 },
    open: (i) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
      },
    }),
  };

  const hamburgerVariants = {
    closed: { rotate: 0 },
    open: { rotate: 180 },
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 bg-[#2C3E50] shadow-lg"
        style={{
          height: navbarHeight,
          backdropFilter: `blur(${navbarBlur}px)`,
          opacity: navbarOpacity,
          boxShadow:
            "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        }}
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            <motion.a
              href="/"
              className="flex items-center"
              variants={logoVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={Logo}
                alt="Kaushal School Furniture"
                className="h-12 sm:h-14 md:h-16 w-auto object-contain"
              />
            </motion.a>

            <div className="hidden lg:flex items-center gap-8">
              {menuItems.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="relative text-white hover:text-[#007BFF] transition-colors py-2 group"
                  custom={i}
                  variants={menuItemVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-[#007BFF]"
                    variants={underlineVariants}
                    initial="initial"
                    whileHover="hover"
                  />
                </motion.a>
              ))}
            </div>

            <motion.button
              className="lg:hidden w-12 h-12 flex items-center justify-center text-white"
              onClick={() => setIsOpen(!isOpen)}
              variants={hamburgerVariants}
              animate={isOpen ? "open" : "closed"}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
        onClick={() => setIsOpen(false)}
      />

      <motion.div
        className="fixed top-0 right-0 bottom-0 w-80 bg-[#2C3E50] z-40 lg:hidden shadow-2xl"
        variants={mobileMenuVariants}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
      >
        <div className="flex flex-col h-full pt-24 px-8">
          {menuItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="py-4 text-xl text-white hover:text-[#007BFF] border-b border-white/10 transition-colors"
              custom={i}
              variants={mobileMenuItemVariants}
              onClick={() => setIsOpen(false)}
              whileHover={{ x: 10, color: "#fff" }}
              whileTap={{ scale: 0.95 }}
            >
              {item.name}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default AnimatedNavbar;
