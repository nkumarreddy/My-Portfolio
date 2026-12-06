import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import AnswerText from './AnswerText';
import { readChatStream } from '../chatStream';
type Message={role:'user'|'assistant';text:string;incomplete?:boolean};
const greeting:Message={role:'assistant',text:'Hi, I’m Naveen’s AI portfolio guide. Ask about a project, then follow up with how it works, what it solves, or its limitations.'};
const starters=['What does Skylark solve?','How does Chat with PDF work?','Why consider Naveen for an AI/backend role?'];
const followups=['Why was it built?','How does it work technically?','What are its limitations?'];
export default function ChatPanel({open,onClose,onOpen}:{open:boolean;onClose:()=>void;onOpen:()=>void}){
  const [input,setInput]=useState('');const [messages,setMessages]=useState<Message[]>([greeting]);const [busy,setBusy]=useState(false);
  const [configured,setConfigured]=useState<boolean|null>(null);const [error,setError]=useState('');const [retry,setRetry]=useState('');
  const panel=useRef<HTMLElement>(null);const inputRef=useRef<HTMLInputElement>(null);const transcript=useRef<HTMLDivElement>(null);const scrollPosition=useRef(0);const launcher=useRef<HTMLButtonElement>(null);const request=useRef<AbortController|null>(null);const sending=useRef(false);
  useEffect(()=>()=>request.current?.abort(),[]);
  useEffect(()=>{if(!open)return;inputRef.current?.focus({preventScroll:true});const abort=new AbortController();fetch('/api/chat',{signal:abort.signal}).then(r=>{if(!r.ok)throw new Error();return r.json();}).then(data=>setConfigured(data.configured===true)).catch(()=>{if(!abort.signal.aborted)setConfigured(false);});return()=>abort.abort();},[open]);
  useEffect(()=>{
    if(!open||!panel.current||!transcript.current)return;
    const surface=panel.current, log=transcript.current;
    log.scrollTop=scrollPosition.current;
    // A non-passive listener contains wheel input even over the header/composer
    // and when the transcript is too short to have its own scrollbar.
    const wheel=(event:WheelEvent)=>{
      if(event.ctrlKey)return;
      event.preventDefault();
      log.scrollTop+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?log.clientHeight:1);
    };
    let touchY=0;
    const touchStart=(event:TouchEvent)=>{touchY=event.touches[0]?.clientY??0;};
    const touchMove=(event:TouchEvent)=>{
      if(event.touches.length!==1)return;
      const y=event.touches[0].clientY;
      event.preventDefault();log.scrollTop+=touchY-y;touchY=y;
    };
    surface.addEventListener('wheel',wheel,{passive:false});
    surface.addEventListener('touchstart',touchStart,{passive:true});
    surface.addEventListener('touchmove',touchMove,{passive:false});
    return()=>{surface.removeEventListener('wheel',wheel);surface.removeEventListener('touchstart',touchStart);surface.removeEventListener('touchmove',touchMove);};
  },[open]);
  function close(){onClose();requestAnimationFrame(()=>launcher.current?.focus({preventScroll:true}));}
  async function send(value:string){
    const question=value.trim();if(!question||sending.current)return;
    if(configured===false){setError('The AI guide is not connected yet. Explore the project details or email Naveen for now.');return;}
    const history=[...messages.slice(1).filter(m=>!m.incomplete).slice(-24),{role:'user' as const,text:question}];
    if(history.reduce((sum,m)=>sum+m.text.length,0)>23000){setError('This conversation is getting long. Start a new chat to continue.');return;}
    const previous=messages.filter(m=>!m.incomplete);setMessages([...previous,{role:'user',text:question},{role:'assistant',text:''}]);setInput('');setError('');setRetry('');setBusy(true);sending.current=true;
    const abort=new AbortController();request.current=abort;const timer=setTimeout(()=>abort.abort(),35000);
    let answer='';
    try{
      const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({stream:true,messages:history.map(m=>({role:m.role,content:m.text}))}),signal:abort.signal});
      await readChatStream(response,delta=>{
        answer+=delta;
        setMessages(old=>[...old.slice(0,-1),{role:'assistant',text:answer}]);
      });
      setConfigured(true);
    }
    catch(err){
      // Keep any partial response visible, but omit the incomplete turn from
      // future provider history. Retry replaces it instead of duplicating it.
      setMessages(answer?[...previous,{role:'user',text:question,incomplete:true},{role:'assistant',text:answer,incomplete:true}]:previous);
      setRetry(question);setInput(question);
      setError(err instanceof Error&&err.name!=='AbortError'?err.message:'The request timed out. Please try again.');
    }
    finally{clearTimeout(timer);sending.current=false;setBusy(false);request.current=null;}

  }
  function clear(){if(busy)return;scrollPosition.current=0;if(transcript.current)transcript.current.scrollTop=0;setMessages([greeting]);setInput('');setError('');setRetry('');inputRef.current?.focus({preventScroll:true});}
  return <><button className="chat-launcher" ref={launcher} onClick={open?close:onOpen} aria-expanded={open} aria-controls="portfolio-chat"><span>✦</span> Ask about me <span className="online-dot"/></button>
    {open&&<section id="portfolio-chat" ref={panel} className="chat-panel" role="dialog" aria-label="Ask about Naveen" onKeyDown={e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const nodes=panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled),a,input:not(:disabled)');if(!nodes?.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}}>
      <header className="chat-head"><div className="chat-avatar">✦</div><div><strong>A little more about me</strong><small>{configured===true?'AI guide · follow-ups welcome':configured===false?'AI guide · not connected yet':'Checking connection…'}</small></div><button className="icon-button" aria-label="Close chat" onClick={close}>×</button></header>
      <div className="chat-toolbar"><span>Projects. Process. Possibilities.</span><button onClick={clear} disabled={busy}>New chat ↺</button></div>
      <div className="chat-messages" ref={transcript} onScroll={e=>{scrollPosition.current=e.currentTarget.scrollTop;}} role="log" aria-live="polite" aria-busy={busy} aria-relevant="additions text">{messages.map((m,i)=><div key={i} className={`message ${m.role} ${busy&&i===messages.length-1?'is-streaming':''}`} hidden={!m.text}><AnswerText text={m.text} onAnchor={close}/></div>)}{busy&&<div className="thinking" role="status"><span/><span/><span/> {messages.at(-1)?.text?'Writing reply…':'Connecting the dots…'}</div>}{error&&<div className="chat-error" role="alert">{error}{retry&&<button onClick={()=>send(retry)} disabled={busy}>Try again ↗</button>}</div>}{configured===false&&<div className="chat-offline"><p>The project pages and resume are available while the AI connection is being set up.</p><a href="#projects" onClick={close}>Explore projects ↗</a><a href={`mailto:${profile.email}`}>Email Naveen ↗</a></div>}</div>
      <div className="chat-suggestions">{(messages.length>1?followups:starters).map(s=><button key={s} disabled={busy||configured!==true} onClick={()=>send(s)}>{s} ↗</button>)}</div>
      <form className="chat-form" onSubmit={e=>{e.preventDefault();send(input);}}><label className="sr-only" htmlFor="chat-input">Your question</label><input id="chat-input" ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask a question or follow up…" maxLength={1800}/><button aria-label="Send question" disabled={busy||!input.trim()||configured!==true}>↑</button></form><div className="chat-note">AI may make mistakes · When connected, messages go to our AI provider.</div>
    </section>}</>;
}
