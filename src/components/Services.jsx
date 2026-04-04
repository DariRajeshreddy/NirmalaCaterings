import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, HeartHandshake, Briefcase, Users, ArrowRight } from 'lucide-react';

const events = [
  {
    title: 'Weddings & Receptions',
    description: 'Make your big day truly magical with premium wedding catering services. From intimate mehendi ceremonies to grand receptions, we handle it all.',
    details: ['Vindu Bhojanam setup', 'Banana leaf serving', 'Live cooking stations', 'Customized menus'],
    icon: HeartHandshake,
    image: '/images/service_wedding.png',
    accent: '#e11d48',
  },
  {
    title: 'Corporate Events',
    description: 'Impress clients and colleagues with professional corporate catering. Diverse menus tailored to business gatherings and conferences.',
    details: ['Buffet & plated service', 'Continental options', 'Dietary accommodations', 'Setup & cleanup'],
    icon: Briefcase,
    image: '/images/service_corporate.png',
    accent: '#0284c7',
  },
  {
    title: 'Private Parties',
    description: 'From birthdays to anniversaries, bring delicious food and seamless service to your private celebrations in Hyderabad.',
    details: ['Custom themes', 'Hyderabadi snacks', 'Dessert stations', 'Bar setup'],
    icon: PartyPopper,
    image: '/images/service_party.png',
    accent: '#7c3aed',
  },
  {
    title: 'Large Gatherings',
    description: 'Capable of handling events of 500–5000+ guests with our experienced team and expansive culinary capacity across Telangana.',
    details: ['Pankti-style serving', 'Community feasts', 'Hygienic mass cooking', 'On-time delivery'],
    icon: Users,
    image: '/images/service_large.png',
    accent: '#059669',
  },
];

// 3D Flip Card
const FlipCard = ({ event, index }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateY: -20 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: index * 0.15, type: 'spring', stiffness: 65, damping: 14 }}
      className="h-[400px]"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        style={{ transformStyle: 'preserve-3d', position: 'relative', width: '100%', height: '100%' }}
        onClick={() => setFlipped(!flipped)}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        className="cursor-pointer"
      >
        {/* FRONT face */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl border border-white/10 group"
        >
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent" />

          {/* Icon badge */}
          <div
            className="absolute top-4 left-4 p-3 rounded-full backdrop-blur-md"
            style={{ background: `${event.accent}33`, border: `1px solid ${event.accent}66` }}
          >
            <event.icon className="w-6 h-6 text-white" />
          </div>

          {/* Hover indicator */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full"
          >
            Tap to explore
          </motion.div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-xl font-bold text-white mb-1">{event.title}</h3>
            <p className="text-white/70 text-sm line-clamp-2">{event.description}</p>
          </div>
        </div>

        {/* BACK face */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl"
        >
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(135deg, ${event.accent}dd, ${event.accent}88)` }}
          />
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" />

          <div className="relative z-10 p-5 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <event.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{event.title}</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-6">{event.description}</p>
              <ul className="space-y-2">
                {event.details.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-white/90 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70 shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#contact"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2 w-full mt-4 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold rounded-xl transition-colors border border-white/20"
            >
              Book Now <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="events" className="py-24 bg-primary-50" style={{ perspective: '1400px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, rotateX: 20, y: 30 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-stone-900 mb-4">Events We Cater</h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Whatever the occasion, Sri Nirmala Caterings delivers exceptional food and service.{' '}
            <span className="text-primary-600 font-semibold">Hover or tap a card to explore.</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {events.map((event, index) => (
            <FlipCard key={event.title} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
