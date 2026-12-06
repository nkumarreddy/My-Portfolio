import { useEffect, useRef } from 'react';
import { journey } from '../data/profile';

export default function Journey(){
  const track=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=track.current;if(!el)return;
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');let frame=0;
    const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
      const rect=el.getBoundingClientRect();const reach=window.innerHeight*.7;
      el.style.setProperty('--thread-fill',`${media.matches?100:Math.max(0,Math.min(100,(reach-rect.top)/rect.height*100))}%`);
      el.querySelectorAll<HTMLElement>('.journey-step').forEach(item=>{
        const progress=media.matches?1:Math.max(0,Math.min(1,(window.innerHeight*.86-item.getBoundingClientRect().top)/190));
        item.style.setProperty('--step-reveal',String(progress));
      });
    });};
    el.classList.add('scroll-ready');update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);media.addEventListener('change',update);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);media.removeEventListener('change',update);};
  },[]);
  return <section className="journey-section section-pad" id="journey"><div className="section-heading reveal"><div><span className="eyebrow">02 / THE JOURNEY SO FAR</span><h2>One step.<br/><span className="serif">Then the next.</span></h2></div><p>A thread of curiosity, effort, and firsts.<br/>Scroll down to unfold the story.</p></div><div className="journey-thread" ref={track}><div className="thread-line" aria-hidden="true"><span/></div>{journey.map((j,i)=><article key={j.year+j.kind} className={`journey-step ${i%2?'step-right':'step-left'}`}><span className="thread-node" aria-hidden="true"/><div className="journey-reveal"><span className="journey-date">{j.year}</span><span className="eyebrow">{j.kind}</span><h3>{j.title}</h3><div className="journey-place">{j.place}</div><p>{j.text}</p></div></article>)}</div><p className="journey-end">And there’s still so much to build. <span aria-hidden="true">↗</span></p></section>;
}
