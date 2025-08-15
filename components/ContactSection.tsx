import React from 'react';
import { motion } from 'framer-motion';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="mt-20 lg:mt-32">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl p-8 md:p-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-2">Let's work <span className="text-blue-500">together.</span></h2>
        <p className="text-zinc-400 mb-8 max-w-2xl">I'm currently available for freelance work. If you're looking for a designer and developer, let's connect!</p>
        
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" placeholder="Full Name" aria-label="Full Name" className="bg-zinc-900 border border-zinc-700 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" />
          <input type="email" placeholder="Email Address" aria-label="Email Address" className="bg-zinc-900 border border-zinc-700 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" />
          <input type="text" placeholder="Subject" aria-label="Subject" className="md:col-span-2 bg-zinc-900 border border-zinc-700 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" />
          <textarea placeholder="Your Message" aria-label="Your Message" rows={5} className="md:col-span-2 bg-zinc-900 border border-zinc-700 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"></textarea>
          <div className="md:col-span-2">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Send Message
            </motion.button>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default ContactSection;