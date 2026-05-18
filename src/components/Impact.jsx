import React, { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

const Impact = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  // Custom cursor position for the floating image
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(0, springConfig);
  const smoothY = useSpring(0, springConfig);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      smoothX.set(e.clientX);
      smoothY.set(e.clientY);
    };
    
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, [smoothX, smoothY]);

  const works = [
    {
      title: "Political Alliances",
      category: "LEGAL SHIELD",
      desc: "Representing top political leadership and allies in the High Court, acting as a crucial legal shield during intense political scrutiny.",
      imgPlaceholder: "Political Court Case"
    },
    {
      title: "Cultural Defender",
      category: "CONSTITUTIONAL",
      desc: "Spearheaded prominent legal battles defending cultural and religious sentiments, ensuring that traditional practices receive constitutional protection.",
      imgPlaceholder: "Cultural Defense"
    },
    {
      title: "Legal Integrity",
      category: "DUE PROCESS",
      desc: "Demonstrated unwavering legal integrity and cooperation during high-profile state inquiries, advocating for transparency.",
      imgPlaceholder: "State Inquiries"
    }
  ];

  return (
    <section id="impact" className="py-32 px-6 md:px-12 lg:px-24 bg-white relative">
      <div className="max-w-6xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 
            className="text-5xl md:text-7xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            High-Profile <span className="text-[#D4AF37] italic">Impact.</span>
          </h2>
        </motion.div>

        <div className="relative border-t border-gray-200">
          {works.map((work, index) => (
            <div 
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative flex items-center justify-between py-10 md:py-16 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors duration-300 px-4 md:px-8 -mx-4 md:-mx-8"
            >
              <div className="flex items-center space-x-8 md:space-x-16 w-full md:w-1/2">
                <span className="text-gray-300 font-mono text-xl group-hover:text-[#D4AF37] transition-colors">
                  0{index + 1}
                </span>
                <h3 
                  className="text-3xl md:text-5xl font-bold text-[#1A1A1A]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {work.title}
                </h3>
              </div>
              
              <div className="hidden md:block w-1/4 text-gray-500 font-light">
                <p className="line-clamp-2">{work.desc}</p>
              </div>

              <div className="hidden md:flex w-1/4 justify-end">
                <span className="text-xs font-semibold tracking-widest text-[#1A1A1A] uppercase border border-gray-200 rounded-full px-4 py-2 bg-white">
                  {work.category}
                </span>
              </div>
            </div>
          ))}

          {/* Floating Image Preview */}
          <motion.div
            className="pointer-events-none fixed top-0 left-0 z-50 w-80 aspect-video bg-white shadow-2xl rounded-xl border border-gray-100 overflow-hidden flex items-center justify-center"
            style={{
              x: smoothX,
              y: smoothY,
              translateX: "-50%",
              translateY: "-50%",
              opacity: hoveredIndex !== null ? 1 : 0,
              scale: hoveredIndex !== null ? 1 : 0.8,
            }}
            transition={{ opacity: { duration: 0.2 }, scale: { duration: 0.2 } }}
          >
            {hoveredIndex !== null && (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                <span className="text-gray-400 font-serif italic">{works[hoveredIndex].imgPlaceholder}</span>
                <div className="absolute inset-0 bg-[#D4AF37]/5" />
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Impact;
