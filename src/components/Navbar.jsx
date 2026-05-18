import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    if (!isHomePage) return; // Allow normal link behavior if not on home
    
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-6 md:px-12 lg:px-24 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-gray-100">
      
      {/* Logo / Name */}
      <Link to="/" className="flex items-center space-x-3 md:space-x-4 group">
        <svg 
          viewBox="0 0 100 100" 
          className="w-10 h-10 md:w-12 md:h-12 shadow-xl rounded-full group-hover:scale-105 transition-transform duration-300 shrink-0" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="50" fill="#1A1A1A"/>
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2D06B" />
              <stop offset="40%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8A6D1C" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="43" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5"/>
          <circle cx="50" cy="50" r="46.5" fill="none" stroke="url(#goldGrad)" strokeWidth="0.5" opacity="0.6"/>
          
          <g>
            {/* Advocate Bands */}
            <polygon points="48,34 36,76 22,73 40,31" fill="#FFFFFF" />
            <polygon points="52,34 64,76 78,73 60,31" fill="#FFFFFF" />
            {/* Collar with negative space cutout stroke */}
            <path d="M 28 24 C 38 32 62 32 72 24 L 78 30 C 64 42 36 42 22 30 Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        </svg>
        <span 
          className="text-xl md:text-2xl font-bold text-[#1A1A1A] tracking-tight group-hover:text-[#D4AF37] transition-colors"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Paul Kanagaraj
        </span>
      </Link>

      {/* Desktop Nav Links */}
      <div className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-widest text-gray-600 uppercase">
        {isHomePage ? (
          <>
            <a href="#about" onClick={() => scrollToSection('about')} className="hover:text-[#D4AF37] transition-colors">About</a>
            <a href="#journey" onClick={() => scrollToSection('journey')} className="hover:text-[#D4AF37] transition-colors">Journey</a>
            <a href="#impact" onClick={() => scrollToSection('impact')} className="hover:text-[#D4AF37] transition-colors">Impact</a>
          </>
        ) : (
          <Link to="/" className="hover:text-[#D4AF37] transition-colors">Back to Home</Link>
        )}
        <Link to="/appointment" onClick={() => window.scrollTo(0, 0)} className="px-6 py-2 bg-[#1A1A1A] text-white border border-[#1A1A1A] rounded-full hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-all">
          Book Appointment
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden z-[101]">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-gray-800 hover:text-[#D4AF37] focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            {isMobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12"></path>
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl flex flex-col p-6 space-y-6 md:hidden z-[100]"
          >
            {isHomePage ? (
              <>
                <a href="#about" onClick={() => scrollToSection('about')} className="text-lg font-bold text-gray-800 uppercase tracking-wider">About</a>
                <a href="#journey" onClick={() => scrollToSection('journey')} className="text-lg font-bold text-gray-800 uppercase tracking-wider">Journey</a>
                <a href="#impact" onClick={() => scrollToSection('impact')} className="text-lg font-bold text-gray-800 uppercase tracking-wider">Impact</a>
              </>
            ) : (
              <Link to="/" onClick={() => { setIsMobileMenuOpen(false); window.scrollTo(0, 0); }} className="text-lg font-bold text-gray-800 uppercase tracking-wider">Back to Home</Link>
            )}
            <Link to="/appointment" onClick={() => { setIsMobileMenuOpen(false); window.scrollTo(0, 0); }} className="text-lg font-bold text-[#D4AF37] uppercase tracking-wider">Book Appointment</Link>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;
