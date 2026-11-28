import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { motion } from 'motion/react';

interface PastelButtonProps {
  children: ReactNode;
  onClick: (e: ReactMouseEvent<HTMLButtonElement>) => void;
  onBurst?: (x: number, y: number) => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export function PastelButton({
  children,
  onClick,
  onBurst,
  variant = 'primary',
  className = '',
  ariaLabel,
  disabled = false,
}: PastelButtonProps) {
  const baseStyles =
    variant === 'primary'
      ? 'pastel-primary-btn min-h-[52px] px-8 py-3 text-[16px] font-bold tracking-wide'
      : 'pastel-secondary-btn min-h-[44px] px-5 py-2.5 text-[14px] font-bold tracking-wide';

  const handleClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (onBurst) {
      const rect = e.currentTarget.getBoundingClientRect();
      onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
    onClick(e);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      className={`font-ui inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28BB0] disabled:cursor-default disabled:opacity-90 ${baseStyles} ${className}`}
    >
      {children}
    </motion.button>
  );
}
