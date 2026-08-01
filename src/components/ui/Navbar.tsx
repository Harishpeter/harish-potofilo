import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

      // Active section indicator logic
      const sections = navLinks.map(link => document.getElementById(link.id));
      let current = '';
      
      sections.forEach(section => {
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id') || '';
          }
        }
      });
      
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12"
      >
        <div
          className="group relative cursor-pointer px-3 py-2"
          onClick={() => scrollTo('home')}
          aria-label="Go to home section"
        >
          <div className="absolute left-1/2 top-1/2 h-12 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8]/20 blur-xl transition-all duration-300 group-hover:bg-[#A855F7]/45 group-hover:blur-2xl" />
          <div className="relative overflow-hidden bg-[#07111F]/90 px-7 py-3 shadow-[0_0_28px_rgba(56,189,248,0.16)] transition-all duration-300 group-hover:bg-[#11243B] group-hover:shadow-[0_0_48px_rgba(168,85,247,0.42)]">
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#38BDF8]/20 via-white/[0.18] to-[#A855F7]/22 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent animate-[brandBorderX_2.6s_linear_infinite]" />
            <span className="pointer-events-none absolute right-0 top-0 h-full w-[2px] origin-top bg-gradient-to-b from-transparent via-[#A855F7] to-transparent animate-[brandBorderY_2.6s_linear_infinite]" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-[2px] w-full origin-right bg-gradient-to-l from-transparent via-[#22C55E] to-transparent animate-[brandBorderX_2.6s_linear_infinite]" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-full w-[2px] origin-bottom bg-gradient-to-t from-transparent via-[#38BDF8] to-transparent animate-[brandBorderY_2.6s_linear_infinite]" />
            <span className="relative z-10 font-serif text-xl font-bold tracking-widest text-[#E0F2FE] drop-shadow-[0_0_10px_rgba(56,189,248,0.45)] transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.75)]">
              HARISH P
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex glass-panel px-6 py-3 items-center gap-8 rounded-full">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-300"
            >
              <span className={`relative z-10 ${activeSection === link.id ? 'text-white' : 'text-[#94A3B8] hover:text-white'}`}>
                {link.name}
              </span>
              
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute inset-0 bg-[rgba(255,255,255,0.1)] rounded-full border border-[rgba(255,255,255,0.2)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden glass-panel p-3 rounded-full text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-2xl font-display font-medium tracking-wider ${activeSection === link.id ? 'text-white text-gradient-primary' : 'text-[#94A3B8]'}`}
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
