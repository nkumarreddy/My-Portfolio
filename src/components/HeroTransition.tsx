import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

/** Native scroll drives a short, reversible exit. No wheel interception or timers. */
export default function HeroTransition({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    const surface = panel.current;
    if (!root || !surface) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let overflow = 0;
    let travel = 1;
    let near = true;
    const paint = () => {
      frame = 0;
      if (!near || reduced.matches) return;
      const progress = Math.max(0, Math.min(1, (-root.getBoundingClientRect().top - overflow) / travel));
      root.style.setProperty('--exit', String(progress));
      root.style.setProperty('--hero-scale', String(1 - progress * .1));
      root.style.setProperty('--hero-lift', `${-progress * 22}px`);
      root.style.setProperty('--hero-radius', `${progress * 22}px`);
      root.querySelectorAll<HTMLElement>('.exit-shutter').forEach((shutter, index) => {
        const sweep = Math.max(0, Math.min(1, (progress - .09 - index * .035) / .35));
        const close = Math.max(0, Math.min(1, (progress - .36 - index * .035) / .38));
        shutter.style.transform = `scale(${sweep}, ${.014 + close * .986})`;
      });
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const measure = () => {
      overflow = Math.max(0, surface.offsetHeight - window.innerHeight);
      travel = Math.min(420, window.innerHeight * (window.innerWidth < 700 ? .35 : .5));
      root.style.setProperty('--exit-travel', reduced.matches ? '0px' : `${travel}px`);
      root.style.setProperty('--stage-height', reduced.matches ? 'auto' : `${surface.offsetHeight + travel}px`);
      root.style.setProperty('--sticky-top', `${-overflow}px`);
      root.classList.toggle('motion-ready', !reduced.matches);
      if (reduced.matches) {
        root.style.setProperty('--hero-scale', '1');
        root.style.setProperty('--hero-lift', '0px');
        root.style.setProperty('--hero-radius', '0px');
      }
      request();
    };
    const observer = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; if (near) request(); }, { rootMargin: '100px' });
    observer.observe(root);
    const resize = new ResizeObserver(measure);
    resize.observe(surface);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', measure);
    reduced.addEventListener('change', measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect(); resize.disconnect();
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', measure);
      reduced.removeEventListener('change', measure);
    };
  }, []);

  return <div className="hero-stage" ref={stage}>
    <div className="hero-pin"><div className="hero-surface" ref={panel}>
      {children}
      <div className="exit-shutters" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <span key={i} className="exit-shutter" style={{ '--band': i } as CSSProperties}/>)}</div>
    </div></div>
  </div>;
}
