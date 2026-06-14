import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const AnimatedWrapper = ({ 
  children, 
  animation = 'fadeUp', 
  delay = 0, 
  duration = 0.6,
  threshold = 0.1,
  once = true,
  className = '' 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold, once]);

  const animations = {
    // Basic animations
    fadeUp: { initial: { opacity: 0, y: 50 }, animate: { opacity: 1, y: 0 } },
    fadeDown: { initial: { opacity: 0, y: -50 }, animate: { opacity: 1, y: 0 } },
    fadeLeft: { initial: { opacity: 0, x: -50 }, animate: { opacity: 1, x: 0 } },
    fadeRight: { initial: { opacity: 0, x: 50 }, animate: { opacity: 1, x: 0 } },
    fade: { initial: { opacity: 0 }, animate: { opacity: 1 } },
    
    // Scale animations
    scale: { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 } },
    scaleUp: { initial: { opacity: 0, scale: 0.5 }, animate: { opacity: 1, scale: 1 } },
    scaleDown: { initial: { opacity: 0, scale: 1.5 }, animate: { opacity: 1, scale: 1 } },
    
    // Rotate animations
    rotate: { initial: { opacity: 0, rotate: -10, scale: 0.9 }, animate: { opacity: 1, rotate: 0, scale: 1 } },
    rotateIn: { initial: { opacity: 0, rotate: -180 }, animate: { opacity: 1, rotate: 0 } },
    
    // 3D animations
    flip: { initial: { opacity: 0, rotateX: 90 }, animate: { opacity: 1, rotateX: 0 } },
    flipY: { initial: { opacity: 0, rotateY: 90 }, animate: { opacity: 1, rotateY: 0 } },
    
    // Stagger animations
    stagger: { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } },
    
    // Special effects
    blur: { initial: { opacity: 0, filter: 'blur(10px)' }, animate: { opacity: 1, filter: 'blur(0px)' } },
    zoomBlur: { initial: { opacity: 0, scale: 1.2, filter: 'blur(8px)' }, animate: { opacity: 1, scale: 1, filter: 'blur(0px)' } },
    
    // Slide with bounce
    bounceUp: { initial: { opacity: 0, y: 100 }, animate: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.4 } } },
    bounceLeft: { initial: { opacity: 0, x: -100 }, animate: { opacity: 1, x: 0, transition: { type: 'spring', bounce: 0.4 } } },
    
    // Pop effect
    pop: { initial: { opacity: 0, scale: 0.3 }, animate: { opacity: 1, scale: 1, transition: { type: 'spring', bounce: 0.5 } } },
    
    // Slide from corners
    fromTopLeft: { initial: { opacity: 0, x: -50, y: -50 }, animate: { opacity: 1, x: 0, y: 0 } },
    fromTopRight: { initial: { opacity: 0, x: 50, y: -50 }, animate: { opacity: 1, x: 0, y: 0 } },
    fromBottomLeft: { initial: { opacity: 0, x: -50, y: 50 }, animate: { opacity: 1, x: 0, y: 0 } },
    fromBottomRight: { initial: { opacity: 0, x: 50, y: 50 }, animate: { opacity: 1, x: 0, y: 0 } },
  };

  const selected = animations[animation] || animations.fadeUp;

  return (
    <motion.div
      ref={ref}
      initial={selected.initial}
      animate={isVisible ? selected.animate : selected.initial}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Staggered children wrapper
export const StaggerWrapper = ({ children, staggerDelay = 0.1, className = '' }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, threshold: 0.1 }}
      className={className}
    >
      {React.Children.map(children, (child) => (
        <motion.div variants={itemVariants}>{child}</motion.div>
      ))}
    </motion.div>
  );
};

// Sequential animation wrapper
export const SequentialWrapper = ({ children, interval = 0.1, className = '' }) => {
  const [visibleIndex, setVisibleIndex] = useState(-1);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let index = 0;
          const timer = setInterval(() => {
            if (index < React.Children.count(children)) {
              setVisibleIndex(index);
              index++;
            } else {
              clearInterval(timer);
            }
          }, interval * 1000);
          observer.disconnect();
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [children, interval]);

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, idx) => (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={idx <= visibleIndex ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
};

// Parallax wrapper
export const ParallaxWrapper = ({ children, speed = 0.5, className = '' }) => {
  const [offset, setOffset] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const scrolled = window.scrollY;
        const newOffset = (scrolled - rect.top) * speed;
        setOffset(Math.min(Math.max(newOffset, -100), 100));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <motion.div
      ref={ref}
      style={{ y: offset }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Hover scale wrapper
export const HoverScale = ({ children, scale = 1.05, className = '' }) => {
  return (
    <motion.div
      whileHover={{ scale }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Floating animation wrapper
export const FloatingWrapper = ({ children, amplitude = 10, duration = 3, className = '' }) => {
  return (
    <motion.div
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Glow effect wrapper
export const GlowWrapper = ({ children, className = '' }) => {
  return (
    <motion.div
      animate={{
        boxShadow: [
          '0 0 0px rgba(59,130,246,0)',
          '0 0 20px rgba(59,130,246,0.5)',
          '0 0 0px rgba(59,130,246,0)',
        ],
      }}
      transition={{ duration: 2, repeat: Infinity }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Pulse animation wrapper
export const PulseWrapper = ({ children, className = '' }) => {
  return (
    <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Shake animation wrapper
export const ShakeWrapper = ({ children, trigger = false, className = '' }) => {
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (trigger) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  }, [trigger]);

  return (
    <motion.div
      animate={shake ? { x: [0, -10, 10, -5, 5, 0] } : {}}
      transition={{ duration: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedWrapper;