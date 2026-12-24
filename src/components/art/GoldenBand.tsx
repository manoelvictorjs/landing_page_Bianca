import { motion } from 'motion/react';

const services = ['Gel', 'Francesinha', 'Nail art', 'Cromado', 'Alongamento'];

export const GoldenBand = () => {
  return (
    <div className="bg-brand-gold py-4 overflow-hidden border-y border-brand-dark/10">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap gap-12"
      >
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex gap-12 items-center">
            {services.map((service) => (
              <span key={service} className="text-brand-dark font-serif text-xl italic font-medium flex items-center gap-4">
                {service} <span className="not-italic text-sm">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
