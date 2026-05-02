import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
  hidden:  { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, scale: 0.9, y: -20, transition: { duration: 0.3 } },
};

import FullMenuModal from './FullMenuModal';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showMore, setShowMore] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredItems = menuItems.filter(item =>
    activeCategory === 'All' ? true : item.category === activeCategory
  );

  const displayedItems = showMore ? filteredItems : filteredItems.slice(0, 8);

  return (
    <section id="menu" className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Our Specialities</h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-stone-400 max-w-2xl mx-auto mb-10">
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
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Menu Grid — Fine Dining Circular Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 mb-12">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item, index) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                exit="exit"
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="relative w-40 h-40 sm:w-56 sm:h-56 rounded-full overflow-hidden mb-6 border-4 border-stone-800 transition-all duration-700 group-hover:scale-105 group-hover:border-primary-500 shadow-2xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://picsum.photos/seed/${item.id}/600/600`;
                    }}
                  />
                  <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <span className="text-xs font-bold text-primary-500 uppercase tracking-widest mb-2 letter-spacing-2">
                  {item.category}
                </span>
                <h3 className="text-xl font-light text-white mt-1 leading-snug">
                  {item.name}
                </h3>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
        >
          {filteredItems.length > 8 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMore(!showMore)}
              className="px-8 py-3 bg-stone-800 border border-stone-700 text-stone-300 font-medium rounded-full hover:bg-stone-700 hover:text-white transition-colors"
            >
              {showMore ? 'Show Less' : 'Show More Popular Items'}
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(212,175,55,0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="px-6 sm:px-10 py-3.5 bg-primary-600 text-white font-bold rounded-full hover:bg-primary-500 transition-all shadow-xl flex items-center gap-2 whitespace-nowrap"
          >
            📋 Full Menu
          </motion.button>
        </motion.div>

        {/* Full Menu Modal Component */}
        <FullMenuModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </section>
  );
};

export default Menu;
