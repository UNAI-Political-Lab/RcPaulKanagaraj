import React from 'react';
import { motion } from 'framer-motion';

const Appointment = () => {
  return (
    <section className="min-h-screen bg-[#FDFBF7] pt-32 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        
        {/* Left Side: Copy & Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-5/12 pt-8"
        >
          <h1 
            className="text-5xl md:text-7xl font-bold text-[#1A1A1A] mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Schedule a<br/><span className="text-[#D4AF37] italic">Consultation.</span>
          </h1>
          <p className="text-lg text-gray-600 font-light mb-12 leading-relaxed">
            Please fill out the form to request a legal consultation or political meeting. Due to a high volume of requests, scheduling is strictly managed. Our office will contact you to confirm the final date and time.
          </p>

          <div className="space-y-6">
            <div className="border-l-2 border-[#D4AF37] pl-6">
              <h4 className="font-bold text-[#1A1A1A] text-sm tracking-widest uppercase mb-1">Chambers</h4>
              <p className="text-gray-500 font-light">Madras High Court Campus,<br/>Chennai, Tamil Nadu 600104</p>
            </div>
            <div className="border-l-2 border-[#D4AF37] pl-6">
              <h4 className="font-bold text-[#1A1A1A] text-sm tracking-widest uppercase mb-1">Direct Contact</h4>
              <p className="text-gray-500 font-light">contact@rcpaulkanagaraj.in<br/>+91 98765 43210</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-7/12 bg-white shadow-2xl p-8 md:p-12 rounded-xl border border-gray-100"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <input 
                  type="text" 
                  id="name"
                  className="w-full peer bg-transparent border-b border-gray-300 py-3 text-gray-800 focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-transparent" 
                  placeholder="Full Name"
                  required
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-[#D4AF37]"
                >
                  Full Name
                </label>
              </div>
              
              <div className="relative">
                <input 
                  type="email" 
                  id="email"
                  className="w-full peer bg-transparent border-b border-gray-300 py-3 text-gray-800 focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-transparent" 
                  placeholder="Email Address"
                  required
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-[#D4AF37]"
                >
                  Email Address
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <input 
                  type="tel" 
                  id="phone"
                  className="w-full peer bg-transparent border-b border-gray-300 py-3 text-gray-800 focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-transparent" 
                  placeholder="Phone Number"
                  required
                />
                <label 
                  htmlFor="phone" 
                  className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-[#D4AF37]"
                >
                  Phone Number
                </label>
              </div>
              
              <div className="relative">
                <select 
                  id="purpose"
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-gray-800 focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none cursor-pointer" 
                  required
                >
                  <option value="" disabled selected hidden>Purpose of Meeting</option>
                  <option value="legal">Legal Consultation</option>
                  <option value="political">Political Matter</option>
                  <option value="media">Media & Press</option>
                  <option value="other">Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            <div className="relative">
              <textarea 
                id="message"
                rows="4"
                className="w-full peer bg-transparent border-b border-gray-300 py-3 text-gray-800 focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-transparent resize-none" 
                placeholder="Brief details about your case or inquiry"
                required
              ></textarea>
              <label 
                htmlFor="message" 
                className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-[#D4AF37]"
              >
                Brief details about your case or inquiry
              </label>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#1A1A1A] text-white py-4 rounded-full font-semibold tracking-[0.2em] uppercase hover:bg-[#D4AF37] transition-colors duration-300 mt-4"
            >
              Submit Request
            </button>
            
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Appointment;
