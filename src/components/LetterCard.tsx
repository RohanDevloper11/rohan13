import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface LetterCardProps {
  children: ReactNode;
  className?: string;
}

export function LetterCard({ children, className = '' }: LetterCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`pastel-main-card mx-auto w-full max-w-[460px] rounded-[34px] p-5 sm:max-w-[520px] sm:p-7 ${className}`}
    >
      {children}
    </motion.div>
  );
}
