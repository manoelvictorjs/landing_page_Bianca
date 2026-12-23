import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export const Button = ({ children, onClick, className = '' }: Props) => (
  <button 
    onClick={onClick}
    className={`px-8 py-3 bg-brand-gold text-brand-dark font-sans font-semibold rounded-full hover:opacity-90 transition-opacity ${className}`}
  >
    {children}
  </button>
);
