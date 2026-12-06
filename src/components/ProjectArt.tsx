export default function ProjectArt({ id }: { id: string }) {
  return <div className={`project-art art-${id}`} aria-hidden="true">
    <div className="art-grain" />
    {id === 'pdf' ? <div className="paper-scene"><div className="paper back-paper" /><div className="paper"><span className="paper-label">DOCUMENT / 01</span><strong>Good questions.<br />Grounded answers.</strong><i /><i /><i /><div className="paper-chip">↗ Find the meaning</div></div><div className="answer-bubble">A little clarity. ✦</div></div>
    : id === 'interview' ? <div className="interview-scene"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="voice-core">{[18,34,55,29,66,43,24,48,19].map((height,i)=><i key={i} style={{height}} />)}</div><span className="art-caption">THINK. SPEAK. REFINE.</span><span className="tiny-tag">A feedback loop, for you ↗</span></div>
    : <div className="dashboard-art"><div className="dash-heading"><span>skylark<span className="dot">.</span></span><span>↗</span></div><div className="dash-line"/><div className="dash-label">A clearer view of the big picture</div><div className="bars">{[34,51,40,67,59,81,93].map((height,i)=><i key={i} style={{height:`${height}%`}} />)}</div><div className="dash-bottom"><span>DATA → INSIGHT</span><span>✳</span></div></div>}
  </div>;
}
