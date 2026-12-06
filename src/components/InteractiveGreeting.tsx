import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Pixel } from './WelcomeIntro';

export default function InteractiveGreeting() {
  const title = useRef<HTMLHeadingElement>(null);
  const reduced = useRef(false);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      reduced.current = media.matches;
      if (media.matches) setFinished(true);
      title.current?.querySelectorAll<HTMLElement>('.greeting-letter').forEach(resetLetter);
    };
    update(); media.addEventListener('change', update);
    const timer = window.setTimeout(() => setFinished(true), 3700);
    return () => { window.clearTimeout(timer); media.removeEventListener('change', update); };
  }, []);

  function resetLetter(letter: HTMLElement) {
    letter.style.removeProperty('--letter-x');
    letter.style.removeProperty('--letter-y');
    letter.style.removeProperty('--letter-turn');
    letter.style.removeProperty('--letter-scale');
  }
  function reactToPointer(event: PointerEvent<HTMLSpanElement>) {
    if (reduced.current) return;
    const letter = event.currentTarget;
    // Measure the stationary hit area, never the moving glyph: no hover flicker.
    const rect = letter.getBoundingClientRect();
    const side = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
    const lift = Math.min(20, rect.height * .14);
    letter.style.setProperty('--letter-x', `${side * 4}px`);
    letter.style.setProperty('--letter-y', `${-lift}px`);
    letter.style.setProperty('--letter-turn', `${side * 11}deg`);
    letter.style.setProperty('--letter-scale', '1.045');
  }

  let index = 0;
  return <><h1 ref={title} id="opening-title" className={`interactive-greeting pixel-greeting ${finished ? 'greeting-finished' : ''}`} aria-label="Hi, I’m Naveen.">
    {['Hi, I’m', 'Naveen.'].map((word, wordIndex) => <span className="greeting-word" aria-hidden="true" key={word}>
      {wordIndex > 0 && <span className="greeting-word-gap"> </span>}
      {Array.from(word).map(character => {
        const order = index++;
        return character === ' ' ? <span className="greeting-space" key={order}> </span> :
          <span className="greeting-letter" key={order} style={{ '--letter-order': order } as CSSProperties}
            onPointerEnter={reactToPointer} onPointerMove={reactToPointer}
            onPointerLeave={event => resetLetter(event.currentTarget)}
            onPointerDown={reactToPointer}
            onPointerUp={event => { if (event.pointerType !== 'mouse') resetLetter(event.currentTarget); }}
            onPointerCancel={event => resetLetter(event.currentTarget)}>
            {!finished && <span className="greeting-pixel"><Pixel index={order}/></span>}
            <span className="greeting-enter"><span className="greeting-glyph">{character}</span></span>
          </span>;
      })}
    </span>)}
  </h1>
    {!finished && <><span className="greeting-plane" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M3 29 60 5 43 60 29 38 3 29Z" fill="#398cff"/><path d="m29 38 31-33-23 41" fill="none" stroke="#eff5e7" strokeWidth="3"/></svg></span><button className="greeting-skip" onClick={() => setFinished(true)}>Skip intro ↗</button></>}
  </>;
}
