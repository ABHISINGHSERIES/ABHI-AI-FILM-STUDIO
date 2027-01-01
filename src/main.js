import './style.css';
import { researchDeskView, loadResearchDesk } from './research.js';

const nav = ['Overview','Projects','Script room','Storyboard','Visual assets','Voice-over','Edit & export','Research desk','Settings'];
const starter = [
 {id:1,title:'Petrol vs Electric Cars',topic:'Technology · India',status:'In progress',script:'What if the biggest change on our roads is not a new engine, but the way we think about energy? Today, we compare petrol and electric cars across cost, convenience, infrastructure and the environment.'},
 {id:2,title:'How Google Maps Knows Everything',topic:'Technology · Explainer',status:'Draft',script:''},
 {id:3,title:'The Mystery of Antarctica',topic:'Nature · Documentary',status:'Idea',script:''}
];
let projects = JSON.parse(localStorage.getItem('abhi-film-projects') || 'null') || starter;
let page = 'Overview', selected = 1;
const app = document.querySelector('#app');
const save = () => localStorage.setItem('abhi-film-projects', JSON.stringify(projects));
const current = () => projects.find(p=>p.id===selected) || projects[0];
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
 const p=current();
 app.innerHTML = `<aside><div class="brand"><span>A</span><div><b>ABHI AI</b><small>FILM STUDIO</small></div></div><div class="workspace">WORKSPACE <small>ABHI SINGH SERIES</small></div><nav>${nav.map(n=>`<button data-nav="${n}" class="${page===n?'active':''}">${n}</button>`).join('')}</nav><footer>Free-first workflow<small>Local tools · Open source</small></footer></aside>
 <main><header><span>Studio / ${page}</span><button class="ghost" id="new">＋ New project</button></header><section class="content" id="content">${view(p)}</section></main>`;
 document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{page=b.dataset.nav;render()});
 document.querySelector('#new').onclick=create;
 wire(p);
 if(page==='Research desk') loadResearchDesk(idea=>{
  const title=String(idea.title||'Untitled idea').slice(0,140);
  const id=Math.max(0,...projects.map(project=>project.id))+1;
  projects.unshift({id,title,topic:'Research desk · Agent Reach',status:'Idea',script:String(idea.script||'')});
  selected=id;save();page='Script room';render();
 });
}
function view(p){
 const heading=(eyebrow,title,sub)=>`<div class="heading"><small>${eyebrow}</small><h1>${title}</h1><p>${sub}</p></div>`;
 if(page==='Overview') return heading('YOUR CREATIVE WORKSPACE','Make documentaries that move people.','Research, write, direct, narrate and assemble your next film in one place.')+`<div class="hero"><small>ABHI SINGH SERIES · PRODUCTION DESK</small><h2>From a strong idea<br>to a finished film.</h2><p>A structured production workflow for research-led Hindi and English videos.</p><button id="continue">Continue latest project →</button></div><div class="stats"><div><small>PROJECTS</small><b>${projects.length}</b></div><div><small>PRODUCTION STAGES</small><b>08</b></div><div><small>EXPORT TARGET</small><b>1080p</b></div></div><h2>Recent projects</h2><div class="cards">${projects.map(projectCard).join('')}</div><div class="notice">Prototype status: AI generation, cloud sync, media sourcing and rendering are not connected yet.</div>`;
 if(page==='Projects') return heading('LIBRARY','Your films','Every idea, script and production in one workspace.')+`<div class="cards">${projects.map(projectCard).join('')}</div>`;
 if(page==='Script room') return heading('STAGE 02 · WRITING','Script room',`Develop narration for “${esc(p.title)}”.`)+`<div class="panel"><label>Project title<input id="title" value="${esc(p.title)}"></label><label>Documentary script<textarea id="script" placeholder="Write your hook and narration...">${esc(p.script)}</textarea></label><div class="actions"><small id="words"></small><button id="save">Save script</button></div></div><div class="notice">AI script generation is not connected. This editor saves locally in this browser.</div>`;
 if(page==='Storyboard') return heading('STAGE 03 · DIRECTION','Storyboard & shot list','Plan scenes before sourcing footage.')+`<div class="panel"><h3>Scene 01 · The hook</h3><p>Visual: cinematic montage of the subject, close-ups and a clear question.</p><p>Voice-over: Establish the central question in the first 10 seconds.</p><h3>Scene 02 · Context</h3><p>Visual: map, archival images or labelled motion graphics.</p><p>Voice-over: Explain why the topic matters.</p><h3>Scene 03 · Evidence</h3><p>Visual: charts, comparisons and cited source material.</p></div><div class="notice">Scene editor and automated storyboard generation are planned for the next build.</div>`;
 if(page==='Visual assets') return heading('STAGE 04 · VISUALS','Visual asset desk','Plan footage, maps, charts and motion graphics.')+`<div class="cards"><article class="panel"><h3>Stock footage</h3><p>Provider integration pending. Only use media with verified usage rights.</p></article><article class="panel"><h3>Maps & data</h3><p>Build evidence-led maps, charts and labelled comparisons.</p></article><article class="panel"><h3>Motion graphics</h3><p>Titles, callouts, transitions and explainers.</p></article></div>`;
 if(page==='Voice-over') return heading('STAGE 05 · NARRATION','Voice-over studio','Prepare clear Hindi and English narration.')+`<div class="panel"><h3>Voice engine</h3><p>Hindi TTS integration: pending</p><p>Voice selection, pronunciation dictionary and audio preview will be added after engine tests.</p></div>`;
 if(page==='Edit & export') return heading('STAGE 06 · POST-PRODUCTION','Edit & export','Prepare a YouTube-ready documentary.')+`<div class="panel"><h3>Export profile</h3><p>1920 × 1080 · 16:9 · 30 FPS target</p><p>FFmpeg render worker: not connected</p><button disabled>Render video — integration pending</button></div>`;
 if(page==='Research desk') return heading('STAGE 01 · RESEARCH','Research desk','Bring source-backed ideas from the daily multi-platform research pipeline into your film workspace.')+researchDeskView();
 return heading('STUDIO SETTINGS','Integrations & settings','Connection status is explicit; no integration is marked live without a successful test.')+`<div class="panel"><p>Gemini script generation <b class="pending">Not connected</b></p><p>YouTube research API <b class="pending">Not connected</b></p><p>Hindi voice engine <b class="pending">Not connected</b></p><p>Media provider <b class="pending">Not connected</b></p><p>Render worker <b class="pending">Not connected</b></p><div class="notice">Store credentials in hosting environment variables. Never place API keys in source code or commit them to Git.</div></div>`;
}
function projectCard(p){return `<button class="project" data-project="${p.id}"><small>${esc(p.topic)}</small><h3>${esc(p.title)}</h3><span>${esc(p.status)}</span></button>`}
function wire(p){
 document.querySelectorAll('[data-project]').forEach(b=>b.onclick=()=>{selected=+b.dataset.project;page='Script room';render()});
 const c=document.querySelector('#continue');if(c)c.onclick=()=>{page='Script room';render()};
 const ta=document.querySelector('#script');if(ta){const wc=()=>document.querySelector('#words').textContent=(ta.value.trim().match(/\S+/g)||[]).length+' words';wc();ta.oninput=wc;document.querySelector('#save').onclick=()=>{p.title=document.querySelector('#title').value;p.script=ta.value;save();toast('Script saved locally');render()}}
}
function create(){const title=prompt('Enter your film title:');if(!title?.trim())return;const id=Math.max(0,...projects.map(p=>p.id))+1;projects.unshift({id,title:title.trim(),topic:'New documentary',status:'Idea',script:''});selected=id;save();page='Script room';render()}
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),1800)}
render();
