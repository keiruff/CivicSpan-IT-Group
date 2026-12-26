'use client'
import {useState} from 'react'
import Link from 'next/link'

const routes=[
 ['ProjectWise & engineering support','/topics/projectwise'],
 ['Microsoft 365 & IT services','/services'],
 ['Equipment & deployment quotes','/hardware-quote'],
 ['Government contracting & teaming','/capabilities'],
 ['Shop technology & website packages','/products'],
 ['Student Innovators','/workforce-development'],
 ['Talk to CivicSpan','/contact']
]
const checks=[
 ['Access','Do all staff accounts require multifactor authentication?','Review sign-in requirements and plan enrollment for uncovered accounts.'],
 ['Access','Do you remove access when someone leaves or changes roles?','Assign a departure checklist to HR and IT and verify completion.'],
 ['Access','Do you review who has administrator rights?','Compare admin roles with current job responsibilities.'],
 ['Recovery','Have you successfully restored a file from backup in the past 90 days?','Schedule a test restore to a separate folder and document the result.'],
 ['Recovery','Can your team find an outage plan if email is down?','Keep an offline copy of the escalation contacts and recovery steps.'],
 ['Devices','Do you know who holds each company device?','Record each device, its assigned user and the last verification date.'],
 ['Devices','Does someone follow up on failed software updates?','Assign an owner to review update failures weekly.'],
 ['Devices','Can you confirm encryption on company laptops?','Check encryption coverage and verify authorized recovery procedures.'],
 ['Operations','Are external sharing links reviewed regularly?','Ask site owners to review guest access and link expiration.'],
 ['Operations','Do you have written instructions for setting up a new employee?','Document required applications, access approvals and equipment handoff.'],
 ['Operations','Can staff identify where to report a suspicious message?','Publish a reporting channel and walk staff through an example.'],
 ['Recovery','Does every critical system have a backup contact?','Name a second contact for each critical system and confirm coverage.']
]
export default function HealthCheck(){
 const [answers,set]=useState<number[]>([])
 const [open,show]=useState(false)
 const n=answers.length, q=checks[n], yes=answers.filter(v=>v===1).length
 return <div className="csGuide">
 <style>{`
 .csGuide{color:white;max-width:1200px;margin:auto;padding:clamp(32px,6vw,88px) 5%;scroll-margin-top:110px}
 .csGuide .introGrid{display:grid;grid-template-columns:1.25fr 1fr;gap:7%;align-items:center}
 .csGuide h1{font-size:clamp(36px,4.5vw,64px);letter-spacing:-.04em;font-weight:800;line-height:1.06;margin:18px 0}
 .csGuide p{line-height:1.65;color:#e2e8f0;margin-bottom:16px}
 .csGuide .label{font-size:13px;letter-spacing:.09em;text-transform:uppercase;color:#22c55e;font-weight:bold}
 .csGuide .way{display:flex;justify-content:space-between;gap:12px;padding:15px 0;border-bottom:1px solid #334155;align-items:center;font-weight:600}
 .csGuide .way:hover,.csGuide .arrow{color:#22c55e}
 .csGuide button,.csGuide .action{display:inline-flex;align-items:center;justify-content:center;min-height:48px;border-radius:8px;font-weight:bold;padding:12px 18px;border:1px solid #22c55e;cursor:pointer}
 .csGuide .action,.csGuide button:hover{background:#22c55e;color:#0f172a}
 .csGuide .controls{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}
 .csGuide h2{font-size:clamp(24px,3vw,36px);font-weight:bold;line-height:1.2;margin:12px 0 20px}
 .csGuide .quiz{margin-top:40px;border-top:1px solid #22c55e;padding:30px 0;scroll-margin-top:110px}
 .csGuide li{padding:12px 0;border-bottom:1px solid #334155}
 @media(max-width:840px){.csGuide .introGrid{grid-template-columns:minmax(0,1fr);gap:36px}.csGuide .controls>*{width:100%}}
 `}</style>
 <div className="introGrid"><div>
 <div className="label">Fredericksburg, VA · SWaM certified</div>
 <h1>IT support for the teams building America’s infrastructure</h1>
 <p>CivicSpan helps engineering firms, government contractors and public agencies manage Bentley ProjectWise, Microsoft 365, cloud systems and workstation deployments.</p>
 <div className="controls"><button className="action" aria-expanded={open} onClick={()=>{show(true);requestAnimationFrame(()=>document.getElementById('it-check')?.focus())}}>Free IT health check →</button>
 <Link className="text-primary" href="/hardware-quote" style={{padding:'12px 0',fontWeight:700}}>Request a procurement quote</Link></div>
 </div><nav aria-label="Choose a CivicSpan service"><h2>How can we help?</h2>{routes.map(([title,url])=><Link className="way" key={url} href={url}>{title}<span className="arrow" aria-hidden>↗</span></Link>)}</nav></div>
 {open&&<section id="it-check" tabIndex={-1} className="quiz" aria-label="IT health check">
 <p>12 questions · No sign-in. Answers stay on this page. This self-check measures reported practices and cannot certify security.</p>
 <div aria-live="polite">{q?<><div className="label">{q[0]} · Question {n+1} of 12</div><h2>{q[1]}</h2></>:<><div className="label">Your IT health check</div><h2>{yes} of 12 practices confirmed ({Math.round(yes/12*100)}%)</h2>
 <p>Each Yes earns one point. Review missing practices first, then verify anything uncertain.</p>
 {yes===12?<p>Keep a dated record and repeat this check next quarter.</p>:<ul>{[0,2].map(v=>checks.map(([area,,task],i)=>answers[i]===v?<li key={task}><strong>{area} · {v===0?'Action':'Verify'}</strong> — {task}</li>:null))}</ul>}
 <div className="controls"><Link href="/contact" className="action">Discuss your results</Link><button onClick={()=>window.print()}>Print or save PDF</button></div></>}</div>
 <div className="controls">{q&&['No','Yes','Not sure'].map((a,i)=><button key={a} onClick={()=>set([...answers,i])}>{a}</button>)}
 {n>0&&<button onClick={()=>set(answers.slice(0,-1))}>Back</button>}{n>0&&<button onClick={()=>set([])}>Start over</button>}<button onClick={()=>show(false)}>Close</button></div>
 </section>}</div>
}