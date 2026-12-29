import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [clicking, setClicking] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const glowX = useSpring(mouseX, { stiffness: 110, damping: 24 });
  const glowY = useSpring(mouseY, { stiffness: 110, damping: 24 });

  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setIsPointer(Boolean(target?.closest('a, button, [role="button"], .glass-card, input, textarea')));
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Soft ambient background light */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-[380px] h-[380px] rounded-full pointer-events-none z-[1] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: glowX,
          y: glowY,
          background:
            'radial-gradient(circle, rgba(168,85,247,0.12) 0%, rgba(34,211,238,0.05) 45%, transparent 72%)',
        }}
      />

      {/* Custom Sleek Hand Pointer */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        animate={{
          scale: clicking ? 0.86 : isPointer ? 1.12 : 1,
          rotate: clicking ? -6 : isPointer ? -4 : 0,
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
        style={{ x: mouseX, y: mouseY, marginLeft: -6, marginTop: -2 }}
      >
        {isPointer ? (
          /* Glowing Pointing Hand */
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.85))' }}
          >
            <path
              d="M9 11V4.5a1.5 1.5 0 0 1 3 0V10m0-2.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5c0 3.6-2.4 6.5-6 6.5h-2.2c-1.8 0-3.4-.9-4.4-2.4L5.2 14.5a1.5 1.5 0 0 1 2.4-1.8L9 14"
              fill="#080A0F"
              stroke="#22D3EE"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          /* Crisp Minimal Open Hand Cursor */
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            style={{ filter: 'drop-shadow(0 0 6px rgba(168,85,247,0.75))' }}
          >
            <path
              d="M18 11V6a2 2 0 0 0-4 0v4m0-5a2 2 0 0 0-4 0v5m0-4a2 2 0 0 0-4 0v8l-1.6-1.8a2 2 0 0 0-3 2.6l3.4 4.4A5 5 0 0 0 8.8 21H14a6 6 0 0 0 6-6v-4a2 2 0 0 0-2-2"
              fill="#080A0F"
              stroke="#E2E8F0"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </motion.div>
    </>
  );
}