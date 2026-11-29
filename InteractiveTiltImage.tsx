import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ResilientImage } from './ResilientImage';

interface InteractiveTiltImageProps {
  src: string;
  alt: string;
  objectPosition?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  cursorType?: 'explore' | 'inspect' | 'pointer';
  cursorLabel?: string;
  loading?: 'eager' | 'lazy';
  onClick?: () => void;
  children?: React.ReactNode;
}

export const InteractiveTiltImage: React.FC<InteractiveTiltImageProps> = ({
  src,
  alt,
  objectPosition = 'center center',
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  cursorType = 'explore',
  cursorLabel,
  loading = 'lazy',
  onClick,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const target = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, scale: 1.015 });
  const current = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, scale: 1.015 });
  const rafRef = useRef<number | null>(null);
  const hovering = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const tick = () => {
      const lerp = 0.065;
      current.current.rx += (target.current.rx - current.current.rx) * lerp;
      current.current.ry += (target.current.ry - current.current.ry) * lerp;
      current.current.tx += (target.current.tx - current.current.tx) * lerp;
      current.current.ty += (target.current.ty - current.current.ty) * lerp;
      current.current.scale += (target.current.scale - current.current.scale) * lerp;

      if (containerRef.current) {
        containerRef.current.style.transform = `perspective(1400px) rotateX(${current.current.rx.toFixed(
          3
        )}deg) rotateY(${current.current.ry.toFixed(3)}deg)`;
      }
      if (mediaRef.current) {
        mediaRef.current.style.transform = `translate3d(${current.current.tx.toFixed(
          2
        )}px, ${current.current.ty.toFixed(2)}px, 0) scale(${current.current.scale.toFixed(4)})`;
      }

      const settled =
        !hovering.current &&
        Math.abs(current.current.rx) < 0.01 &&
        Math.abs(current.current.ry) < 0.01 &&
        Math.abs(current.current.tx) < 0.04 &&
        Math.abs(current.current.ty) < 0.04 &&
        Math.abs(current.current.scale - 1.015) < 0.001;

      if (!settled) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      target.current.rx = -ny * 1.4;
      target.current.ry = nx * 1.6;
      target.current.tx = -nx * 7;
      target.current.ty = -ny * 6;
      target.current.scale = 1.045;
      hovering.current = true;
      startLoop();
    };

    const onLeave = () => {
      hovering.current = false;
      target.current = { rx: 0, ry: 0, tx: 0, ty: 0, scale: 1.015 };
      startLoop();
    };

    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      data-cursor={cursorType}
      data-cursor-label={cursorLabel}
      className={`relative overflow-hidden bg-[#0B253C] will-change-transform ${aspectClass} ${className}`}
    >
      <div
        ref={mediaRef}
        className="h-full w-full will-change-transform"
        style={{ transform: 'scale(1.015)' }}
      >
        <ResilientImage
          src={src}
          alt={alt}
          loading={loading}
          objectPosition={objectPosition}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
      {children}
    </div>
  );
};
