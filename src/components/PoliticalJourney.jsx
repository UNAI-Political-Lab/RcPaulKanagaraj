import React from 'react';
import { motion } from 'framer-motion';

const PoliticalJourney = () => {
  return (
    <section id="journey" className="py-32 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 flex items-end justify-between border-b border-gray-200 pb-6"
        >
          <h2 
            className="text-5xl md:text-7xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Political<br/><span className="text-[#D4AF37] italic">Journey.</span>
          </h2>
          <div className="hidden md:flex flex-col items-end text-sm text-gray-400 font-medium tracking-widest uppercase">
            <span>Scroll</span>
            <span>↓</span>
          </div>
        </motion.div>

        {/* Timeline Item 1 */}
        <div className="relative flex flex-col md:flex-row mb-16 group border-b border-gray-200 pb-16">
          
          {/* Left: Era Title */}
          <div className="w-full md:w-1/3 pr-8 mb-6 md:mb-0">
            <h3 
              className="text-3xl font-bold text-[#1A1A1A] mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Current Era
            </h3>
            <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-bold tracking-wider rounded-sm border border-[#D4AF37]/20">
              ACTIVE
            </span>
          </div>

          {/* Right: Details */}
          <div className="w-full md:w-2/3 md:pl-12 md:border-l border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xl font-semibold text-gray-800">State Vice-President, Tamil Nadu BJP</h4>
              <span className="text-sm font-medium text-gray-500">2021 — Present</span>
            </div>
            
            <ul className="space-y-4 text-gray-600 font-light leading-relaxed">
              <li className="flex items-start">
                <span className="text-[#D4AF37] mr-3 mt-1 text-xs">◆</span>
                <span>Appointed as the State Vice-President of the Tamil Nadu BJP in 2021.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#D4AF37] mr-3 mt-1 text-xs">◆</span>
                <span>Served as the State President of the BJP Legal Wing until 2019, mobilizing the legal fraternity in support of democratic integrity.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#D4AF37] mr-3 mt-1 text-xs">◆</span>
                <span>Contested as the BJP candidate for the Chennai North constituency in the 2024 Lok Sabha elections, campaigning fiercely on an anti-drug and youth welfare platform.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Timeline Item 2 */}
        <div className="relative flex flex-col md:flex-row group border-b border-gray-200 pb-16">
          
          {/* Left: Era Title */}
          <div className="w-full md:w-1/3 pr-8 mb-6 md:mb-0">
            <h3 
              className="text-3xl font-bold text-gray-400 mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              2014
            </h3>
          </div>

          {/* Right: Details */}
          <div className="w-full md:w-2/3 md:pl-12 md:border-l border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xl font-semibold text-gray-800">Founder, Tamil Maanila Katchi</h4>
              <span className="text-sm font-medium text-gray-500">2014</span>
            </div>
            
            <ul className="space-y-4 text-gray-600 font-light leading-relaxed">
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1 text-xs">◆</span>
                <span>Entered active politics by founding the Tamil Maanila Katchi (TMK).</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1 text-xs">◆</span>
                <span>Core platform focused heavily on youth opportunities and comprehensive educational reforms.</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1 text-xs">◆</span>
                <span>Advocated for grass-roots empowerment across Tamil Nadu.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PoliticalJourney;
