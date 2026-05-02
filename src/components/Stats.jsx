import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const stats = [
  { value: 25,   suffix: '+', label: 'Years of Experience', icon: '🏆', color: 'from-amber-500 to-orange-600' },
  { value: 5000, suffix: '+', label: 'Events Catered',       icon: '🎉', color: 'from-rose-500 to-pink-600' },
  { value: 50,   suffix: 'k+', label: 'Happy Guests',         icon: '😊', color: 'from-emerald-500 to-teal-600' },
  { value: 100,  suffix: '%', label: 'Client Satisfaction',  icon: '⭐', color: 'from-violet-500 to-purple-600' },
];

const useCounter = (target, inView, duration = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return count;
};

const StatCard = ({ stat, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCounter(stat.value, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 30 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, type: 'spring', stiffness: 70 }}
    >
      <Tilt
        tiltMaxAngleX={14}
        tiltMaxAngleY={14}
        glareEnable={true}
        glareMaxOpacity={0.25}
        glareColor="#ffffff"
        glarePosition="all"
        glareBorderRadius="20px"
        perspective={700}
        scale={1.06}
        gyroscope={true}
      >
        <div className={`bg-gradient-to-br ${stat.color} p-1 rounded-2xl shadow-2xl`}>
          <div className="bg-stone-900/90 backdrop-blur-sm rounded-xl p-4 sm:p-8 text-white text-center h-full">
            <div className="text-3xl sm:text-5xl mb-2 sm:mb-3">{stat.icon}</div>
            {/* Number + suffix together, scaled to fit mobile */}
            <div className="flex items-baseline justify-center gap-0.5 overflow-hidden">
              <span className="text-3xl sm:text-5xl font-extrabold text-white leading-none">
                {count.toLocaleString()}
              </span>
              <span className="text-2xl sm:text-4xl font-extrabold text-primary-300 leading-none">
                {stat.suffix}
              </span>
            </div>
            <p className="text-stone-300 mt-2 text-xs sm:text-sm font-medium leading-tight">{stat.label}</p>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Stats = () => {
  return (
    <section className="py-20 bg-stone-900 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }}
      />
      {/* Glow */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute inset-0 bg-radial-gradient pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.15) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, rotateX: 25, y: 30 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-white mb-3">
            Our <span className="text-primary-400">Legacy</span> in Numbers
          </h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => <StatCard key={stat.label} stat={stat} index={i} />)}
        </div>
      </div>
    </section>
  );
};

export default Stats;
