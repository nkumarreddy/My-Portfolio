import { profile } from '../data/profile';
import InteractiveGreeting from './InteractiveGreeting';

export default function HeroOpening({ onAsk }: { onAsk: () => void }) {
  return <section className="hero opening" id="home" aria-labelledby="opening-title">
    <div className="opening-top"><span className="eyebrow"><span className="online-dot"/> CSE · AI & ML · CLASS OF 2027</span><span className="location">BENGALURU, INDIA ↗</span></div>
    <div className="opening-center">
      <div className="opening-title-wrap">
        <a className="hello-sticker" href={`mailto:${profile.email}`} aria-label="Let’s talk — email Naveen"><span>LET’S<br/>TALK ↗</span></a>
        <InteractiveGreeting/>
        <span className="year-sticker">GRADUATING ’27</span>
      </div>
      <div className="opening-description"><span className="opening-role">A curious mind. A hands-on AI builder.</span><p>I build AI applications and backend systems<br className="desktop-break"/> that turn everyday questions into useful answers.</p></div>
      <div className="opening-actions"><svg className="opening-scribble" viewBox="0 0 180 120" fill="none" aria-hidden="true"><path d="M24 10C0 62 25 101 57 78C88 56 24 50 42 83C63 117 125 88 165 64M146 64L166 63L159 82"/></svg><a className="button primary" href="#projects">Explore my work <span>↗</span></a><button className="button ghost" onClick={onAsk}>Ask about me <span>✦</span></button><a className="text-link" href={profile.resume} download>Download resume ↓</a></div>

    </div>
    <a className="opening-scroll" href="#mindset"><span>A LITTLE MORE ABOUT ME</span><span aria-hidden="true">↓</span></a>
  </section>;
}
