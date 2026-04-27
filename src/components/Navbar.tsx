/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-glass">
      <div className="max-w-(--spacing-container-max) mx-auto flex justify-between items-center px-8 h-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-navy rounded-xl flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-white rounded-sm"></div>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-brand-navy">RegalDecor</h1>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-semibold text-sm text-on-surface-variant">
          <a href="#" className="text-brand-navy">Home</a>
          <a href="#" className="hover:text-brand-navy transition-colors">Services</a>
          <a href="#" className="hover:text-brand-navy transition-colors">Packages</a>
          <a href="#" className="hover:text-brand-navy transition-colors">Contact</a>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-brand-navy text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all cursor-pointer"
        >
          Book Consultation
        </motion.button>
      </div>
    </nav>
  );
}
