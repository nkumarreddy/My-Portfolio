import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import AnswerText from './AnswerText';
type Message={role:'user'|'assistant';text:string};
const greeting:Message={role:'assistant',text:'Hi, I’m Naveen’s AI portfolio guide. Ask about a project, then follow up with how it works, what it solves, or its limitations.'};
const starters=['What does Skylark solve?','How does Chat with PDF work?','Why consider Naveen for an AI/backend role?'];
const followups=['Why was it built?','How does it work technically?','What are its limitations?'];
export default function ChatPanel({open,onClose,onOpen}:{open:boolean;onClose:()=>void;onOpen:()=>void}){
  const [input,setInput]=useState('');const [messages,setMessages]=useState<Message[]>([greeting]);const [busy,setBusy]=useState(false);
  const [configured,setConfigured]=useState<boolean|null>(null);const [error,setError]=useState('');const [retry,setRetry]=useState('');
  const panel=useRef<HTMLElement>(null);const inputRef=useRef<HTMLInputElement>(null);const end=useRef<HTMLDivElement>(null);const launcher=useRef<HTMLButtonElement>(null);const request=useRef<AbortController|null>(null);const sending=useRef(false);
  useEffect(()=>()=>request.current?.abort(),[]);
  useEffect(()=>{if(!open)return;inputRef.current?.focus({preventScroll:true});const abort=new AbortController();fetch('/api/chat',{signal:abort.signal}).then(r=>{if(!r.ok)throw new Error();return r.json();}).then(data=>setConfigured(data.configured===true)).catch(()=>{if(!abort.signal.aborted)setConfigured(false);});return()=>abort.abort();},[open]);
  useEffect(()=>{const el=end.current?.parentElement;if(open&&el)el.scrollTop=el.scrollHeight;},[messages,open,busy,error]);
  function close(){onClose();requestAnimationFrame(()=>launcher.current?.focus({preventScroll:true}));}
  async function send(value:string){
    const question=value.trim();if(!question||sending.current)return;
    if(configured===false){setError('The AI guide is not connected yet. Explore the project details or email Naveen for now.');return;}
    const history=[...messages.slice(1).slice(-24),{role:'user' as const,text:question}];
    if(history.reduce((sum,m)=>sum+m.text.length,0)>23000){setError('This conversation is getting long. Start a new chat to continue.');return;}
    const previous=messages;setMessages([greeting,...history]);setInput('');setError('');setRetry('');setBusy(true);sending.current=true;
    const abort=new AbortController();request.current=abort;const timer=setTimeout(()=>abort.abort(),35000);
    try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.map(m=>({role:m.role,content:m.text}))}),signal:abort.signal});const data=await response.json();if(!response.ok)throw new Error(data.error||'Unable to answer. Please try again.');if(typeof data.text!=='string')throw new Error('The AI returned an invalid answer.');setMessages(old=>[...old,{role:'assistant',text:data.text}]);setConfigured(true);}
    catch(err){setMessages(previous);setRetry(question);setInput(question);setError(err instanceof Error&&err.name!=='AbortError'?err.message:'The request timed out. Please try again.');}
    finally{clearTimeout(timer);sending.current=false;setBusy(false);request.current=null;inputRef.current?.focus({preventScroll:true});}
  }
  function clear(){if(busy)return;setMessages([greeting]);setInput('');setError('');setRetry('');inputRef.current?.focus({preventScroll:true});}
  return <><button className="chat-launcher" ref={launcher} onClick={open?close:onOpen} aria-expanded={open} aria-controls="portfolio-chat"><span>✦</span> Ask about me <span className="online-dot"/></button>
    {open&&<section id="portfolio-chat" ref={panel} className="chat-panel" role="dialog" aria-label="Ask about Naveen" onKeyDown={e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const nodes=panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled),a,input:not(:disabled)');if(!nodes?.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}}>
      <header className="chat-head"><div className="chat-avatar">✦</div><div><strong>A little more about me</strong><small>{configured===true?'AI guide · follow-ups welcome':configured===false?'AI guide · not connected yet':'Checking connection…'}</small></div><button className="icon-button" aria-label="Close chat" onClick={close}>×</button></header>
      <div className="chat-toolbar"><span>Projects. Process. Possibilities.</span><button onClick={clear} disabled={busy}>New chat ↺</button></div>
      <div className="chat-messages" role="log" aria-live="polite" aria-relevant="additions">{messages.map((m,i)=><div key={i} className={`message ${m.role}`}><AnswerText text={m.text} onAnchor={close}/></div>)}{busy&&<div className="thinking" role="status"><span/><span/><span/> Connecting the dots…</div>}{error&&<div className="chat-error" role="alert">{error}{retry&&<button onClick={()=>send(retry)} disabled={busy}>Try again ↗</button>}</div>}{configured===false&&<div className="chat-offline"><p>The project pages and resume are available while the AI connection is being set up.</p><a href="#projects" onClick={close}>Explore projects ↗</a><a href={`mailto:${profile.email}`}>Email Naveen ↗</a></div>}<div ref={end}/></div>
      <div className="chat-suggestions">{(messages.length>1?followups:starters).map(s=><button key={s} disabled={busy||configured!==true} onClick={()=>send(s)}>{s} ↗</button>)}</div>
      <form className="chat-form" onSubmit={e=>{e.preventDefault();send(input);}}><label className="sr-only" htmlFor="chat-input">Your question</label><input id="chat-input" ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask a question or follow up…" maxLength={1800}/><button aria-label="Send question" disabled={busy||!input.trim()||configured!==true}>↑</button></form><div className="chat-note">AI may make mistakes · When connected, messages go to our AI provider.</div>
    </section>}</>;
}
