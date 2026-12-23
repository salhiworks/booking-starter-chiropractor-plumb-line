import { useCallback, useEffect, useRef } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

/**
 * A plumb bob on a string: a damped pendulum, written straight to one element's transform (nothing re-renders).
 * It can be pushed, or dragged aside and let go. It always comes to rest exactly vertical, and then stops working.
 * With reduced motion it simply hangs still.
 */
const PULL = 7.2; // how strongly it wants to hang straight (about 2.3 s for one full swing)
const AIR = 0.95; // how fast a push dies out (about ten seconds to a complete rest)
const LIMIT = 11; // degrees

export function useSwing() {
  const rig = useRef<HTMLDivElement>(null);
  const s = useRef({ angle: 0, speed: 0, drag: AIR, frame: 0, last: 0, held: false });
  /** True between letting go of a drag and the click the browser sends after it. */
  const suppress = useRef(false);

  const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = () => {
    if (rig.current) rig.current.style.transform = s.current.angle === 0 ? '' : `rotate(${s.current.angle.toFixed(3)}deg)`;
  };

  const run = useCallback(() => {
    const m = s.current;
    if (m.frame) return;
    m.last = performance.now();
    const tick = (now: number) => {
      m.frame = 0;
      // A busy device can hand over a frame time from before the push: never step backwards.
      const dt = Math.max(0, Math.min(0.032, (now - m.last) / 1000));
      m.last = now;
      if (!m.held) {
        m.speed += (-PULL * m.angle - m.drag * m.speed) * dt;
        m.angle = Math.max(-LIMIT, Math.min(LIMIT, m.angle + m.speed * dt));
        if (Math.abs(m.angle) < 0.03 && Math.abs(m.speed) < 0.08) [m.angle, m.speed] = [0, 0];
      }
      draw();
      if (m.held || m.angle !== 0) m.frame = requestAnimationFrame(tick);
    };
    m.frame = requestAnimationFrame(tick);
  }, []);

  /** A push. The harder it hangs already, the less it adds. */
  const nudge = useCallback(
    (degreesPerSecond = 11) => {
      if (still()) return;
      s.current.drag = AIR;
      s.current.speed += s.current.angle > 0 ? -degreesPerSecond : degreesPerSecond;
      run();
    },
    [run],
  );

  // Once, on arrival: it has just been let down, and settles quickly.
  useEffect(() => {
    if (still()) return;
    const m = s.current;
    [m.angle, m.speed, m.drag] = [1.1, 0, 3.4];
    draw();
    run();
    return () => {
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
  }, [run]);

  const angleAt = (e: PointerEvent) => {
    const box = rig.current?.parentElement?.getBoundingClientRect();
    if (!box || !rig.current) return 0;
    const pivot = box.left + rig.current.offsetLeft;
    const a = (Math.atan2(pivot - e.clientX, Math.max(120, e.clientY - box.top)) * 180) / Math.PI;
    return Math.max(-LIMIT, Math.min(LIMIT, a));
  };

  return {
    rig,
    handle: {
      onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
        if (still() || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e: PointerEvent<HTMLButtonElement>) => {
        if (still() || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const m = s.current;
        const a = angleAt(e);
        if (!m.held && Math.abs(a - m.angle) < 0.4) return;
        m.held = true;
        m.drag = AIR;
        m.speed = Math.max(-40, Math.min(40, (a - m.angle) * 18));
        m.angle = a;
        run();
      },
      onPointerUp: () => {
        const m = s.current;
        if (m.held) {
          // Let go where it is: the string does the rest. The click that follows is not a second push.
          m.held = false;
          m.speed *= 0.4;
          m.last = performance.now();
          suppress.current = true;
        }
      },
      onPointerCancel: () => {
        s.current.held = false;
      },
      onClick: () => {
        if (suppress.current) suppress.current = false;
        else nudge();
      },
      onKeyDown: (e: KeyboardEvent) => {
        if (e.key === 'ArrowLeft') nudge(9);
        if (e.key === 'ArrowRight') nudge(-9);
      },
    },
  };
}
