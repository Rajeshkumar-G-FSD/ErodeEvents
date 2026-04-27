/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function Services() {
  return (
    <section className="py-12 bg-surface-base">
      <div className="max-w-(--spacing-container-max) mx-auto px-8">
        <div className="flex flex-wrap items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-brand-accent mb-2 block uppercase tracking-widest">Expertise</span>
            <h2 className="text-4xl font-bold text-brand-navy">Our Services</h2>
          </div>
          <div className="hidden sm:flex gap-1">
            <div className="w-2 h-2 rounded-full bg-zinc-200"></div>
            <div className="w-2 h-2 rounded-full bg-zinc-200"></div>
            <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {/* Bespoke Weddings - Large Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 bento-card overflow-hidden relative group"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8H5n0hxU3wTBkZ17G82bu0YcoHhN9eL7Q07sKT0N3Ma7fa-XCJwhl-yER_ALI9Vbe_3XKgOtB6a0hdv0YyYu2VbJxmJEYJX9HO3LR2cUjILHE2XCd8xwYN2IFo4bWXeS2twMeck4PDquiV_xCWJTZfT7ATy5nQpSX26cFcFMbp1M1ngtr7xHDpBvbPEBw0VMOueZDW90EErkpelo1S_M8zp55o0hI1RKxaF84p5kll4N0VgtZDv4bpKbHo_9YWj73C5PHXTuE-Q" 
              alt="Bespoke Weddings" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Bespoke Weddings</h3>
              <p className="text-white/70 text-sm max-w-sm">
                Tailored designs that reflect your unique love story.
              </p>
            </div>
          </motion.div>

          {/* Artisan Balloons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1 md:row-span-1 bento-card overflow-hidden relative group"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWBLq2rKFfMyYGsDhJ6GfAw8XXirXxnAThKF83g1HWVcCR61m33ODAiwtZzLFRoRTmVjFQYME2aWKm9jvWIorlufo9L3Y-mRZORmv4PaGyNBnrMvlm_5yTvxmTFOaDZuoPjoaypN05Q-MeoFnJgqGY5yCoGqGMOY8LsBYq40l6dOo5woArR3hjCL6c-bHVErsOJsVA_0F4NHCvSpdEoSE1M21w5dwIaDxZ6Y_Z2U_H5gFNEiRo-a8ifbFkKxXnzVFHwM57ocE3XA" 
              alt="Artisan Balloons" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 text-white text-center w-full">
              <h3 className="text-xl font-bold italic">Artisan Balloons</h3>
            </div>
          </motion.div>

          {/* Quick Stats/Action */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-1 md:row-span-1 bento-card p-6 flex flex-col justify-center items-center text-center bg-brand-accent text-white border-none"
          >
            <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Next Season</div>
            <div className="text-2xl font-bold">Summer '26</div>
            <div className="text-sm font-medium mt-1 opacity-90">Booking Now</div>
            <div className="mt-4 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <ChevronRight className="w-5 h-5 text-white" />
            </div>
          </motion.div>

          {/* Gastronomic Excellence */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 md:row-span-1 bento-card overflow-hidden relative group"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7z_ZU9XBXo30VBlMjyQpjg6zP6sAnEFS6BE0IolftCwUzphxQT8S5zEwX_j1HvKhDbhpQRu9F27ny8924KXDB1MIbVSfzShTq5QYbUokm3Q1SXPtSdOg0kWe4C0pSTfajT35uQvfUf8eZlZficItANy5RcmYJbDQCuzx-vwIUDhXHMoodL48VCY9bDrsA46m30ZZdnhPJ74GXDXcuCWiG1_NUNlbKGLVZSzl5oEQQ3fFaVOeY2xGmeKipe4v4KpDnRRTIx7sckg" 
              alt="Gastronomic Excellence" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-navy/60 flex items-center justify-between p-8 text-white">
              <div>
                <h3 className="text-xl font-bold">Gastronomy</h3>
                <p className="text-xs text-white/60">World-class culinary pairings.</p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="bg-white text-brand-navy px-5 py-2 rounded-xl font-bold text-xs"
              >
                View Menus
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
