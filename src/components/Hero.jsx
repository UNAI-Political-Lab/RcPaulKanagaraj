import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero.svg';
import heroPortBg from '../assets/hero-port.svg';

const Hero = () => {
  return (
    <section className="relative w-full h-[100dvh] flex flex-col justify-start md:justify-center items-center overflow-hidden bg-[#FDFBF7] pt-28 md:pt-20">

      {/* Background Image - Absolute on desktop, normal flow block on mobile */}
      <div className="w-full flex-1 min-h-0 relative md:absolute md:inset-0 z-0 order-last md:order-none flex justify-center items-end overflow-hidden">
        {/* Mobile Portrait Image */}
        <img
          src={heroPortBg}
          alt="Hero Background Mobile"
          className="block md:hidden w-full h-full object-cover object-top"
        />
        {/* Desktop Landscape Image */}
        <img
          src={heroBg}
          alt="Hero Background Desktop"
          className="hidden md:block w-full h-full object-cover lg:object-left-top"
        />
      </div>

      {/* Background Glowing Sphere (Desktop only) */}
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/15 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Content wrapper - Renders ABOVE the image on mobile, ON TOP on desktop */}
      <div className="relative z-10 w-full px-4 md:px-12 lg:px-24 flex justify-center md:justify-end items-start md:items-center flex-none md:h-full md:flex-grow-0 mb-4 md:mb-0">
        
        {/* Text Container */}
        <div className="max-w-2xl w-full flex flex-col items-center text-center md:items-end md:text-right">
          
          <div className="flex flex-col items-center text-center w-full md:w-auto">
            {/* Huge Serif Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
              className="text-5xl md:text-8xl lg:text-[100px] font-bold text-[#1A1A1A] mb-2 md:mb-4 leading-none text-center"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              R.C. Paul Kanagaraj.
            </motion.h1>
            
            {/* Accent Sub-headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="text-xl md:text-4xl text-[#D4AF37] mb-6 text-center"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              President of <span className="font-sans tracking-wide font-medium">MHAA</span>
            </motion.h2>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="text-base md:text-xl font-light text-gray-700 mb-8 max-w-xl leading-relaxed"
          >
            Bridging the gap between relentless legal advocacy at the Madras High Court and grass-roots political empowerment in Tamil Nadu.
          </motion.p>

        </div>
      </div>
    </section>
  );
};

export default Hero;
