import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Detect true pointer device (not touch-only mobile)
const isTouchOnly = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: none) and (pointer: coarse)').matches;

const CustomCursor = () => {
  // Don't render at all on touch-only devices
  if (isTouchOnly()) return null;

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // The outer ring lags behind with spring physics
  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleEnter = () => setHovered(true);
    const handleLeave = () => setHovered(false);
    const handleClick  = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 250);
    };
    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', handleClick);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    // Attach to all interactive elements
    const interactives = document.querySelectorAll(
      'a, button, [role="button"], input, select, textarea, label, .cursor-pointer'
    );
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter);
      el.addEventListener('mouseleave', handleLeave);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', handleClick);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Inner dot — precise, instant */}
      <motion.div
        style={{
          translateX: cursorX,
          translateY: cursorY,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          scale: clicked ? 0.3 : hovered ? 0 : 1,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-3 h-3 rounded-full bg-primary-400 shadow-[0_0_10px_3px_rgba(251,191,36,0.7)]"
      />

      {/* Outer ring — spring-lag, morphs on hover */}
      <motion.div
        style={{
          translateX: ringX,
          translateY: ringY,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          scale: clicked ? 1.8 : hovered ? 2.4 : 1,
          opacity: hidden ? 0 : hovered ? 0.6 : 0.35,
          borderColor: hovered ? 'rgba(217,119,6,0.9)' : 'rgba(251,191,36,0.6)',
          backgroundColor: hovered ? 'rgba(217,119,6,0.08)' : 'transparent',
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 z-[9998] pointer-events-none w-9 h-9 rounded-full border-2"
        style2={{
          translateX: ringX,
          translateY: ringY,
        }}
      />

      {/* Glow trail — larger, very subtle */}
      <motion.div
        style={{
          translateX: ringX,
          translateY: ringY,
          x: '-50%',
          y: '-50%',
        }}
        animate={{ opacity: hidden ? 0 : hovered ? 0.5 : 0.15, scale: hovered ? 3 : 1.5 }}
        transition={{ duration: 0.35 }}
        className="fixed top-0 left-0 z-[9997] pointer-events-none w-9 h-9 rounded-full bg-primary-400/20 blur-md"
      />
    </>
  );
};

export default CustomCursor;
