# GSAP Animation Implementation Guide

## Overview
This guide explains how to use GSAP animations in your React + Vite project with best practices and examples.

## Installation
GSAP has been installed in your project:
```bash
npm install gsap
```

## Project Structure
```
src/
├── hooks/
│   ├── useGSAP.js              # Custom GSAP hook with cleanup
│   └── useScrollTrigger.js     # ScrollTrigger hook
├── utils/
│   └── gsapAnimations.js       # Reusable animation functions
├── components/
│   ├── AnimatedCard.jsx        # Example animated card component
│   ├── AnimatedSection.jsx     # Example animated section
│   └── AnimatedHeader.jsx      # Animated header with scroll behavior
└── pages/
    └── HomeAnimated.jsx        # Full example with multiple animations
```

## Core Concepts

### 1. useGSAP Hook
Custom hook that handles GSAP context and cleanup automatically.

```jsx
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';

const MyComponent = () => {
  const elementRef = useRef(null);

  useGSAP(() => {
    // Your GSAP animations here
    gsap.from(elementRef.current, {
      opacity: 0,
      y: 50,
      duration: 1
    });
  }, []); // Dependencies array

  return <div ref={elementRef}>Content</div>;
};
```

### 2. ScrollTrigger Animations
Trigger animations based on scroll position.

```jsx
import { useScrollTrigger } from '../hooks/useScrollTrigger';
import gsap from 'gsap';

const MyComponent = () => {
  const elementRef = useRef(null);

  useScrollTrigger(() => {
    gsap.from(elementRef.current, {
      opacity: 0,
      y: 100,
      scrollTrigger: {
        trigger: elementRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });
  }, []);

  return <div ref={elementRef}>Content</div>;
};
```

## Reusable Animation Functions

### Available Animations

1. **fadeIn** - Simple fade in
2. **fadeInUp** - Fade in with upward movement
3. **fadeInLeft** - Fade in from left
4. **fadeInRight** - Fade in from right
5. **scaleIn** - Scale and fade in
6. **staggerFadeIn** - Staggered animations for multiple elements
7. **parallaxEffect** - Parallax scrolling effect
8. **scrollFadeIn** - Fade in on scroll
9. **counterAnimation** - Animated number counter
10. **slideInFromBottom** - Slide in from bottom on scroll

### Usage Examples

#### Basic Fade In
```jsx
import { fadeInUp } from '../utils/gsapAnimations';
import { useGSAP } from '../hooks/useGSAP';

const Component = () => {
  const ref = useRef(null);

  useGSAP(() => {
    fadeInUp(ref.current, {
      distance: 50,
      duration: 1,
      delay: 0.2
    });
  }, []);

  return <div ref={ref}>Content</div>;
};
```

#### Stagger Animation (Multiple Items)
```jsx
import { staggerFadeIn } from '../utils/gsapAnimations';
import { useGSAP } from '../hooks/useGSAP';

const Component = () => {
  const itemRefs = useRef([]);

  useGSAP(() => {
    staggerFadeIn(itemRefs.current, {
      distance: 30,
      duration: 0.8,
      stagger: 0.1
    });
  }, [items]);

  return (
    <div>
      {items.map((item, i) => (
        <div key={i} ref={el => itemRefs.current[i] = el}>
          {item}
        </div>
      ))}
    </div>
  );
};
```

#### Counter Animation
```jsx
import { counterAnimation } from '../utils/gsapAnimations';
import { useGSAP } from '../hooks/useGSAP';

const StatsComponent = () => {
  const counterRef = useRef(null);

  useGSAP(() => {
    counterAnimation(counterRef.current, {
      target: 5000,
      duration: 2,
      suffix: '+',
      scrollTrigger: {
        trigger: counterRef.current,
        start: 'top 80%'
      }
    });
  }, []);

  return <div ref={counterRef}>0</div>;
};
```

## Best Practices

