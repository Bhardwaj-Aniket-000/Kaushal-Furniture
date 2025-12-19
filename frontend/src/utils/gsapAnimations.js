import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const fadeIn = (element, options = {}) => {
  return gsap.from(element, {
    opacity: 0,
    duration: options.duration || 1,
    delay: options.delay || 0,
    ease: options.ease || "power2.out",
    ...options,
  });
};

export const fadeInUp = (element, options = {}) => {
  return gsap.from(element, {
    opacity: 0,
    y: options.distance || 50,
    duration: options.duration || 1,
    delay: options.delay || 0,
    ease: options.ease || "power3.out",
    ...options,
  });
};

export const fadeInLeft = (element, options = {}) => {
  return gsap.from(element, {
    opacity: 0,
    x: options.distance || -50,
    duration: options.duration || 1,
    delay: options.delay || 0,
    ease: options.ease || "power3.out",
    ...options,
  });
};

export const fadeInRight = (element, options = {}) => {
  return gsap.from(element, {
    opacity: 0,
    x: options.distance || 50,
    duration: options.duration || 1,
    delay: options.delay || 0,
    ease: options.ease || "power3.out",
    ...options,
  });
};

export const scaleIn = (element, options = {}) => {
  return gsap.from(element, {
    scale: options.scale || 0.8,
    opacity: 0,
    duration: options.duration || 0.8,
    delay: options.delay || 0,
    ease: options.ease || "back.out(1.7)",
    ...options,
  });
};

export const staggerFadeIn = (elements, options = {}) => {
  return gsap.from(elements, {
    opacity: 0,
    y: options.distance || 30,
    duration: options.duration || 0.8,
    stagger: options.stagger || 0.1,
    ease: options.ease || "power2.out",
    ...options,
  });
};

export const parallaxEffect = (element, options = {}) => {
  return gsap.to(element, {
    y: options.distance || -100,
    ease: "none",
    scrollTrigger: {
      trigger: options.trigger || element,
      start: options.start || "top bottom",
      end: options.end || "bottom top",
      scrub: options.scrub !== undefined ? options.scrub : 1,
      ...options.scrollTrigger,
    },
  });
};

export const scrollFadeIn = (element, options = {}) => {
  return gsap.from(element, {
    opacity: 0,
    y: options.distance || 50,
    duration: options.duration || 1,
    ease: options.ease || "power2.out",
    scrollTrigger: {
      trigger: element,
      start: options.start || "top 80%",
      end: options.end || "bottom 20%",
      toggleActions: options.toggleActions || "play none none reverse",
      ...options.scrollTrigger,
    },
  });
};

export const counterAnimation = (element, options = {}) => {
  const target = options.target || 100;
  const duration = options.duration || 2;

  const obj = { value: 0 };

  return gsap.to(obj, {
    value: target,
    duration: duration,
    ease: "power1.out",
    onUpdate: () => {
      if (element) {
        element.textContent = Math.floor(obj.value) + (options.suffix || "");
      }
    },
    scrollTrigger: options.scrollTrigger || {
      trigger: element,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
};

export const revealText = (element, options = {}) => {
  return gsap.from(element, {
    opacity: 0,
    y: 20,
    duration: options.duration || 0.8,
    stagger: options.stagger || 0.05,
    ease: options.ease || "power2.out",
    ...options,
  });
};

export const rotateIn = (element, options = {}) => {
  return gsap.from(element, {
    rotation: options.rotation || 180,
    opacity: 0,
    duration: options.duration || 1,
    ease: options.ease || "back.out(1.7)",
    ...options,
  });
};

export const slideInFromBottom = (element, options = {}) => {
  return gsap.from(element, {
    y: options.distance || 100,
    opacity: 0,
    duration: options.duration || 1,
    ease: options.ease || "power3.out",
    scrollTrigger: {
      trigger: element,
      start: options.start || "top 85%",
      toggleActions: "play none none reverse",
      ...options.scrollTrigger,
    },
  });
};

export const createTimeline = (options = {}) => {
  return gsap.timeline(options);
};

export const animateOnScroll = (elements, animation, options = {}) => {
  elements.forEach((element, index) => {
    gsap.from(element, {
      ...animation,
      delay: index * (options.stagger || 0.1),
      scrollTrigger: {
        trigger: element,
        start: options.start || "top 80%",
        toggleActions: options.toggleActions || "play none none reverse",
        ...options.scrollTrigger,
      },
    });
  });
};
