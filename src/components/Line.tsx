import { useEffect, useRef } from 'react';
import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

/**
 * One stretch of the page's line. Every section draws its own, in a colour that reads on its ground, so together
 * they are one line from the top of the page to the footer. The inner stroke is the string already let down.
 */
export function Line({ className = '' }: { className?: string }) {
  return (
    <div className={`line ${className}`} data-line aria-hidden="true">
      <i />
    </div>
  );
}

/**
 * The bob that comes down the line as you scroll: its place on the screen is how far down the page you are.
 * It stops where the line stops, in the footer. Only transforms are written, once per frame.
 */
export function Rider({ values }: { values: SiteValues }) {
  const rider = useRef<HTMLDivElement>(null);
  const bob = values['hero.bob'];

  useEffect(() => {
    let stretches: { stroke: HTMLElement; top: number; height: number }[] = [];
    let end = 0;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const [y, view] = [window.scrollY, window.innerHeight];
      const total = document.documentElement.scrollHeight;
      const reached = Math.min(end, total > view ? (y * total) / (total - view) : 0);
      for (const s of stretches) {
        if (s.top > y + view || s.top + s.height < y) continue;
        s.stroke.style.transform = `scaleY(${Math.min(1, Math.max(0, (reached - s.top) / s.height)).toFixed(4)})`;
      }
      if (rider.current) {
        rider.current.style.transform = `translate3d(-50%, ${(reached - y).toFixed(1)}px, 0)`;
        rider.current.dataset.on = String(y > view * 0.6);
      }
    };
    const measure = () => {
      stretches = [...document.querySelectorAll<HTMLElement>('[data-line]')].map((el) => {
        const box = el.getBoundingClientRect();
        return { stroke: el.firstElementChild as HTMLElement, top: box.top + window.scrollY, height: Math.max(1, box.height) };
      });
      const last = stretches[stretches.length - 1];
      end = last ? last.top + last.height : 0;
      draw();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, []);

  if (!bob) return null;
  return (
    <div className="rider" ref={rider} data-on="false" aria-hidden="true">
      <Photo image={{ ...bob, alt: '' }} sizes="20px" />
    </div>
  );
}
