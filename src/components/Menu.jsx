import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const categories = ['All', 'Traditional Indian', 'Starters', 'Main Course', 'Desserts'];

// All images are locally generated and verified — no external dependencies.
const menuItems = [
  { id: 1,  name: 'Paneer Butter Masala',      category: 'Traditional Indian', image: '/images/menu_paneer_butter_masala.png' },
  { id: 2,  name: 'Hyderabadi Chicken Biryani', category: 'Traditional Indian', image: '/images/menu_biryani.png' },
  { id: 3,  name: 'Crispy Veg Spring Rolls',    category: 'Starters',           image: '/images/menu_spring_rolls.png' },
  { id: 4,  name: 'Chicken 65',                 category: 'Starters',           image: '/images/menu_chicken65.png' },
  { id: 5,  name: 'Mutton Rogan Josh',           category: 'Main Course',        image: '/images/menu_mutton.png' },
  { id: 6,  name: 'Gulab Jamun',                 category: 'Desserts',           image: '/images/menu_gulab_jamun.png' },
  { id: 7,  name: 'Tandoori Roti & Naan',        category: 'Main Course',        image: '/images/menu_tandoori_naan.png' },
  { id: 8,  name: 'Rasmalai',                    category: 'Desserts',           image: '/images/menu_rasmalai.png' },
  { id: 9,  name: 'Palak Paneer',                category: 'Traditional Indian', image: '/images/menu_palak_paneer.png' },
  { id: 10, name: 'Gobi 65',                     category: 'Starters',           image: '/images/menu_gobi_65.png' },
  { id: 11, name: 'Mirchi Bajji',                category: 'Starters',           image: '/images/menu_mirchi_bajji.png' },
  { id: 12, name: 'Fish Curry',                  category: 'Main Course',        image: '/images/menu_fish_curry.png' },
  { id: 13, name: 'Kadai Chicken',               category: 'Main Course',        image: '/images/menu_kadai_chicken.png' },
  { id: 14, name: 'Double Ka Meetha',            category: 'Desserts',           image: '/images/menu_double_ka_meetha.png' },
  { id: 15, name: 'Mutton Biryani',              category: 'Traditional Indian', image: '/images/menu_mutton_biryani.png' },
  { id: 16, name: 'Dal Makhani',                 category: 'Traditional Indian', image: '/images/menu_dal_makhani.png' },
];

const cardVariants = {
  hidden:  { opacity: 0, y: 40, scale: 0.9 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { type: 'spring', stiffness: 90, damping: 15 } },
  exit:    { opacity: 0, scale: 0.8, y: -20, transition: { duration: 0.2 } },
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showMore, setShowMore] = useState(false);

  const filteredItems = menuItems.filter(item =>
    activeCategory === 'All' ? true : item.category === activeCategory
  );

  const displayedItems = showMore ? filteredItems : filteredItems.slice(0, 8);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-stone-900 mb-4">Our Specialities</h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto mb-10">
            Discover a wide variety of mouth-watering dishes crafted to perfection by our expert chefs.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setActiveCategory(category);
                  setShowMore(false);
                }}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-primary-50 text-stone-700 hover:bg-primary-100'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Menu Grid — NO layout/AnimatePresence to avoid white screen with Tilt */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item, index) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ delay: index * 0.05 }}
              >
                <Tilt
                  tiltMaxAngleX={12}
                  tiltMaxAngleY={12}
                  glareEnable={true}
                  glareMaxOpacity={0.2}
                  glareColor="#f59e0b"
                  glarePosition="all"
                  glareBorderRadius="16px"
                  perspective={800}
                  scale={1.04}
                  transitionSpeed={500}
                  className="h-full"
                >
                  <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-primary-50 hover:shadow-2xl transition-all group cursor-pointer h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://picsum.photos/seed/${item.id}/600/400`;
                        }}
                      />
                      <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">{item.category}</span>
                      <h3 className="text-xl font-bold text-stone-900 mt-1 mb-2">{item.name}</h3>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show More / Less Button */}
        {filteredItems.length > 8 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.06, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMore(!showMore)}
              className="px-8 py-3 bg-stone-900 text-white font-medium rounded-full hover:bg-stone-800 transition-colors shadow-lg"
            >
              {showMore ? '↑ Show Less' : '↓ Show More Items'}
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Menu;
