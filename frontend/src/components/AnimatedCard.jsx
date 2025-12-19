import { useRef } from "react";
import { useGSAP } from "../hooks/useGSAP";
import { scrollFadeIn } from "../utils/gsapAnimations";

const AnimatedCard = ({ children, delay = 0, className = "" }) => {
  const cardRef = useRef(null);

  useGSAP(() => {
    if (cardRef.current) {
      scrollFadeIn(cardRef.current, {
        distance: 50,
        duration: 0.8,
        delay: delay,
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }
  }, [delay]);

  return (
    <div ref={cardRef} className={className}>
      {children}
    </div>
  );
};

export default AnimatedCard;
