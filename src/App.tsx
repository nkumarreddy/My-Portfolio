import { useEffect, useState } from 'react';
import { profile, projects, skills } from './data/profile';
import ProjectArt from './components/ProjectArt';
import ChatPanel from './components/ChatPanel';
import HeroOpening from './components/HeroOpening';
import SocialFolders from './components/SocialFolders';
import Journey from './components/Journey';
import AboutMe from './components/AboutMe';
import Mindset from './components/Mindset';
import HeroTransition from './components/HeroTransition';

export default function App() {
  const [chatOpen,setChatOpen]=useState(false);const [menuOpen,setMenuOpen]=useState(false);
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    return()=>observer.disconnect();
  },[]);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="navbar"><AboutMe/><nav className={menuOpen?'nav-links open':'nav-links'} aria-label="Main navigation">{[['Work','#projects'],['Journey','#journey'],['Research','#research']].map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a href={`mailto:${profile.email}`} onClick={()=>setMenuOpen(false)}>Contact ↗</a></nav><div className="nav-actions"><a className="nav-resume" href={profile.resume} download>Resume ↓</a><button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?'×':'☰'}</button></div></header>
    <main id="main">
      <HeroTransition><HeroOpening onAsk={()=>setChatOpen(true)}/></HeroTransition>
      <Mindset/>
      <section className="work-section section-pad" id="projects"><div className="section-heading reveal"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Less talking.<br/><span className="serif">More making.</span></h2></div><p>Three projects. Three different problems.<br/>One curiosity about what AI can help us do.</p></div>
        {projects.map(p=><article className={`project-row reveal ${p.color}`} key={p.id} id={`project-${p.id}`}><div className="project-visual"><ProjectArt id={p.id}/><span className="visual-note">CONCEPT PREVIEW · PROJECT LINKS BELOW</span></div><div className="project-copy"><div className="project-overline"><span>{p.label}</span><span>/{p.number}</span></div><h3>{p.title}</h3><p className="project-hook">{p.short}</p><div className="project-problem"><span>WHAT IT SOLVES</span><p>{p.description}</p></div><details><summary>How it works <span>+</span></summary><p>{p.detail}</p></details><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-links">{p.demo&&<a className="button primary" href={p.demo} target="_blank" rel="noreferrer">Try the project ↗</a>}{p.id === 'skylark' ? <a className="text-link" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a> : <span className="private-repo">Private repository</span>}</div></div></article>)}
        <div className="more-work reveal"><span>Still curious? There’s more in the workshop.</span><a href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub ↗</a></div>
      </section>
      <Journey/>
      <section className="research-section section-pad" id="research"><div className="research-card reveal"><div className="book-art" aria-hidden="true"><div className="book-spine"/><div className="book-front"><span>RESEARCH CHAPTER / 2026</span><div className="book-orbits">◎</div><h3>Intelligence,<br/>without<br/><em>exposure.</em></h3><span>FEDERATED DEEP LEARNING</span></div></div><div className="research-copy"><span className="eyebrow">03 / EXPLORING A LITTLE DEEPER</span><h2>What if AI could learn<br/><span className="serif">without sharing our data?</span></h2><p>That question led to a coauthored chapter on federated learning and privacy-preserving intelligent systems.</p><h3>Federated Deep Learning for Privacy-Preserving Intelligent Systems: Methods, Challenges, and Real-World Applications</h3><p className="publication-meta">In <em>Deep Learning for Intelligent Systems: Methods, Tools, and Real-World Solutions</em><br/>IIP Series · 2026 · Volume 6 · Pages 199–215<br/>E-ISBN: 978-81-6774-816-4</p><p className="publication-meta">Coauthored with Vaishnavi H B · Guided by Dr. Namrata Singh</p><a className="text-link" href="https://lnkd.in/dua6VeRf" target="_blank" rel="noreferrer">Explore the publication ↗</a><a className="text-link doi" href="https://lnkd.in/dMHUYFxN" target="_blank" rel="noreferrer">DOI link ↗</a></div></div></section>
      <section className="skills-section section-pad" id="skills"><div className="section-heading reveal"><div><span className="eyebrow">04 / MY TOOLKIT</span><h2>Tools I reach for.<br/><span className="serif">Skills I keep growing.</span></h2></div><p>Learned through coursework, projects,<br/>and hands-on internship experience.</p></div><div className="skill-grid">{skills.map((s,i)=><article className="skill-group reveal" key={s.label}><span className="skill-icon" aria-hidden="true">{['⌘','✳','↗'][i]}</span><h3>{s.label}</h3><div className="tags">{s.items.map(t=><span key={t}>{t}</span>)}</div></article>)}</div><p className="skills-note">Also familiar with DSA, OOP, DBMS, WebRTC, cloud concepts, and CI/CD basics.</p></section>
      <SocialFolders/>
      <section className="contact-section section-pad" id="contact"><div className="reveal"><span className="eyebrow">THE NEXT CHAPTER?</span><h2>Let’s build<br/><span className="serif">something useful.</span><span className="contact-star" aria-hidden="true">✳</span></h2><p>Interested in applied AI and Python/backend opportunities.<br/>Have a project, a question, or an opportunity? Let’s talk.</p><div className="contact-actions"><a className="button primary" href={`mailto:${profile.email}`}>Say hello ↗</a><button className="button ghost" onClick={()=>setChatOpen(true)}>Ask my portfolio guide ✦</button></div><div className="email-options"><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a><a className="gmail-compose" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noreferrer">Open Gmail ↗</a></div></div></section>
    </main><footer><a className="wordmark" href="#home">nk<span>✳</span></a><span>Built with curiosity. Still evolving.</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.resume} download>Resume ↓</a></div><span>© {new Date().getFullYear()} Naveen Kumar T</span></footer>
    <ChatPanel open={chatOpen} onClose={()=>setChatOpen(false)} onOpen={()=>setChatOpen(true)}/>
  </>;
}
