import { motion } from 'motion/react';

export const RotatingSeal = () => (
  <motion.div 
    animate={{ rotate: 360 }}
    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
    className="absolute -top-4 -right-4 w-24 h-24 rounded-full border border-brand-dark/20 flex items-center justify-center bg-brand-cream z-10"
  >
    <span className="text-[10px] font-serif text-brand-dark uppercase tracking-widest text-center leading-tight">
      Feito<br/>à mão
    </span>
  </motion.div>
);
