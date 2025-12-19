import { useRef } from "react";
import { useGSAP } from "../hooks/useGSAP";
import { fadeInUp } from "../utils/gsapAnimations";

const AnimatedSection = ({
  children,
  className = "",
  animation = "fadeInUp",
  delay = 0,
  distance = 60,
}) => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    if (sectionRef.current) {
      if (animation === "fadeInUp") {
        fadeInUp(sectionRef.current, {
          distance: distance,
          duration: 1,
          delay: delay,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }
  }, [animation, delay, distance]);

  return (
    <div ref={sectionRef} className={className}>
      {children}
    </div>
  );
};

export default AnimatedSection;
