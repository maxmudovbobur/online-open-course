import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

// Intersection Observer Animation
export const useAnimation = (options = { threshold: 0.1, triggerOnce: true, rootMargin: '0px' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (options.triggerOnce) observer.disconnect();
        } else if (!options.triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold: options.threshold, rootMargin: options.rootMargin }
    );

    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [options.threshold, options.triggerOnce, options.rootMargin]);

  return { ref, isVisible };
};

// Hover Animation
export const useHoverAnimation = () => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);
    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return { ref, isHovered };
};

// Scroll Direction & Position
export const useScrollAnimation = () => {
  const [scrollY, setScrollY] = useState(0);
  const [direction, setDirection] = useState('down');
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? currentScrollY / maxScroll : 0;
      
      setDirection(currentScrollY > lastScrollY.current ? 'down' : 'up');
      setScrollY(currentScrollY);
      setScrollProgress(progress);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollY, direction, scrollProgress };
};

// Parallax Effect
export const useParallax = (speed = 0.5, reverse = false) => {
  const [offset, setOffset] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const scrolled = window.scrollY;
        const multiplier = reverse ? -speed : speed;
        const newOffset = (scrolled - rect.top) * multiplier;
        setOffset(Math.min(Math.max(newOffset, -200), 200));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, reverse]);

  return { ref, offset };
};

// 3D Tilt Effect (mouse move)
export const useTiltEffect = (strength = 20) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * strength;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * strength;
      setRotation({ x: -y, y: x });
    };

    const handleMouseLeave = () => setRotation({ x: 0, y: 0 });

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return { ref, rotation };
};

// Typewriter Effect
export const useTypewriter = (text, speed = 50, delay = 0) => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
          setIsComplete(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, speed, delay]);

  return { displayText, isTyping, isComplete };
};

// Counter Animation
export const useCounter = (target, duration = 2000, startOnView = true) => {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useAnimation({ triggerOnce: startOnView });

  useEffect(() => {
    if (isVisible || !startOnView) {
      let start = 0;
      const increment = target / (duration / 16);
      const interval = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(interval);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(interval);
    }
  }, [target, duration, startOnView, isVisible]);

  return { count, ref };
};

// Drag & Drop Animation
export const useDragAnimation = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleDragStart = useCallback(() => setIsDragging(true), []);
  const handleDragEnd = useCallback(() => setIsDragging(false), []);
  const handleDrag = useCallback((event, info) => {
    setPosition({ x: info.point.x, y: info.point.y });
  }, []);

  return { ref, isDragging, position, handleDragStart, handleDragEnd, handleDrag };
};

// Shake Animation
export const useShake = (threshold = 5) => {
  const [shouldShake, setShouldShake] = useState(false);
  const ref = useRef(null);

  const triggerShake = useCallback(() => {
    setShouldShake(true);
    setTimeout(() => setShouldShake(false), 500);
  }, []);

  return { ref, shouldShake, triggerShake };
};

// Pulse Animation (infinite)
export const usePulse = (interval = 2000) => {
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 500);
    }, interval);
    return () => clearInterval(timer);
  }, [interval]);

  return { isPulsing };
};

// Float Animation (continuous)
export const useFloat = (amplitude = 10, duration = 3) => {
  const y = useMotionValue(0);
  const springY = useSpring(y, { stiffness: 100, damping: 10 });
  
  useEffect(() => {
    let startTime;
    let animationFrame;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;
      const value = Math.sin(elapsed * (Math.PI * 2) / duration) * amplitude;
      y.set(value);
      animationFrame = requestAnimationFrame(animate);
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [amplitude, duration, y]);
  
  return { y: springY };
};

// Reveal on Scroll (with staggered children)
export const useStaggeredReveal = (staggerDelay = 0.1, childrenCount = 1) => {
  const { ref, isVisible } = useAnimation();
  const delays = Array.from({ length: childrenCount }, (_, i) => i * staggerDelay);

  return { ref, isVisible, delays };
};