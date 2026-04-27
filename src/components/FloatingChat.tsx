/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';

export default function FloatingChat() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-8 right-8 z-50"
    >
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-brand-navy rounded-2xl flex items-center justify-center shadow-xl text-white hover:bg-brand-accent transition-colors relative group cursor-pointer"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute top-0 right-0 w-3 h-3 bg-brand-accent rounded-full border-2 border-surface-base"></span>
      </motion.button>
    </motion.div>
  );
}
