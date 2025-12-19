import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import Logo from "../assets/Logo.png";
import gsap from "gsap";
import { useGSAP } from "../hooks/useGSAP";

const AnimatedHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);
  const logoRef = useRef(null);
  const navRef = useRef(null);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  useGSAP(() => {
    if (logoRef.current) {
      gsap.from(logoRef.current, {
        x: -200,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: "power3.out",
        rotate: 90,
      });
    }

    if (navRef.current) {
      const navItems = navRef.current.querySelectorAll("a");
      navItems.forEach((item, index) => {
        gsap.from(item, {
          y: -20,
          opacity: 1,
          duration: 0.6,
          delay: 1.5 + index * 0.15,
          ease: "power2.out",
        });
      });
    }
  }, []);

  useEffect(() => {
    let lastScroll = 0;

    const handleScroll = () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 100) {
        gsap.to(headerRef.current, {
          y: -100,
          duration: 0.3,
          ease: "power2.inOut",
        });
      } else {
        gsap.to(headerRef.current, {
          y: 0,
          duration: 0.3,
          ease: "power2.inOut",
        });
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header ref={headerRef} className="bg-white shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="group" ref={logoRef}>
            <img
              src={Logo}
              alt="Kaushal School Furniture"
              className="h-18 w-auto object-contain transition-all duration-300 group-hover:scale-105"
            />
          </Link>

          <nav ref={navRef} className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-semibold transition-all duration-300 relative group text-slate-700"
                style={{
                  color: isActive(link.path)
                    ? "var(--color-primary)"
                    : undefined,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-primary)")
                }
                onMouseLeave={(e) =>
                  !isActive(link.path) &&
                  (e.currentTarget.style.color = "#334155")
                }
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                    isActive(link.path) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                  style={{
                    background: `linear-gradient(to right, var(--color-primary), var(--color-secondary))`,
                  }}
                ></span>
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-slate-700 transition-colors duration-300 rounded-lg"
            style={{
              backgroundColor: isMenuOpen ? "var(--color-light)" : undefined,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--color-primary)";
              e.currentTarget.style.backgroundColor = "var(--color-light)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#334155";
              e.currentTarget.style.backgroundColor = isMenuOpen
                ? "var(--color-light)"
                : "transparent";
            }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4 animate-fade-in">
            <div className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    background: isActive(link.path)
                      ? `linear-gradient(to right, var(--color-light), var(--color-light))`
                      : undefined,
                    color: isActive(link.path)
                      ? "var(--color-primary)"
                      : "#334155",
                  }}
                  className="font-semibold py-3 px-4 rounded-xl transition-all duration-300 animate-slide-in-left shadow-md"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "var(--color-light)";
                    e.currentTarget.style.color = "var(--color-primary)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(link.path)) {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "#334155";
                    }
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default AnimatedHeader;
