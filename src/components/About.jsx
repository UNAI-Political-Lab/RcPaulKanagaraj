import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-12 lg:px-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Side: 3D Image Card */}
        <div className="w-full lg:w-5/12 relative flex justify-center order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, rotate: -5, y: 50 }}
            whileInView={{ opacity: 1, rotate: -2, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative z-10 w-full max-w-[400px] aspect-[3/4] bg-white p-4 shadow-2xl rounded-sm"
          >
            {/* Image Placeholder */}
            <div className="w-full h-full bg-gray-200 overflow-hidden flex justify-center items-center relative">
              <span className="text-gray-400 font-serif italic text-xl">Portrait</span>
              {/* Filter overlay for a vintage/warm look */}
              <div className="absolute inset-0 bg-[#D4AF37]/10 mix-blend-multiply" />
            </div>
          </motion.div>
          
          {/* Offset outline shadow card */}
          <motion.div
            initial={{ opacity: 0, rotate: 2 }}
            whileInView={{ opacity: 1, rotate: 4 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute top-6 left-6 w-full max-w-[400px] aspect-[3/4] border-2 border-gray-300 rounded-sm z-0"
          />
        </div>

        {/* Right Side: Editorial Text */}
        <div className="w-full order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 
              className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#1A1A1A] mb-8 lg:mb-12"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Legal<br/><span className="text-[#D4AF37] italic">Champion.</span>
            </h2>
            
            <div className="prose prose-lg text-gray-700 max-w-none font-light leading-relaxed">
              <p className="first-letter:text-7xl first-letter:font-bold first-letter:text-[#D4AF37] first-letter:mr-3 first-letter:float-left first-letter:font-serif first-letter:leading-none">
                Since earning his B.L. from the Government Law College, Coimbatore in 1988, R.C. Paul Kanagaraj has built a formidable reputation at the Madras High Court. His career is defined not just by legal victories, but by his unyielding commitment to the welfare of the legal fraternity.
              </p>
              <br/>
              <p>
                A fierce defender of lawyer rights, he boldly stood against informal police directives and unconstitutional summonses, cementing his legacy as a leader who prioritizes the dignity of the profession above all else. His unparalleled 5-time tenure as the President of the Madras High Court Advocates Association reflects his peerless stature.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;
