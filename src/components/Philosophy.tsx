/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function Philosophy() {
  return (
    <section className="py-12 max-w-(--spacing-container-max) mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 h-full md:h-[500px]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-3 bento-card p-12 flex flex-col justify-center"
        >
          <span className="text-xs font-bold text-brand-accent mb-4 block uppercase tracking-widest">
            Our Philosophy
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-6 leading-tight">
            Quiet Luxury,<br/>Loud Impact.
          </h2>
          <p className="text-lg text-on-surface-variant mb-8 leading-relaxed max-w-xl">
            We believe that true elegance lies in the details. Our approach blends the heritage 
            of royal aesthetics with the precision of international modernism.
          </p>
          <a 
            href="#" 
            className="inline-flex items-center text-brand-navy font-bold group hover:opacity-80 transition-all border-b-2 border-brand-navy/10 pb-1 w-fit"
          >
            Learn about our process
            <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-2 bento-card overflow-hidden"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBt0SjOjXLAVNA2Xg33cev7LAIBJdIgzVhaWgtrc05ZkMpNawU8mMsO6-37y05do1oFCUkuLwd3H2L2Yui67dp9RykZPedvj9k-wn8t_O5XL3dXGBVKOTGp9RKVZlcYOHZp0gpbrr2WLFAyiSkspJ8kuyg78JpilEvTdYGmgWbmU7Y2cnm4w1HSOUocba_AFlb3lzmfbn7v6IhJIc3YMK_Xc8zvpPxsgwCZhAOZ6PRRB4fOCCwEP1W5aDp3lXI-0HHe7JGqMeZhPA" 
            alt="Table setting detail"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
}
