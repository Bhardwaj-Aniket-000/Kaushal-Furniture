import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "../hooks/useGSAP";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const HeroSection = ({ backgroundImage }) => {
  const heroRef = useRef(null);
  const headingRef = useRef(null);
  const subheadingRef = useRef(null);
  const buttonsRef = useRef(null);
  const statsRef = useRef(null);

  // ScrollTrigger animation with scale effects
  useGSAP(() => {
    // Create a timeline with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top 80%", // Animation starts when hero section enters 80% of viewport
        end: "bottom 20%",
        toggleActions: "play none none reverse", // Play on enter, reverse on leave
      },
      defaults: { ease: "back.out(1.7)" }, // Bouncy easing effect
    });

    // Animate heading: scale from 0 to 1
    tl.from(headingRef.current, {
      scale: 0,
      opacity: 0,
      duration: 1,
    })
      // Animate subheading: scale from 0 to 1 with 0.2s delay
      .from(
        subheadingRef.current,
        {
          scale: 0,
          opacity: 0,
          duration: 0.9,
        },
        "-=0.7" // Overlap with previous animation
      )
      // Animate buttons: scale from 0 to 1 with stagger
      .from(
        buttonsRef.current.children,
        {
          scale: 0,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2, // 0.2s delay between each button
        },
        "-=0.6" // Overlap with previous animation
      )
      // Animate stats section
      .from(
        statsRef.current.children,
        {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
        },
        "-=0.4"
      );
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-5xl mx-auto">
          <h1
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight"
          >
            Transform Learning Spaces with Quality Furniture
          </h1>

          <p
            ref={subheadingRef}
            className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Durable, comfortable, and colorful furniture designed for schools
            and educational institutions
          </p>

          <div
            ref={buttonsRef}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/products"
              className="group relative px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:bg-blue-700 hover:scale-105 shadow-xl hover:shadow-2xl min-w-[200px] flex items-center justify-center gap-2"
            >
              <span className="relative z-10">Explore Products</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            <Link
              to="/contact"
              className="group px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white hover:text-blue-600 hover:scale-105 shadow-xl hover:shadow-2xl min-w-[200px] flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>Get Quote</span>
            </Link>
          </div>

          <div
            ref={statsRef}
            className="mt-12 flex flex-wrap justify-center gap-8 text-white"
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-1">25+</div>
              <div className="text-sm md:text-base text-gray-300">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-1">5000+</div>
              <div className="text-sm md:text-base text-gray-300">
                Happy Schools
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-1">100+</div>
              <div className="text-sm md:text-base text-gray-300">
                Cities Covered
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
