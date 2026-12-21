const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
const menu=q('#chapter-menu'), menuBtn=q('#menu-button');
function closeMenu(){menu.hidden=true;menuBtn.setAttribute('aria-expanded','false')}
menuBtn.addEventListener('click',()=>{menu.hidden=!menu.hidden;menuBtn.setAttribute('aria-expanded',String(!menu.hidden))});
qa('#chapter-menu a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!menuBtn.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const chapters=qa('.chapter');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;q('#progress').style.width=(max>0?Math.min(100,100*scrollY/max):0)+'%';let current=chapters[0];for(const c of chapters)if(c.getBoundingClientRect().top<=innerHeight*.45)current=c;qa('#chapter-menu a').forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.body.classList.add('reveal-ready');const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}})},{threshold:.08});chapters.forEach(c=>obs.observe(c))}
for(let i=0;i<46;i++)q('#applicant-dots').append(document.createElement('i'));
const affirmations={Courage:'I will move forward even when the outcome is uncertain.',Growth:'I will make room to learn, evolve, and begin again.',Purpose:'I will build a life aligned with what matters most.',Freedom:'I will choose the future I want to create.'};
let selectedWord='';
qa('[data-word]').forEach(btn=>{btn.setAttribute('aria-pressed','false');btn.addEventListener('click',()=>{selectedWord=btn.dataset.word;qa('[data-word]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));q('#word-result').hidden=false;q('#copy-word').textContent='Copy my affirmation';q('#word-display').textContent=selectedWord;q('#word-message').textContent=affirmations[selectedWord]})});
async function copy(text){if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return}const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const okay=document.execCommand('copy');t.remove();if(!okay)throw Error('Copy unavailable')}
q('#copy-word').addEventListener('click',async()=>{try{await copy('My word for 2027: '+selectedWord+'. '+affirmations[selectedWord]);q('#copy-word').textContent='Copied!'}catch{q('#copy-word').textContent='Copy unavailable — select the text above'}})
q('#share-site').addEventListener('click',async()=>{const url=location.origin+"/year-in-review";try{if(navigator.share){await navigator.share({title:document.title,text:'The year I bet on myself — a 2026 year in review.',url});return}await copy(url);q('#share-status').textContent='Story link copied.'}catch(e){if(e.name!=='AbortError')q('#share-status').textContent='Share this address: '+url}})
const slides=[
['A TURNING POINT · AUGUST','Life looks a little <em>different now.</em>','August marked the end of my time at VDOT. It wasn't how I had envisioned my year unfolding. I didn't choose the circumstances. I chose how to move forward.','threshold'],
['THE FOUNDER · MAY','I started my <em>own IT company.</em>','In May, I started CivicSpan to serve businesses, engineering firms and government agencies.','founder'],
['THE BUILDER','Ideas became <em>real things.</em>','I built software, created IT guides and entered AI competitions to challenge myself.','builder'],
['THE SCHOLAR · FALL','Never too late to <em>learn.</em>','At 43, I went back to college. I still have things I want to learn.','scholar'],
['THE MENTOR','Open a door. <em>Hold it open.</em>','46 applicants expressed interest in the spring internship program I designed.','mentor'],
['THE ROOTS · DECEMBER','One Ancestry hint. <em>Hundreds of years of history.</em>','An Ancestry.com hint suggested Pocahontas could be my 11th great-grandmother. I wanted to find out if it was true, and that led me to create Blood Remembers.','roots'],
['THE LEGACY · 2027','I’m just getting <em>started.</em>','I want to grow my business, continue school, work with my interns and keep researching my family.','future']
];
let idx=0;const film=q('#film');
function renderFilm(){const slide=slides[idx];q('#film-kicker').textContent=slide[0];q('#film-title').innerHTML=slide[1];q('#film-copy').textContent=slide[2];q('#film-count').textContent=(idx+1)+' of '+slides.length;q('#film-prev').disabled=idx===0;q('#film-next').textContent=idx===slides.length-1?'Finish':'Next';q('#film-chapter').href='#'+slide[3];q('#film-progress').replaceChildren(...slides.map((_,i)=>{const bar=document.createElement('i');if(i<=idx)bar.className='active';return bar}))}
q('#open-film').addEventListener('click',()=>{idx=0;renderFilm();film.showModal();q('#close-film').focus()});
q('#close-film').addEventListener('click',()=>film.close());q('#film-prev').addEventListener('click',()=>{if(idx>0){idx--;renderFilm()}});q('#film-next').addEventListener('click',()=>{if(idx<slides.length-1){idx++;renderFilm()}else film.close()});
q('#film-chapter').addEventListener('click',()=>film.close());
film.addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&idx<slides.length-1){e.preventDefault();idx++;renderFilm()}if(e.key==='ArrowLeft'&&idx>0){e.preventDefault();idx--;renderFilm()}});
