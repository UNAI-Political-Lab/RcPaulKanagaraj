import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#0A0A0A] text-white pt-32 pb-16 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Massive Name */}
        <h2 
          className="text-6xl md:text-[8vw] lg:text-[10vw] leading-[0.9] font-bold text-center mb-16 md:mb-24 break-words"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          R.C. Paul <br className="md:hidden" /><span className="text-[#D4AF37] italic">Kanagaraj.</span>
        </h2>

        {/* Navigation & Socials */}
        <div className="w-full border-t border-white/20 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex space-x-8 text-sm font-semibold tracking-[0.2em] uppercase text-gray-400">
            <a href="#" className="hover:text-white transition-colors duration-300">Twitter</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Facebook</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Instagram</a>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 text-gray-500 font-light">
            <a href="mailto:contact@rcpaulkanagaraj.in" className="hover:text-white transition-colors duration-300">
              contact@rcpaulkanagaraj.in
            </a>
            <p className="text-sm">
              &copy; {new Date().getFullYear()} R.C. Paul Kanagaraj. All rights reserved.
            </p>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
