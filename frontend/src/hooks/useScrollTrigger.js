import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useScrollTrigger = (callback, dependencies = []) => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      callback(gsap, ScrollTrigger);
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, dependencies);
};

export const useScrollAnimation = (
  ref,
  animationConfig,
  triggerConfig = {}
) => {
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;

    const animation = gsap.fromTo(
      element,
      animationConfig.from || { opacity: 0, y: 50 },
      {
        ...animationConfig.to,
        scrollTrigger: {
          trigger: element,
          start: triggerConfig.start || "top 80%",
          end: triggerConfig.end || "bottom 20%",
          toggleActions:
            triggerConfig.toggleActions || "play none none reverse",
          ...triggerConfig,
        },
      }
    );

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) trigger.kill();
      });
    };
  }, [ref, animationConfig, triggerConfig]);
};

export default useScrollTrigger;
