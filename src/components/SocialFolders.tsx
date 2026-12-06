import type { CSSProperties } from 'react';
import { profile } from '../data/profile';
const socials=[
  {name:'LinkedIn',icon:'in',note:'The professional chapter',paper:'Let’s connect.',href:profile.linkedin,color:'#afc8e9'},
  {name:'GitHub',icon:'⌘',note:'Ideas, in source code',paper:'Always building.',href:profile.github,color:'#c5c3e1'},
  {name:'Gmail',icon:'@',note:'A conversation starts here',paper:'Say hello.',href:`mailto:${profile.email}`,color:'#e8c1aa'},
  {name:'LeetCode',icon:'</>',note:'One problem at a time',paper:'Keep thinking.',href:'https://leetcode.com/u/nkreedy/',color:'#d4daa1'},
];
export default function SocialFolders(){return <section className="elsewhere section-pad" id="elsewhere"><div className="section-heading reveal"><div><span className="eyebrow">05 / ELSEWHERE ON THE INTERNET</span><h2>A few open tabs.<br/><span className="serif">A little more of me.</span></h2></div><p>Code, conversations, and the things<br/>I’m figuring out along the way.</p></div><div className="folder-grid">{socials.map(s=><a key={s.name} className="social-folder" href={s.href} target={s.href.startsWith('https')?'_blank':undefined} rel="noreferrer" aria-label={s.name==='Gmail'?'Email Naveen with your mail app':`Visit Naveen on ${s.name}`} style={{'--folder-tint':s.color} as CSSProperties}><span className="folder-visual" aria-hidden="true"><span className="folder-back"/><span className="folder-paper paper-third"/><span className="folder-paper paper-second"/><span className="folder-paper paper-first"><span>{s.icon}</span><strong>{s.paper}</strong><i/><i/></span><span className="folder-front"><b>{s.name}</b><span>↗</span></span></span><span className="folder-note">{s.note}</span></a>)}</div></section>;}
