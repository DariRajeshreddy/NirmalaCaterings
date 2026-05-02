import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// Floating particle — fewer on mobile via smaller size
const Particle = ({ style }) => (
  <motion.div
    className="absolute rounded-full bg-primary-400/30 pointer-events-none hidden sm:block"
    style={style}
    animate={{ y: [0, -120, 0], x: [0, style.drift, 0], opacity: [0, 0.8, 0], scale: [0.5, 1.2, 0.5] }}
    transition={{ duration: style.duration, repeat: Infinity, delay: style.delay, ease: 'easeInOut' }}
  />
);

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  style: {
    width: `${8 + (i % 5) * 6}px`,
    height: `${8 + (i % 5) * 6}px`,
    left: `${(i * 7.3) % 100}%`,
    bottom: `${12 + (i * 6) % 28}%`,
    duration: 4 + (i % 4) * 1.5,
    delay: (i * 0.4) % 4,
    drift: (i % 2 === 0 ? 20 : -20),
  },
}));

// Animated multi-layer wave component
const AnimatedWave = () => (
  <div className="absolute bottom-0 left-0 w-full overflow-hidden z-10 leading-none pointer-events-none">
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="relative block w-full"
      style={{ height: '70px' }}
    >
      {/* Back wave — slowest */}
      <motion.path
        d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
        fill="rgba(251,191,36,0.15)"
        animate={{
          d: [
            "M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z",
            "M0,40 C240,20 480,80 720,40 C960,20 1200,80 1440,40 L1440,120 L0,120 Z",
            "M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z",
          ]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Mid wave */}
      <motion.path
        d="M0,80 C200,40 400,100 600,70 C800,40 1000,90 1200,60 C1300,45 1380,70 1440,80 L1440,120 L0,120 Z"
        fill="rgba(251,191,36,0.25)"
        animate={{
          d: [
            "M0,80 C200,40 400,100 600,70 C800,40 1000,90 1200,60 C1300,45 1380,70 1440,80 L1440,120 L0,120 Z",
            "M0,60 C200,90 400,50 600,80 C800,100 1000,50 1200,80 C1300,90 1380,60 1440,70 L1440,120 L0,120 Z",
            "M0,80 C200,40 400,100 600,70 C800,40 1000,90 1200,60 C1300,45 1380,70 1440,80 L1440,120 L0,120 Z",
          ]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      {/* Front wave — fastest, solid fill matching next section bg */}
      <motion.path
        d="M0,100 C180,70 360,110 540,90 C720,70 900,110 1080,90 C1260,70 1380,100 1440,100 L1440,120 L0,120 Z"
        fill="#fefce8"
        animate={{
          d: [
            "M0,100 C180,70 360,110 540,90 C720,70 900,110 1080,90 C1260,70 1380,100 1440,100 L1440,120 L0,120 Z",
            "M0,90 C180,110 360,75 540,100 C720,115 900,80 1080,100 C1260,115 1380,85 1440,95 L1440,120 L0,120 Z",
            "M0,100 C180,70 360,110 540,90 C720,70 900,110 1080,90 C1260,70 1380,100 1440,100 L1440,120 L0,120 Z",
          ]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
    </svg>
  </div>
);

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const bgX = useTransform(springX, [-0.5, 0.5], ['-4%', '4%']);
  const bgY = useTransform(springY, [-0.5, 0.5], ['-4%', '4%']);
  const textX = useTransform(springX, [-0.5, 0.5], ['8px', '-8px']);
  const textY = useTransform(springY, [-0.5, 0.5], ['5px', '-5px']);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX / window.innerWidth - 0.5);
    mouseY.set(e.clientY / window.innerHeight - 0.5);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{ perspective: '1000px' }}
    >
      {/* 3D Parallax background */}
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0 z-0 scale-110">
        <motion.div initial={{ scale: 1.15 }} animate={{ scale: 1.06 }} transition={{ duration: 14, ease: 'easeOut' }} className="w-full h-full">
          <img src="/images/hero.png" alt="Grand Hyderabadi catering feast" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/85" />
      </motion.div>

      {/* Ambient orbs */}
      <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 7, repeat: Infinity }} className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl z-0 pointer-events-none" />
      <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 9, repeat: Infinity }} className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl z-0 pointer-events-none" />

      {/* Floating particles (desktop only) */}
      {PARTICLES.map((p) => <Particle key={p.id} style={p.style} />)}

      {/* Content */}
      <motion.div
        style={{ x: textX, y: textY }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full"
      >
        <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ transformStyle: 'preserve-3d' }}>

          {/* Badge — hidden on very small screens to save space */}
          <motion.div
            variants={itemVariants}
            className="hidden sm:inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs sm:text-sm font-medium px-4 py-2 rounded-full mb-4 sm:mb-6"
          >
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
            Premium Culinary Experiences in Hyderabad
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} animate={{ y: [0, -10, 0] }} transition={{ y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } }}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white mb-4 sm:mb-6 leading-tight drop-shadow-2xl">
              Authentic Flavors,
              <br />
              <span className="text-primary-400 drop-shadow-[0_0_30px_rgba(212,175,55,0.5)]">
                Beautiful Memories
              </span>
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.p variants={itemVariants} className="text-base sm:text-xl md:text-2xl text-stone-300 mb-8 drop-shadow-md max-w-2xl mx-auto px-2 font-light">
            Nirmala Caterings brings 25 years of rich Hyderabadi tradition and pure passion to your special occasions.
          </motion.p>

          {/* Floating Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            {/* Primary */}
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} className="relative w-full sm:w-auto">
              <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }} transition={{ duration: 2.8, repeat: Infinity }} className="absolute inset-0 rounded-full bg-primary-500 blur-md" />
              <motion.a
                whileHover={{ scale: 1.08, boxShadow: '0 25px 40px rgba(217,119,6,0.6)' }}
                whileTap={{ scale: 0.95 }}
                href="#menu"
                className="relative flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary-500 text-white font-bold rounded-full text-base sm:text-lg shadow-[0_0_25px_rgba(212,175,55,0.5)] hover:bg-primary-400 transition-colors"
              >
                Explore Our Menu <ArrowRight className="w-5 h-5" />
              </motion.a>
            </motion.div>

            {/* Secondary */}
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }} className="w-full sm:w-auto">
              <motion.a
                whileHover={{ scale: 1.08, backgroundColor: 'rgba(255,255,255,0.25)' }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/40 text-white font-bold rounded-full text-base sm:text-lg hover:bg-white/20 transition-colors"
              >
                📅 Book Your Event
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1">
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-6 bg-gradient-to-b from-white/50 to-transparent rounded-full"></div>
      </motion.div>

      {/* Animated wave bottom */}
      <AnimatedWave />
    </section>
  );
};

export default Hero;