### 1. Always Use Refs
```jsx
// ✅ Good
const ref = useRef(null);
useGSAP(() => {
  gsap.from(ref.current, { opacity: 0 });
}, []);

// ❌ Bad - Direct DOM queries
useGSAP(() => {
  gsap.from('.my-class', { opacity: 0 });
}, []);
```

### 2. Cleanup is Automatic
The `useGSAP` hook automatically handles cleanup when component unmounts.

### 3. Dependencies Array
Include dependencies that affect your animation:
```jsx
useGSAP(() => {
  // Animation code
}, [data, isVisible]); // Re-run when these change
```

### 4. ScrollTrigger Best Practices
```jsx
scrollTrigger: {
  trigger: element,           // Element that triggers animation
  start: 'top 80%',          // When top of element hits 80% of viewport
  end: 'bottom 20%',         // When bottom hits 20% of viewport
  toggleActions: 'play none none reverse', // onEnter, onLeave, onEnterBack, onLeaveBack
  scrub: true,               // Smooth scrubbing (optional)
  markers: false             // Show markers for debugging (set true for dev)
}
```

### 5. Performance Tips
- Use `will-change` CSS property for animated elements
- Avoid animating expensive properties (use transform and opacity)
- Use `useLayoutEffect` (built into useGSAP) for immediate animations
- Batch animations in a single timeline when possible

## Common Patterns

### Page Transition
```jsx
const PageComponent = () => {
  const pageRef = useRef(null);

  useGSAP(() => {
    gsap.from(pageRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out'
    });
  }, []);

  return <div ref={pageRef}>Page Content</div>;
};
```

### Scroll-Based Reveal
```jsx
const Section = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    scrollFadeIn(sectionRef.current, {
      distance: 60,
      duration: 1,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });
  }, []);

  return <section ref={sectionRef}>Content</section>;
};
```

### Timeline Animation
```jsx
import { useGSAPTimeline } from '../hooks/useGSAP';

const Component = () => {
  const timelineRef = useGSAPTimeline();
  const ref1 = useRef(null);
  const ref2 = useRef(null);

  useEffect(() => {
    const tl = timelineRef.current;
    
    tl.from(ref1.current, { opacity: 0, x: -50 })
      .from(ref2.current, { opacity: 0, x: 50 }, '-=0.3');
  }, []);

  return (
    <>
      <div ref={ref1}>First</div>
      <div ref={ref2}>Second</div>
    </>
  );
};
```

## Troubleshooting

### Animation Not Working?
1. Check if ref is properly attached
2. Verify element exists when animation runs
3. Check dependencies array
4. Use ScrollTrigger.refresh() after dynamic content loads

### White Screen Issues?
1. Ensure GSAP is imported correctly
2. Check for errors in browser console
3. Verify all refs are defined before use
4. Make sure cleanup is happening (useGSAP handles this)

### Performance Issues?
1. Reduce number of simultaneous animations
2. Use `will-change` CSS property
3. Optimize ScrollTrigger with `scrub` and `invalidateOnRefresh`
4. Batch similar animations together

## Examples in Your Project

### HomeAnimated.jsx
Full implementation with:
- Hero banner animations
- Staggered category cards
- Animated statistics with counters
- Scroll-triggered product reveals
- Parallax effects
- CTA section animations

### AnimatedHeader.jsx
Features:
- Initial load animation
- Scroll-based hide/show
- Logo entrance animation
- Staggered nav items

### AnimatedCard.jsx
Reusable card component with scroll-triggered fade-in.

### AnimatedSection.jsx
Generic section wrapper with configurable animations.

## Next Steps

1. Replace `Home.jsx` with `HomeAnimated.jsx` in your routes
2. Apply animations to other pages (Products, About, Gallery)
3. Create custom animation variants for your brand
4. Add page transitions between routes
5. Implement loading animations

## Resources
- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [GSAP React Guide](https://greensock.com/react/)
