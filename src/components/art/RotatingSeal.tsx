import { motion } from 'motion/react';

interface Props {
  className?: string;
}

/**
 * Selo circular "FEITO À MÃO • NAIL ART •" que gira lentamente.
 */
export const RotatingSeal = ({ className = '' }: Props) => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 106 106" className="block h-auto w-full">
      <defs>
        <path
          id="seal-circle"
          d="M 53,53 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
        />
      </defs>
      <circle cx="53" cy="53" r="53" fill="#FBF7F0" />
      <text
        fill="#142B42"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="10.2"
        fontWeight="600"
        letterSpacing="1.7"
      >
        <textPath href="#seal-circle" startOffset="0">
          FEITO À MÃO • NAIL ART •
        </textPath>
      </text>
    </svg>
  </motion.div>
);
