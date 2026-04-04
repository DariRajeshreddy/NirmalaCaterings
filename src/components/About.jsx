import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const About = () => {
  return (
    <section id="about" className="py-24 bg-primary-900 text-white overflow-hidden relative" style={{ perspective: '1200px' }}>
      {/* Animated glowing orbs for depth */}
      <motion.div
        animate={{ x: [-30, 30, -30], y: [-20, 20, -20], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-40 translate-x-1/3 -translate-y-1/3"
      />
      <motion.div
        animate={{ x: [30, -30, 30], y: [20, -20, 20], scale: [1.2, 1, 1.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-40 -translate-x-1/3 translate-y-1/3"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* 3D Tilt Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: -20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
            className="w-full md:w-1/2"
          >
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              glareEnable={true}
              glareMaxOpacity={0.15}
              glareColor="#fbbf24"
              glarePosition="all"
              glareBorderRadius="20px"
              perspective={1000}
              scale={1.03}
              transitionSpeed={800}
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-2 border-primary-500/30">
                {/* Real photo of Krishna Reddy */}
                <motion.img
                  src="/images/founder.png"
                  alt="Founder Krishna Reddy"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full h-[580px] object-cover object-top"
                />

                {/* Dark gradient at bottom for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent" />

                {/* Chef & Founder name plate — overlaid on real photo */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  {/* Chef badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center gap-2 mb-3"
                  >
                    <span className="bg-primary-500 text-stone-900 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      👨‍🍳 Head Chef & Founder
                    </span>
                  </motion.div>

                  {/* Name */}
                  <motion.h3
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-3xl font-extrabold text-white"
                  >
                    Krishna Reddy
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="text-primary-300 text-sm font-medium mt-1"
                  >
                    Sri Nirmala Caterings · Mallapur, Hyderabad
                  </motion.p>
                </div>

                {/* Floating 25+ years badge */}
                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [-1, 1, -1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-4 right-4 bg-primary-500 text-stone-900 px-4 py-3 rounded-xl shadow-2xl text-center"
                >
                  <p className="font-extrabold text-xl leading-none">25+</p>
                  <p className="text-xs font-bold uppercase tracking-wide">Years</p>
                </motion.div>
              </div>
            </Tilt>
          </motion.div>

          {/* Text content with staggered 3D entrance */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: 20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
            className="w-full md:w-1/2"
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-bold mb-4"
            >
              About Sri Nirmala Caterings
            </motion.h2>
            <div className="w-20 h-1 bg-primary-400 rounded-full mb-6"></div>
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-semibold text-primary-300 mb-4"
            >
              Founded by Krishna Reddy
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-lg text-primary-50 mb-6 leading-relaxed"
            >
              With over 25 years of experience, Krishna Reddy founded Sri Nirmala Caterings with a vision to bring authentic, mouth-watering delicacies to every celebration in Hyderabad. We believe that food is the true heart of every occasion.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-primary-50 mb-8 leading-relaxed"
            >
              From grand weddings to intimate family gatherings, our expert chefs craft every dish using the finest ingredients, boundless passion, and a touch of traditional magic. Our decades of experience ensure a perfect, memorable culinary experience every time.
            </motion.p>

            {/* Animated stat counters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-4 mb-8"
            >
              {[
                { value: '25+', label: 'Years' },
                { value: '5000+', label: 'Events' },
                { value: '100%', label: 'Satisfaction' },
              ].map((stat) => (
                <Tilt key={stat.label} tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.05} perspective={600}>
                  <div className="bg-primary-800/50 backdrop-blur-sm border border-primary-600/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-extrabold text-primary-300">{stat.value}</p>
                    <p className="text-xs text-primary-100/70 mt-1">{stat.label}</p>
                  </div>
                </Tilt>
              ))}
            </motion.div>

            <motion.a
              whileHover={{ scale: 1.07, rotateX: -5, rotateY: 5, boxShadow: "0 20px 30px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
              className="bg-primary-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-primary-400 transition-colors"
            >
              Get a Quote Today
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
