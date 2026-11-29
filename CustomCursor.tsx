import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

type CursorVariant = 'default' | 'pointer' | 'explore' | 'inspect' | 'drag';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    const pointerFine = window.matchMedia('(pointer: fine)').matches;
    if (!pointerFine) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const type = (cursorEl.getAttribute('data-cursor') || 'pointer') as CursorVariant;
        setVariant(type);
      } else if (target?.closest('a, button, [role="button"]')) {
        setVariant('pointer');
      } else {
        setVariant('default');
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const animate = () => {
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.2;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [prefersReducedMotion, visible]);

  if (!enabled) return null;

  const isImageHover = variant === 'explore' || variant === 'inspect' || variant === 'drag';
  const isPointer = variant === 'pointer';

  const ringSize = isImageHover ? 36 : isPointer ? 28 : 20;
  const ringOffset = ringSize / 2;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Crisp center dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-[2.5px] -mt-[2.5px] h-[5px] w-[5px] rounded-full bg-[#C89B3C] transition-transform duration-150 will-change-transform ${
          isImageHover ? 'scale-125' : isPointer ? 'scale-75' : 'scale-100'
        }`}
      />

      {/* Elegant small trailing ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform rounded-full"
        style={{
          marginLeft: `-${ringOffset}px`,
          marginTop: `-${ringOffset}px`,
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          border: isImageHover
            ? '1px solid rgba(200, 155, 60, 0.85)'
            : isPointer
            ? '1px solid rgba(200, 155, 60, 0.65)'
            : '1px solid rgba(200, 155, 60, 0.42)',
          backgroundColor: isImageHover
            ? 'rgba(200, 155, 60, 0.08)'
            : isPointer
            ? 'rgba(200, 155, 60, 0.05)'
            : 'transparent',
          transition:
            'width 200ms cubic-bezier(0.16, 1, 0.3, 1), height 200ms cubic-bezier(0.16, 1, 0.3, 1), margin 200ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms ease, border-color 180ms ease',
        }}
      />
    </div>
  );
};
