// Shared pointer/motion helpers and the 3D tilt effect.

export const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
export const hasFinePointer = () => window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;

/**
 * Mouse handlers that tilt an element in 3D toward the cursor.
 * Spread the returned props onto the element and include `tiltStyle` in its style.
 */
export function tiltHandlers(max = 6) {
  return {
    onMouseMove: (e) => {
      if (!hasFinePointer() || prefersReducedMotion()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
      el.style.setProperty('--x', `${e.clientX - r.left}px`);
      el.style.setProperty('--y', `${e.clientY - r.top}px`);
    },
    onMouseLeave: (e) => {
      e.currentTarget.style.setProperty('--rx', '0deg');
      e.currentTarget.style.setProperty('--ry', '0deg');
    },
  };
}

export const tiltStyle = {
  transform: 'perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
};
