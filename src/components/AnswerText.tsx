import type { ReactNode } from 'react';

// A deliberately small Markdown renderer: no raw HTML or executable markup.
function inline(text:string,onAnchor:()=>void):ReactNode[]{
  return text.split(/(\[[^\]\n]+\]\([^\s)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g).map((part,i)=>{
    if(part.startsWith('**')&&part.endsWith('**'))return <strong key={i}>{part.slice(2,-2)}</strong>;
    if(part.startsWith('`')&&part.endsWith('`'))return <code key={i}>{part.slice(1,-1)}</code>;
    const match=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);if(!match)return part;
    const [,label,url]=match;if(!/^(https:\/\/|mailto:|\/(?!\/)|#)/i.test(url))return label;
    return <a key={i} href={url} target={url.startsWith('https:')?'_blank':undefined} rel="noreferrer" onClick={()=>{if(url.startsWith('#'))onAnchor();}}>{label}</a>;
  });
}
export default function AnswerText({text,onAnchor}:{text:string;onAnchor:()=>void}){
  const lines=text.replace(/\r/g,'').split('\n');const blocks:ReactNode[]=[];let i=0;
  while(i<lines.length){
    const line=lines[i].trim();if(!line){i++;continue;}
    // Models sometimes return tables despite instructions. Stack their rows as
    // evidence cards instead of overflowing the narrow chat with raw pipes.
    if(line.startsWith('|')&&line.endsWith('|')){
      const start=i;const rows:string[][]=[];
      while(i<lines.length&&lines[i].trim().startsWith('|')){rows.push(lines[i].trim().replace(/^\||\|$/g,'').split('|').map(cell=>cell.trim()));i++;}
      const data=rows.filter(row=>!row.every(cell=>/^:?-{2,}:?$/.test(cell)));
      if(rows.length>1&&rows[1].every(cell=>/^:?-{2,}:?$/.test(cell)))data.shift();
      blocks.push(<dl className="answer-evidence" key={start}>{data.map((row,r)=><div key={r}><dt>{inline(row[0]||'Evidence',onAnchor)}</dt><dd>{inline(row.slice(1).join(' · '),onAnchor)}</dd></div>)}</dl>);continue;
    }
    if(/^#{1,6}\s/.test(line)){blocks.push(<h4 key={i}>{inline(line.replace(/^#{1,6}\s+/,''),onAnchor)}</h4>);i++;continue;}
    if(/^\*\*[^*]+\*\*:?$/.test(line)){blocks.push(<h4 key={i}>{line.replace(/\*\*/g,'').replace(/:$/,'')}</h4>);i++;continue;}
    if(/^([-*•]\s+|\d+[.)]\s+)/.test(line)){
      const ordered=/^\d/.test(line);const start=i;const items:ReactNode[]=[];
      const pattern=ordered?/^\d+[.)]\s+/:/^[-*•]\s+/;
      while(i<lines.length&&pattern.test(lines[i].trim())){items.push(<li key={i}>{inline(lines[i].trim().replace(pattern,''),onAnchor)}</li>);i++;}
      blocks.push(ordered?<ol key={start}>{items}</ol>:<ul key={start}>{items}</ul>);continue;
    }
    const start=i;const paragraph=[line];i++;
    while(i<lines.length&&lines[i].trim()&&!/^(\||#{1,6}\s|[-*•]\s|\d+[.)]\s|\*\*[^*]+\*\*:?$)/.test(lines[i].trim())){paragraph.push(lines[i].trim());i++;}
    blocks.push(<p key={start}>{inline(paragraph.join(' '),onAnchor)}</p>);
  }
  return <div className="answer-content">{blocks}</div>;
}
