import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    // Robust IntersectionObserver for scroll spy
    const observerOptions = {
      root: null,
      rootMargin: '-45% 0px -45% 0px', // Active when element is in the exact middle of viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['home', 'experience', 'projects', 'about', 'contact'];
    
    sections.forEach(section => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
      { name: 'Home', href: '#home' },
      { name: 'Experience', href: '#experience' },
      { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' } // Assuming 'Architecture' is the 'About' section or we need to rename it
  ];

  return (
    <>
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`
            flex items-center justify-between px-8 py-5 md:px-14 md:py-6
            backdrop-blur-xl border border-white/10 rounded-full 
            ${scrolled ? 'bg-black/80 shadow-2xl w-[95%] md:w-auto lg:min-w-[950px]' : 'bg-transparent border-transparent w-full max-w-7xl'}
            transition-all duration-500
          `}
        >
          <Link to="/" className="text-2xl md:text-3xl font-bold font-display tracking-tight text-white group mr-4 flex-shrink-0">
            Aakash<span className="text-blue-500 group-hover:text-purple-500 transition-colors">.dev</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10">
             <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-full border border-white/5 relative">
              {navLinks.map((item) => {
                 const isActive = activeSection === item.href.substring(1);
                 return (
                   <a 
                     key={item.name} 
                     href={item.href} 
                     className={`
                       nav-link relative z-10 text-lg font-medium
                       ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}
                     `}
                   >
                     {isActive && (
                       <motion.span
                         layoutId="activePill"
                         className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full z-[-1]"
                         transition={{ type: "spring", stiffness: 300, damping: 30 }}
                       />
                     )}
                     {item.name}
                   </a>
                 );
              })}
            </div>
            
            <a 
              href="#contact" 
              className={`
                nav-cta font-bold text-lg border flex-shrink-0 relative overflow-hidden group
                ${activeSection === 'contact' 
                  ? 'text-white border-transparent' 
                  : 'bg-transparent text-white border-white/20 hover:bg-white/10'}
              `}
            

            >
              {activeSection === 'contact' && (
                 <motion.span
                   layoutId="contactPill"
                   className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 -z-10"
                   transition={{ type: "spring", stiffness: 300, damping: 30 }}
                 />
              )}
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-24 z-40 px-4 md:hidden"
          >
            <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col space-y-4 shadow-2xl">
              {navLinks.map((item) => (
                <a 
                  key={item.name}
                  href={item.href} 
                  onClick={() => setIsOpen(false)} 
                  className={`text-2xl font-display p-4 rounded-xl ${activeSection === item.href.substring(1) ? 'bg-white/10 text-white border border-white/5' : 'text-gray-300'}`}
                >
                  {item.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="text-2xl font-display p-4 rounded-xl text-gray-300 hover:text-white">Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
