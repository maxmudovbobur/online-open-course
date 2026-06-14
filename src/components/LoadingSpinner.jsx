import React from 'react';
import { motion } from 'framer-motion';

// Type 1: Classic Spinner
export const ClassicSpinner = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="relative">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
      </div>
    </div>
  </div>
);

// Type 2: Dots Loading
export const DotsLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="flex gap-3">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
          className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
        />
      ))}
    </div>
  </div>
);

// Type 3: Pulse Rings
export const PulseLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="relative">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.5, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5 }}
          className="absolute inset-0 w-16 h-16 border-2 border-blue-500 rounded-full"
        />
      ))}
      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" />
    </div>
  </div>
);

// Type 4: Skeleton Card
export const SkeletonCard = () => (
  <div className="glass-effect rounded-2xl p-4 animate-pulse">
    <div className="w-full h-48 bg-white/10 rounded-xl mb-4"></div>
    <div className="h-4 bg-white/10 rounded w-3/4 mb-2"></div>
    <div className="h-4 bg-white/10 rounded w-1/2 mb-4"></div>
    <div className="flex gap-2">
      <div className="h-8 bg-white/10 rounded flex-1"></div>
      <div className="h-8 bg-white/10 rounded flex-1"></div>
    </div>
  </div>
);

// Type 5: Grid Skeleton
export const SkeletonGrid = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {Array(count).fill(0).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

// Type 6: Progress Bar
export const ProgressLoader = ({ progress = 0 }) => (
  <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
    <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
      />
    </div>
    <p className="text-gray-400 text-sm">Loading... {progress}%</p>
  </div>
);

// Type 7: Bounce Ball
export const BounceLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <motion.div
      animate={{ y: [0, -50, 0] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
      className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
    />
  </div>
);

// Type 8: Spinner Text
export const TextSpinner = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="inline-block w-8 h-8 border-3 border-blue-500/20 border-t-blue-500 rounded-full"
      />
      <p className="text-gray-400 mt-4">Loading amazing products...</p>
    </div>
  </div>
);

// Type 9: Wave Loader
export const WaveLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="flex gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          animate={{ height: [20, 60, 20] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
          className="w-2 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full"
          style={{ height: 20 }}
        />
      ))}
    </div>
  </div>
);

// Type 10: Spiral Loader
export const SpiralLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <svg className="w-16 h-16" viewBox="0 0 50 50">
      <motion.circle
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke="url(#gradient)"
        strokeWidth="4"
        strokeLinecap="round"
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

// Type 11: Cube Loader
export const CubeLoader = () => (
  <div className="flex items-center justify-center min-h-[400px] perspective-1000">
    <motion.div
      animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      className="relative w-16 h-16"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg" />
    </motion.div>
  </div>
);

// Type 12: Typewriter Loader
export const TypewriterLoader = () => {
  const [text, setText] = React.useState('');
  const words = ['Loading', 'Fetching', 'Preparing', 'Almost there'];
  const [index, setIndex] = React.useState(0);
  
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
      setText('');
      let i = 0;
      const typing = setInterval(() => {
        if (i <= words[index].length) {
          setText(words[index].substring(0, i));
          i++;
        } else {
          clearInterval(typing);
        }
      }, 100);
      return () => clearInterval(typing);
    }, 2000);
    return () => clearInterval(interval);
  }, [index, words]);
  
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
        <p className="text-gray-400 text-lg">{text}...</p>
      </div>
    </div>
  );
};

// Main component with variant prop
export const LoadingSpinner = ({ variant = 'classic', progress = 0, count = 8 }) => {
  const variants = {
    classic: <ClassicSpinner />,
    dots: <DotsLoader />,
    pulse: <PulseLoader />,
    skeleton: <SkeletonGrid count={count} />,
    progress: <ProgressLoader progress={progress} />,
    bounce: <BounceLoader />,
    text: <TextSpinner />,
    wave: <WaveLoader />,
    spiral: <SpiralLoader />,
    cube: <CubeLoader />,
    typewriter: <TypewriterLoader />,
  };
  
  return variants[variant] || variants.classic;
};

// Page transition loader
export const PageTransitionLoader = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center"
  >
    <div className="text-center">
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
      >
        <svg className="w-10 h-10 text-white animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </motion.div>
      <h3 className="text-white text-xl font-semibold mb-2">Loading</h3>
      <p className="text-gray-400">Please wait while we prepare your experience</p>
    </div>
  </motion.div>
);

// Lazy load image placeholder
export const ImagePlaceholder = ({ className = "w-full h-48" }) => (
  <div className={`${className} bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl animate-pulse flex items-center justify-center`}>
    <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  </div>
);

export default LoadingSpinner;