import React, { useState, useEffect } from 'react';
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

const ServiceCard = ({ event, index, activeIndex, setActiveIndex }) => {
  const isExpanded = activeIndex === index;
  const isAnyExpanded = activeIndex !== null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setActiveIndex(index)}
      onMouseLeave={() => setActiveIndex(null)}
      className={`relative h-[450px] md:h-[550px] overflow-hidden rounded-[2.5rem] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer group shadow-2xl ${
        isExpanded 
          ? 'flex-[4] md:flex-[5]' 
          : isAnyExpanded 
            ? 'flex-[1] md:flex-[0.8]' 
            : 'flex-1'
      }`}
    >
      {/* Background Image with Parallax-like movement */}
      <motion.img
        src={event.image}
        alt={event.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
      />
      
      {/* Dynamic Overlays */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${
        isExpanded ? 'bg-stone-900/40' : 'bg-stone-900/60'
      }`} />
      
      {/* Accent Color Glow */}
      <div 
        className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700"
        style={{ 
          background: `radial-gradient(circle at center, ${event.accent}, transparent 70%)` 
        }}
      />

      {/* Content Container */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        {/* Title & Icon Row */}
        <div className="flex items-center gap-4 mb-4">
          <div 
            className="p-3 rounded-2xl backdrop-blur-md shadow-lg shrink-0 transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundColor: `${event.accent}44`, border: `1px solid ${event.accent}66` }}
          >
            <event.icon className="w-6 h-6 text-white" />
          </div>
          
          <motion.h3 
            className={`font-black text-white whitespace-nowrap transition-all duration-500 ${
              isExpanded ? 'text-2xl md:text-3xl' : 'text-lg opacity-80'
            }`}
          >
            {event.title}
          </motion.h3>
        </div>

        {/* Expandable Details (Glassmorphism) */}
        <div className={`transition-all duration-700 ease-in-out overflow-hidden ${
          isExpanded ? 'max-h-[300px] opacity-100 mt-2' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
            <p className="text-white/90 text-sm md:text-base leading-relaxed mb-6 font-medium">
              {event.description}
            </p>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              {event.details.map((detail) => (
                <div key={detail} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                  <span className="text-white/80 text-xs md:text-sm font-semibold">{detail}</span>
                </div>
              ))}
            </div>

            <a 
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-stone-900 px-6 py-3 rounded-full font-bold text-sm hover:bg-primary-500 hover:text-white transition-all duration-300 shadow-xl active:scale-95"
            >
              Book Event <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Collapsed Vertical Text Label */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 pointer-events-none ${
          !isExpanded && isAnyExpanded ? 'opacity-100' : 'opacity-0'
        }`}>
           <span className="text-white/40 font-black text-4xl uppercase tracking-[0.5em] whitespace-nowrap -rotate-90 block">
             {event.title.split(' ')[0]}
           </span>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const scrollRef = React.useRef(null);

  // Auto-scroll logic for mobile
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current && window.innerWidth < 768) {
        const container = scrollRef.current;
        const cardWidth = container.offsetWidth * 0.85 + 24; // Card width + gap
        const maxScroll = container.scrollWidth - container.offsetWidth;
        
        if (container.scrollLeft >= maxScroll - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
      }
    }, 4000); // Scroll every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="events" className="py-32 bg-stone-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-primary-500 font-black tracking-widest uppercase text-sm mb-4 block">Our Specialities</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Events We Elevate</h2>
          <div className="w-24 h-1.5 bg-primary-600 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-stone-400 max-w-3xl mx-auto leading-relaxed">
            Experience the pinnacle of Hyderabadi hospitality. From grand milestones to intimate gatherings, we craft culinary masterpieces.
          </p>
        </motion.div>

        {/* Mobile View (Premium Snap Carousel) */}
        <div className="md:hidden">
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pb-12 -mx-4 px-4 gap-6 scroll-smooth"
          >
            {events.map((event, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "0px -20% 0px -20%" }}
                className="snap-center shrink-0 w-[85vw] relative h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10"
              >
                <img src={event.image} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-transparent" />
                
                {/* Accent Glow */}
                <div 
                  className="absolute inset-0 opacity-40"
                  style={{ background: `radial-gradient(circle at bottom, ${event.accent}, transparent 80%)` }}
                />

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                      <event.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-white">{event.title}</h3>
                  </div>
                  
                  <p className="text-white/80 text-sm mb-6 leading-relaxed line-clamp-3 font-medium">
                    {event.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {event.details.slice(0, 3).map((d) => (
                      <span key={d} className="bg-white/10 backdrop-blur-sm text-white/90 text-[10px] px-3 py-1 rounded-full border border-white/10 font-bold uppercase tracking-wider">
                        {d}
                      </span>
                    ))}
                  </div>

                  <a 
                    href="#contact" 
                    className="flex items-center justify-center gap-3 w-full bg-white text-stone-900 py-4 rounded-2xl font-black text-sm shadow-xl active:scale-95 transition-transform"
                  >
                    BOOK THIS EVENT <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Scroll Indicator Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {events.map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-stone-800" />
            ))}
          </div>
        </div>

        {/* Desktop View (Expanding Accordion) */}
        <div className="hidden md:flex gap-4 h-[550px]">
          {events.map((event, index) => (
            <ServiceCard 
              key={event.title} 
              event={event} 
              index={index} 
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
