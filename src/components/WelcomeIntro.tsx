import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

// Original pixel shapes: each icon transforms into one letter of WELCOME.
const shapes=[
 ['11111111','12222221','11111111','12222221','12232221','11111111'],
 ['11000011','12000021','12111121','13333331','13133131','01322310'],
 ['11111111','12233221','12233221','12222221','12333321','11111111'],
 ['00111100','01000010','01000010','11111111','12211221','11111111'],
 ['11111111','12322221','12222221','11111111','00011000','00111100'],
 ['00100100','00011000','11111111','13222231','12211221','11111111'],
 ['11000011','12100121','12211221','12322321','12222221','11111111'],
];
export function Pixel({index}:{index:number}){return <svg viewBox="0 0 8 6" aria-hidden="true" shapeRendering="crispEdges">{shapes[index % shapes.length].flatMap((row,y)=>Array.from(row).map((v,x)=>v==='0'?null:<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={v==='1'?'#eff5e7':v==='2'?'#398cff':'#101210'}/>))}</svg>;}
export default function WelcomeIntro(){
  const [finished,setFinished]=useState(false);
  useEffect(()=>{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;let seen=false;try{seen=sessionStorage.getItem('naveen-welcome')==='seen';}catch{/* Storage may be disabled. */}if(reduced||seen){setFinished(true);return;}const timer=setTimeout(()=>{setFinished(true);try{sessionStorage.setItem('naveen-welcome','seen');}catch{}},5200);return()=>clearTimeout(timer);},[]);
  return <div className={`welcome-intro ${finished?'intro-finished':''}`}>
    <span className="sr-only">Welcome to Naveen’s portfolio.</span>
    <span className="welcome-plane" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M3 29 60 5 43 60 29 38 3 29Z" fill="#398cff"/><path d="m29 38 31-33-23 41" fill="none" stroke="#eff5e7" strokeWidth="3"/></svg></span>
    <span className="welcome-letters" aria-hidden="true">{Array.from('WELCOME').map((letter,i)=><span className="welcome-slot" key={i} style={{'--letter-index':i} as CSSProperties}><span className="welcome-pixel"><Pixel index={i}/></span><span className="welcome-letter">{letter}</span></span>)}</span>
    {!finished&&<button className="skip-intro" onClick={()=>{setFinished(true);try{sessionStorage.setItem('naveen-welcome','seen');}catch{}}}>Skip intro ↗</button>}
  </div>;
}
