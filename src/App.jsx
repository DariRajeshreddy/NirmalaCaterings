import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Menu from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="min-h-screen bg-primary-50 text-stone-900 font-sans">
      <CustomCursor />
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <Menu />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
