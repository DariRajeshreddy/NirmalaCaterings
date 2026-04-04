import React from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-stone-900 border-t border-stone-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <UtensilsCrossed className="text-primary-500 w-8 h-8" />
              <span className="font-bold text-2xl text-white tracking-tight">
                Sri Nirmala <span className="text-primary-500">Caterings</span>
              </span>
            </div>
            <p className="text-stone-400 mb-6 leading-relaxed">
              Serving happiness and creating unforgettable culinary experiences across Hyderabad.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:bg-primary-600 hover:text-white transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:bg-primary-600 hover:text-white transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:bg-primary-600 hover:text-white transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-stone-400 hover:text-primary-400 transition-colors">Home</a></li>
              <li><a href="#events" className="text-stone-400 hover:text-primary-400 transition-colors">Events</a></li>
              <li><a href="#menu" className="text-stone-400 hover:text-primary-400 transition-colors">Specialities</a></li>
              <li><a href="#about" className="text-stone-400 hover:text-primary-400 transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-3">
              <li><span className="text-stone-400">Wedding Catering</span></li>
              <li><span className="text-stone-400">Corporate Events</span></li>
              <li><span className="text-stone-400">Private Parties</span></li>
              <li><span className="text-stone-400">Large Gatherings</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="text-stone-400 mb-4">Subscribe to our newsletter for the latest updates and offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-stone-800 border focus:bg-stone-700 focus:outline-none focus:border-primary-500 border-stone-700 text-white px-4 py-2 rounded-l-md w-full transition-colors"
              />
              <button className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-r-md transition-colors font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-sm">
            &copy; {new Date().getFullYear()} Sri Nirmala Caterings. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-stone-500">
            <a href="#" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
