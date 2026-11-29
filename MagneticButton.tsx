import React, { useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  strength?: number;
  ariaLabel?: string;
  type?: 'button' | 'submit';
  cursorType?: 'pointer' | 'explore';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  href,
  strength = 0.14,
  ariaLabel,
  type = 'button',
  cursorType = 'pointer',
}) => {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const rawX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const rawY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    const dx = Math.max(-6, Math.min(6, rawX));
    const dy = Math.max(-6, Math.min(6, rawY));
    ref.current.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const sharedProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    'data-cursor': cursorType,
    'aria-label': ariaLabel,
    style: {
      transition:
        'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), background-color 200ms ease, color 200ms ease, border-color 200ms ease',
    },
    className: `inline-flex items-center justify-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2 ${className}`,
  };

  if (href) {
    return (
      <a href={href} onClick={onClick} {...sharedProps}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} {...sharedProps}>
      {children}
    </button>
  );
};
