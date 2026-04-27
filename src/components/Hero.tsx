/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="pt-32 pb-12 px-8 max-w-(--spacing-container-max) mx-auto">
      <div className="relative h-[600px] w-full bento-card overflow-hidden flex flex-col justify-center items-center text-center p-12">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq7yvqceuEZz-OWujtKomgsUxjmwxAKJjcnL3km3Y1j88nP9gp7QQddnG9h_ECpDQIqTCpc3zicfhlDmtqbQf5UWyl7ZAS-z4Of6WciA__9uZTg1pKax5W_wVlePzamBG_Y9EiIiAvjnU6QeUlglJ4J-_uoSOoDAPCsf3ZhY-_sn2JSIC-7fJx_Im7S9vpcCziguqa8X0Xh-7scmWtBkmXWyIvwA2ik12RWtaI8KrAj0GE9aTONAijdjmCGvNquHh-anWeGhRaAg" 
            alt="Luxury event setup"
            className="w-full h-full object-cover object-center scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-navy/50"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 bg-brand-accent/20 border border-brand-accent/30 text-white text-xs font-bold rounded-full uppercase tracking-widest mb-8"
          >
            Excellence in Event Artistry
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-extrabold mb-6 text-white leading-tight"
          >
            The Art of<br/>Celebration
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Curating unforgettable moments with international standards of elegance.
          </motion.p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white text-brand-navy px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl cursor-pointer"
            >
              Open Portfolio
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-3.5 rounded-2xl font-bold text-sm cursor-pointer"
            >
              Our Packages
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
