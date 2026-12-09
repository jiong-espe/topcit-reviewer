/* ---------- shared helpers ---------- */
const fmt=ms=>{ms=Math.max(0,ms);const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return `${h}:${String(m).padStart(2,"0")}:${String(x).padStart(2,"0")}`};
const curQ=()=>BANK[QI[S.ids[S.cur]]];
const isLocked=q=>S.review||S.done||(S.mode==="drill"&&S.chk[q.id]);
const typeLabel=q=>q.parts?"Multi-part":TYPES[q.type];
const qPts=q=>parts(q).reduce((a,p)=>a+p.pts,0);
const inPractice=()=>!!document.getElementById("pmain");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function topicChip(q){const t=TOP[q.t];return t.recalled?`<span class="chip rec">Recalled topic: ${esc(t.name)}</span>`:`<span class="chip brn">Mind-map branch: ${esc(t.name)}</span>`}
const brChip=q=>q.br&&q.br!=="Essay"?`<span class="chip">${esc(q.br)}</span>`:"";
function mountAll(root){(root||document).querySelectorAll(".cv").forEach(el=>{if(!el.dataset.mounted){el.dataset.mounted="1";mountCanvas(el)}})}

/* ---------- mind map drawing ---------- */
function wrapWords(t,max){const out=[];let line="";for(const w of String(t).split(" ")){if((line+" "+w).trim().length>max&&line){out.push(line);line=w}else line=(line+" "+w).trim()}if(line)out.push(line);return out}
function mindMap(rootLabel,kids,opts){
  opts=opts||{};
  const rowH=24,gap=14,top=18;
  let y=top;
  const blocks=kids.map(k=>{const tl=wrapWords(k.label,26);const n=Math.max(1,k.sub.length);const h=Math.max(n*rowH,tl.length*17+14);const b={k,tl,y0:y,h};y+=h+gap;return b});
  const H=Math.max(y-gap+top,120),W=900;
  const rw=170,tx=250,tw=212,bx=500;
  const rl=wrapWords(rootLabel,20),rh=rl.length*18+22,ry=H/2;
  let s=`<rect x="14" y="${ry-rh/2}" width="${rw}" height="${rh}" rx="10" class="mm-root"/>`+rl.map((l,i)=>`<text x="${14+rw/2}" y="${ry-(rl.length-1)*9+i*18+5}" text-anchor="middle" class="mm-rt">${esc(l)}</text>`).join("");
  for(const b of blocks){
    const cy=b.y0+b.h/2,k=b.k;
    s+=`<path d="M${14+rw},${ry} C${tx-40},${ry} ${tx-60},${cy} ${tx},${cy}" class="mm-ln"/>`;
    const th=b.tl.length*17+12;
    s+=`<g class="mm-t${k.recalled?" rec":" br"}${k.on?" on":""}"${k.id?` data-act="ptopic" data-id="${k.id}" role="button" tabindex="0"`:""}><rect x="${tx}" y="${cy-th/2}" width="${tw}" height="${th}" rx="8"/>${b.tl.map((l,i)=>`<text x="${tx+12}" y="${cy-(b.tl.length-1)*8.5+i*17+4.5}">${esc(l)}</text>`).join("")}</g>`;
    const n=k.sub.length;
    k.sub.forEach((leaf,i)=>{const ly=b.y0+(b.h-n*rowH)/2+i*rowH+rowH/2;
      s+=`<path d="M${tx+tw},${cy} C${bx-30},${cy} ${bx-40},${ly} ${bx},${ly}" class="mm-ln thin"/><circle cx="${bx+4}" cy="${ly}" r="3.5" class="mm-dot"/><text x="${bx+14}" y="${ly+4.5}" class="mm-leaf">${esc(leaf)}</text>`});
  }
  return `<div class="scroll mmwrap"><svg class="mm" viewBox="0 0 ${W} ${H}" style="max-width:${W}px">${s}</svg></div>`;
}

/* ---------- start page ---------- */
function renderStart(){
  clearInterval(timer);app.className="";
  const resume=S&&!S.done;
  const hist=H.slice(-8).reverse();
  const checked=Object.keys(PR.chk).length;
  app.innerHTML=`<div class="startwrap"><section class="hero"><div class="brand"><span class="logo">T</span><span>TOPCIT Mock Exam</span></div>
  <h1>Practice on a screen that works like the real TOPCIT</h1>
  <p class="lead">${BANK.length} questions grown from the topics examinees remembered after TOPCIT 2026, laid out as a mind map. A full mock draws a fresh 75 each time: 150 minutes, scored out of 1,000, one essay per module. These are practice questions, not the actual exam items.</p>
  <div class="credits"><div class="fbl">Made by</div><div class="team">TEAM ASTROPHAGE</div><div class="hint">BSIT, Saint Louis University SAMCIS</div><ul>${["Clarenz William P. Balagot","Jeamal T. Cruz","Anjelo C. Esperanzate","Alyson Gabriel A. Flores","Jan Lawrenz E. Quiambao","Kristelle Maye M. Tenorio"].map(n=>`<li>${n}</li>`).join("")}</ul></div>
  <form class="startform" id="startform">
   <label class="pl" for="exName">Examinee name</label><input class="inp" id="exName" maxlength="40" autocomplete="name" value="${esc(S&&S.name||"")}" placeholder="e.g. Juan Dela Cruz">
   <fieldset class="modes"><legend class="pl">Mode</legend>
    <label class="mode"><input type="radio" name="mode" value="full" checked><span><b>Full mock exam</b><small>A fresh, balanced 75 questions, timed 150 minutes. Answers appear only after you submit.</small></span></label>
    <label class="mode"><input type="radio" name="mode" value="practice"><span><b>Practice mode</b><small>Study topic by topic: summary, talking points, key notes, questions with answers, and connections.${checked?` You've checked ${checked} of ${BANK.length}.`:""}</small></span></label>
    <label class="mode"><input type="radio" name="mode" value="drill"><span><b>Module drill</b><small>Every question in one module on the exam screen, untimed, checked as you go.</small></span></label>
   </fieldset>
   <label class="pl" for="exDom">Module (practice and drills)</label><select class="sel" id="exDom">${DOMAINS.map(d=>`<option value="${d.k}"${PR.dom===d.k?" selected":""}>${d.m} · ${esc(d.name)}</option>`).join("")}</select>
   <div class="row"><button class="btn primary big" type="submit">Start</button>${resume?`<button class="btn navy big" type="button" data-act="resume">Resume ${S.mode==="full"?"exam":"drill"} · Q${S.cur+1}${S.mode==="full"?" · "+fmt(S.deadline-Date.now())+" left":""}</button>`:""}</div>
   ${resume?`<p class="hint">Starting a new exam or drill discards the unfinished one. Practice mode doesn't.</p>`:S&&S.done?`<p class="hint"><button class="link" type="button" data-act="lastres">See your last results</button></p>`:""}
  </form></section>
  <section class="info"><h2>Modules</h2><table class="mods"><thead><tr><th>Module</th><th class="num">Bank</th><th>Recalled topics, and branches grown from them</th></tr></thead><tbody>${DOMAINS.map(d=>{const ts=TOPICS.filter(t=>t.d===d.k);return `<tr><td><b>${d.m}</b> ${esc(d.name)}</td><td class="num">${BANK.filter(q=>q.d===d.k).length}</td><td>${ts.map(t=>t.recalled?esc(t.name):`<i>${esc(t.name)}</i>`).join(" · ")}</td></tr>`}).join("")}</tbody></table>
  <p class="hint">Topics in italics are new branches that grow out of the recalled ones.</p>
  <h2>How it is scored</h2><ul class="howl"><li>Multiple choice, short answer, fill-in-the-code, matching, ordering and diagram blanks are marked automatically, with partial credit per blank or item.</li><li>Descriptive answers, essays and diagram drawings are self-checked: you compare with a model answer and tick the rubric.</li><li>Raw points are scaled to 1,000 and shown as a level in 200-point bands. Level 3 starts at 400, the figure usually quoted for TOPCIT.</li><li>Your progress stays in this browser only. Nothing is sent anywhere.</li></ul>
  ${hist.length?`<h2>Your attempts</h2><table class="mods"><thead><tr><th>Date</th><th>Mode</th><th class="num">Score</th><th class="num">Level</th></tr></thead><tbody>${hist.map(h=>`<tr><td>${new Date(h.t).toLocaleString([], {month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}</td><td>${h.mode==="full"?"Full mock":"Drill · "+esc(DOM[h.dom].m)}</td><td class="num">${h.score}${h.pend?"*":""}</td><td class="num">${levelOf(h.score)}</td></tr>`).join("")}</tbody></table>${hist.some(h=>h.pend)?`<p class="hint">* Self-check not finished.</p>`:""}`:""}
  </section></div><div id="modal"></div>`;
  const f=document.getElementById("startform");
  f.addEventListener("submit",ev=>{ev.preventDefault();const mode=f.mode.value,dom=document.getElementById("exDom").value,name=document.getElementById("exName").value.trim()||"Examinee";
    if(mode==="practice"){PR.dom=dom;PR.topic=null;save();renderPractice();return}
    begin(mode,dom,name)});
}

/* ---------- mock generation ---------- */
function buildMock(){
  const quota={SD:19,DM:19,SA:19,IB:18},ids=[];
  const isCv=q=>parts(q).some(p=>p.type==="canvas");
  for(const d of DOMAINS){
    const pool=BANK.filter(q=>q.d===d.k),pick=new Set();
    const essays=pool.filter(q=>q.type==="essay");if(essays.length)pick.add(shuffle(essays)[0].id);
    for(const t of TOPICS.filter(t=>t.d===d.k)){const c=shuffle(pool.filter(q=>q.t===t.id&&q.type!=="essay"&&!isCv(q)));if(c.length)pick.add(c[0].id)}
    let cv=0;
    for(const q of shuffle(pool.filter(q=>!pick.has(q.id)&&q.type!=="essay"))){if(pick.size>=quota[d.k])break;if(isCv(q)){if(cv)continue;cv++}pick.add(q.id)}
    const order=[...pick].sort((a,b)=>{const qa=BANK[QI[a]],qb=BANK[QI[b]];return (qa.type==="essay")-(qb.type==="essay")||TOP[qa.t].i-TOP[qb.t].i||QI[a]-QI[b]});
    ids.push(...order);
  }
  return ids;
}
function begin(mode,dom,name){
  const ids=mode==="full"?buildMock():BANK.filter(q=>q.d===dom).map(q=>q.id);
  S={mode,dom,name,ids,cur:0,part:0,ans:{},flag:{},self:{},chk:{},start:Date.now(),deadline:mode==="full"?Date.now()+FULL_MIN*60000:0,done:false,review:false,end:0};
  save();renderExam();
}

/* ---------- exam view ---------- */
function renderExam(){
  X=S;app.className="full";ui.drawer=false;
  app.innerHTML=`<div class="shell"><header class="top"><button class="btn sm ghost menu" data-act="drawer" aria-label="Question list">☰ Questions</button><div class="brand"><span class="logo">T</span><span class="tt">TOPCIT Mock Exam</span><span class="sub">${S.review?"Review":S.mode==="full"?"Full mock":"Drill · "+esc(DOM[S.dom].m)}</span></div><div class="timer" id="timer"></div><div class="who"><span>${esc(S.name)}</span><span class="sub" id="prog"></span></div></header><aside class="side" id="side"></aside><main class="main" id="main"></main><nav class="rail" aria-label="Modules">${DOMAINS.filter(d=>S.ids.some(id=>BANK[QI[id]].d===d.k)).map(d=>`<button class="rb" data-act="dom" data-d="${d.k}" title="${esc(d.name)}">${d.m}</button>`).join("")}</nav><footer class="foot" id="foot"></footer><div class="scrim" data-act="drawer"></div></div><div id="modal"></div>`;
  side();main();foot();tick();
  clearInterval(timer);if(S.mode==="full"&&!S.done)timer=setInterval(tick,1000);
}
function tick(){
  const el=document.getElementById("timer");if(!el||!S)return;
  if(S.mode!=="full"){el.innerHTML=`<span class="tl">Untimed drill</span>`;return}
  if(S.done){el.innerHTML=`<span class="tl">Time used ${fmt(S.end-S.start)}</span>`;return}
  const left=S.deadline-Date.now(),pct=Math.max(0,Math.min(100,left/(FULL_MIN*60000)*100));
  el.innerHTML=`<span class="tl">Time left</span><span class="tbar"><i style="width:${pct}%"></i><b class="${left<600000?"low":""}">${fmt(left)}</b></span>`;
  if(left<=0)finish(true);
}
function side(){
  const el=document.getElementById("side");if(!el)return;
  const doms=DOMAINS.filter(d=>S.ids.some(id=>BANK[QI[id]].d===d.k));
  let rows="",tbl="";
  for(const d of doms){
    const ids=S.ids.filter(id=>BANK[QI[id]].d===d.k);
    const done=ids.filter(id=>qState(BANK[QI[id]])===2).length;
    rows+=`<div class="grp"><div class="gh"><b>${d.m}</b> ${esc(d.name)}</div><ul>${ids.map(id=>{const q=BANK[QI[id]],n=S.ids.indexOf(id),stt=qState(q);
      let badge="";
      if(S.review||S.done||(S.mode==="drill"&&S.chk[q.id])){const gs=parts(q).map((p,i)=>grade(q,p,i));const self=gs.some(g=>g.pending);const got=gs.reduce((a,g)=>a+g.got,0),max=gs.reduce((a,g)=>a+g.max,0);badge=stt===0?`<span class="bd blank">Blank</span>`:self?`<span class="bd wait">Self-check</span>`:got>=max-1e-6?`<span class="bd ok">Correct</span>`:got>0?`<span class="bd part">Partial</span>`:`<span class="bd bad">Wrong</span>`}
      else badge=stt===2?`<span class="bd ok">Answered</span>`:stt===1?`<span class="bd part">In progress</span>`:"";
      return `<li><button class="qi${n===S.cur?" on":""}" data-act="go" data-n="${n}"><span class="qn">Q${n+1}</span><span class="qt">${q.type==="essay"?"Essay · ":""}${esc(TOP[q.t].name)}</span>${S.flag[q.id]?`<span class="fl" title="Flagged">⚑</span>`:""}${badge}</button></li>`}).join("")}</ul></div>`;
    tbl+=`<tr><td>${d.m}</td><td class="num">${ids.length}</td><td class="num">${done}</td><td class="num">${ids.length-done}</td></tr>`;
  }
  const all=S.ids.filter(id=>qState(BANK[QI[id]])===2).length;
  el.innerHTML=`<div class="tree">${rows}</div><table class="cnt"><thead><tr><th>Module</th><th class="num">Total</th><th class="num">Done</th><th class="num">Left</th></tr></thead><tbody>${tbl}</tbody><tfoot><tr><td>All</td><td class="num">${S.ids.length}</td><td class="num">${all}</td><td class="num">${S.ids.length-all}</td></tr></tfoot></table>`;
  const pr=document.getElementById("prog");if(pr)pr.textContent=`${all} of ${S.ids.length} answered`;
  const on=el.querySelector(".qi.on");if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest"});
}
function main(){
  const el=document.getElementById("main");const q=curQ(),ps=parts(q);
  if(S.part>=ps.length)S.part=0;
  const p=ps[S.part],pi=S.part,locked=isLocked(q),multi=ps.length>1;
  el.innerHTML=`<div class="qwrap"><div class="qhead"><div class="qno"><b>${S.cur+1}</b><span>${qPts(q)} pts</span></div><div class="qmeta"><div class="chips"><span class="chip">${DOM[q.d].m} · ${esc(DOM[q.d].name)}</span><span class="chip">${typeLabel(q)}</span>${topicChip(q)}${brChip(q)}</div><div class="qtext">${q.q}</div></div><button class="flag${S.flag[q.id]?" on":""}" data-act="flag" aria-pressed="${!!S.flag[q.id]}">⚑ ${S.flag[q.id]?"Flagged":"Flag"}</button></div>
  ${stemDia(q,locked)}
  ${multi?`<div class="ptabs" role="tablist">${ps.map((x,i)=>`<button role="tab" class="ptab${i===pi?" on":""}${answered(q,x,i)?" done":""}" data-act="part" data-i="${i}" aria-selected="${i===pi}">Part ${i+1}</button>`).join("")}</div>`:""}
  <div class="abox${multi?" tabbed":""}">${multi?`<div class="pq"><span class="pts">${p.pts} pts</span> ${p.q}</div>`:""}${p.type==="canvas"?`<div data-kind="${esc(p.kind||"")}">${answerArea(q,p,pi,locked)}</div>`:answerArea(q,p,pi,locked)}</div>
  ${locked?feedback(q,p,pi):""}
  ${!locked&&SELF(p.type)?`<p class="hint">${p.type==="canvas"?"Drawings":p.type==="essay"?"Essays":"Written answers"} are self-checked against a model answer after you ${S.mode==="full"?"submit":"check the answer"}.</p>`:""}
  </div>`;
  el.scrollTop=0;ui.cv=null;mountAll(el);
  document.querySelectorAll(".rb").forEach(b=>b.classList.toggle("on",b.dataset.d===q.d));
}
function foot(){
  const el=document.getElementById("foot");const q=curQ(),last=S.cur===S.ids.length-1;
  let right="";
  if(S.review||S.done)right=`<button class="btn red" data-act="results">Back to results</button>`;
  else if(S.mode==="drill")right=`${S.chk[q.id]?"":`<button class="btn primary" data-act="check">Check answer</button>`}<button class="btn red" data-act="submit">End drill</button>`;
  else right=`<button class="btn red" data-act="submit">Submit exam</button>`;
  el.innerHTML=`<div class="fl1"><button class="btn navy" data-act="prev"${S.cur===0?" disabled":""}>◀ Previous</button><span class="pos">Q ${S.cur+1} / ${S.ids.length}</span><button class="btn navy" data-act="next"${last?" disabled":""}>Next ▶</button></div><div class="fl2">${right}</div>`;
}
function go(n){S.cur=Math.max(0,Math.min(S.ids.length-1,n));S.part=0;closeDrawer();save();side();main();foot()}
function closeDrawer(){ui.drawer=false;const sh=document.querySelector(".shell");if(sh)sh.classList.remove("drawer")}

function modal(title,body,btns){
  const el=document.getElementById("modal");if(!el)return;
  if(!title){el.innerHTML="";return}
  el.innerHTML=`<div class="mback"><div class="mbox" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">${title}</h2><div class="mbody">${body}</div><div class="mbtns">${btns.map(b=>`<button class="btn ${b[2]||""}" data-act="${b[1]}"${b[3]?` data-id="${b[3]}"`:""}>${b[0]}</button>`).join("")}</div></div></div>`;
  const f=el.querySelector(".mbtns .btn:last-child");if(f)f.focus();
}
function askSubmit(){
  const un=S.ids.filter(id=>qState(BANK[QI[id]])<2).map(id=>S.ids.indexOf(id)+1);
  const fl=S.ids.filter(id=>S.flag[id]).map(id=>S.ids.indexOf(id)+1);
  modal(S.mode==="full"?"Submit the exam?":"End this drill?",`${un.length?`<p><b>${un.length}</b> question${un.length>1?"s are":" is"} not fully answered: ${un.slice(0,30).map(n=>"Q"+n).join(", ")}${un.length>30?"…":""}</p>`:`<p>All questions are answered.</p>`}${fl.length?`<p>Flagged for review: ${fl.map(n=>"Q"+n).join(", ")}</p>`:""}<p>${S.mode==="full"?"You can't change answers after submitting.":"Unchecked questions will be marked now."}</p>`,[["Keep working","close","ghost"],[S.mode==="full"?"Submit":"End drill","dosubmit","red"]]);
}
function finish(timeUp){
  if(S.done)return;
  X=S;clearInterval(timer);S.done=true;S.end=Date.now();S.review=false;
  const t=tally();H.push({t:S.start,mode:S.mode,dom:S.dom,score:t.score,pend:t.pend});if(H.length>30)H.shift();
  save();renderResults(timeUp);
}
function syncHist(){X=S;const t=tally();const h=H.find(x=>x.t===S.start);if(h){h.score=t.score;h.pend=t.pend}save();return t}

function renderResults(timeUp){
  clearInterval(timer);app.className="";
  const t=syncHist(),lv=levelOf(t.score);
  const selfItems=[];S.ids.forEach(id=>{const q=BANK[QI[id]];parts(q).forEach((p,pi)=>{if(SELF(p.type))selfItems.push([q,p,pi])})});
  const doms=DOMAINS.filter(d=>t.dom[d.k]);
  const tp={};S.ids.forEach(id=>{const q=BANK[QI[id]];parts(q).forEach((p,pi)=>{const g=grade(q,p,pi);if(g.pending)return;const r=tp[q.t]||(tp[q.t]={got:0,max:0});r.got+=g.got;r.max+=g.max})});
  const weak=Object.keys(tp).map(k=>({k,pc:tp[k].got/tp[k].max})).sort((a,b)=>a.pc-b.pc).slice(0,4).filter(x=>x.pc<0.8);
  app.innerHTML=`<div class="reswrap">${timeUp?`<div class="notice">Time is up. Your exam was submitted automatically.</div>`:""}
  <section class="rtop"><div class="score"><div class="sl">${esc(S.name)} · ${S.mode==="full"?"Full mock exam":"Drill · "+esc(DOM[S.dom].name)}</div><div class="big">${t.score}<span>/ 1000</span></div><div class="lvl">Level ${lv}${t.pend?` <span class="pill wait">provisional: ${t.pend} self-check${t.pend>1?"s":""} left</span>`:""}</div>
  <div class="bands">${[1,2,3,4,5].map(b=>`<span class="band${b===lv?" on":""}"><b>L${b}</b>${(b-1)*200}${b<5?"–"+(b*200-1):"+"}</span>`).join("")}</div>
  <p class="hint">Raw ${Math.round(t.got*10)/10} of ${t.max} points. Auto-marked part: ${Math.round(t.auto*10)/10} of ${t.autoMax}. ${S.mode==="full"?"Time used "+fmt(S.end-S.start)+".":""}</p></div>
  <div class="dbars"><h2>By module</h2>${doms.map(d=>{const x=t.dom[d.k],pc=Math.round(x.got/x.max*100);return `<div class="dbar"><div class="dl"><b>${d.m}</b> ${esc(d.name)}</div><div class="track"><i style="width:${pc}%"></i></div><div class="dv">${pc}%</div></div>`}).join("")}
  ${weak.length?`<h3 class="wk">Practice these topics next</h3><div class="wkl">${weak.map(w=>`<button class="btn sm ghost" data-act="ptopic" data-id="${w.k}">${esc(TOP[w.k].name)} · ${Math.round(w.pc*100)}%</button>`).join("")}</div>`:""}
  <div class="row"><button class="btn navy" data-act="review">Review all answers</button><button class="btn ghost" data-act="home">Start page</button></div></div></section>
  ${selfItems.length?`<section class="selfsec"><h2>Self-check ${selfItems.length} answers</h2><p class="lead">Read your answer next to the model and tick each rubric line you earned. Your score updates as you go.</p>${selfItems.map(([q,p,pi])=>{const k=keyOf(q,pi),a=S.ans[k],n=S.ids.indexOf(q.id)+1;return `<article class="sitem" id="si-${k}"><h3>Q${n} · ${q.type==="essay"?"Essay · ":""}${esc(TOP[q.t].name)}</h3><div class="qtext">${q.q}</div><div class="cols"><div><div class="fbl">Your answer</div>${p.type==="canvas"?`<div class="scroll diawrap">${diaSvg({w:CW,h:CH,n:(a&&a.n)||[],e:(a&&a.e)||[]},{})}</div>`:a?`<pre class="code yours${p.mono?"":" prose"}">${esc(a)}</pre>`:`<p class="hint">No answer.</p>`}</div><div><div class="fbl">Model answer</div>${correctHtml(q,p,pi)}</div></div>${feedback(q,p,pi,true)}</article>`}).join("")}</section>`:""}
  </div><div id="modal"></div>`;
}

/* ---------- practice mode ---------- */
const PTABS=[["summary","Summary"],["talk","Talking points"],["notes","Key notes"],["qa","Questions and answers"],["links","Connections"]];
const topicQs=id=>BANK.filter(q=>q.t===id).sort((a,b)=>(a.type==="essay")-(b.type==="essay")||QI[a.id]-QI[b.id]);
const doneIn=id=>topicQs(id).filter(q=>PR.chk[q.id]).length;
function renderPractice(){
  X=PR;app.className="full";ui.drawer=false;clearInterval(timer);
  app.innerHTML=`<div class="shell prac"><header class="top"><button class="btn sm ghost menu" data-act="drawer" aria-label="Topic list">☰ Topics</button><div class="brand"><span class="logo">T</span><span class="tt">TOPCIT Mock Exam</span><span class="sub">Practice mode</span></div><div class="timer"><span class="tl" id="pprog"></span></div><div class="who"><button class="btn sm ghost" data-act="home">Exit practice</button></div></header><aside class="side" id="side"></aside><main class="main" id="pmain"></main><nav class="rail" aria-label="Modules">${DOMAINS.map(d=>`<button class="rb" data-act="pdom" data-d="${d.k}" title="${esc(d.name)}">${d.m}</button>`).join("")}</nav><footer class="foot" id="foot"></footer><div class="scrim" data-act="drawer"></div></div><div id="modal"></div>`;
  pside();pmain();pfoot();
}
function pside(){
  const el=document.getElementById("side");if(!el)return;
  let h=`<div class="tree"><div class="grp"><button class="qi${!PR.topic?" on":""}" data-act="pdom" data-d="${PR.dom}"><span class="qn">✦</span><span class="qt">Mind map · ${DOM[PR.dom].m}</span></button></div>`;
  for(const d of DOMAINS){
    h+=`<div class="grp"><div class="gh"><b>${d.m}</b> ${esc(d.name)}</div><ul>${TOPICS.filter(t=>t.d===d.k).map(t=>{const n=topicQs(t.id).length,dn=doneIn(t.id);return `<li><button class="qi${PR.topic===t.id?" on":""}" data-act="ptopic" data-id="${t.id}"><span class="qn ${t.recalled?"star":"brx"}" title="${t.recalled?"Recalled from TOPCIT 2026":"Mind-map branch"}">${t.recalled?"★":"↳"}</span><span class="qt">${esc(t.name)}</span><span class="pc${dn===n?" full":""}">${dn}/${n}</span></button></li>`}).join("")}</ul></div>`;
  }
  const tot=Object.keys(PR.chk).filter(id=>QI[id]!=null).length;
  el.innerHTML=h+`</div><div class="legend"><span><b class="star">★</b> recalled from TOPCIT 2026</span><span><b class="brx">↳</b> mind-map branch</span><span>${tot} of ${BANK.length} questions checked</span></div>`;
  const pp=document.getElementById("pprog");if(pp)pp.textContent=`${tot} / ${BANK.length} questions checked`;
  const on=el.querySelector(".qi.on");if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest"});
}
function pmain(){
  const el=document.getElementById("pmain");if(!el)return;
  document.querySelectorAll(".rb").forEach(b=>b.classList.toggle("on",b.dataset.d===(PR.topic?TOP[PR.topic].d:PR.dom)));
  if(!PR.topic){
    const ts=TOPICS.filter(t=>t.d===PR.dom);
    el.innerHTML=`<div class="qwrap"><div class="chips"><span class="chip">${DOM[PR.dom].m}</span><span class="chip">Mind map</span></div><h1 class="ph1">${esc(DOM[PR.dom].name)}</h1><p class="lead">Each box is a topic. <b>Solid</b> boxes were recalled from TOPCIT 2026; <b>dashed</b> boxes are branches that grow out of them. The words on the right are the concepts each topic branches into. Click a topic to study it.</p>
    ${mindMap(DOM[PR.dom].name,ts.map(t=>({id:t.id,label:t.name,sub:t.branches,recalled:t.recalled})))}
    <div class="tgrid">${ts.map(t=>{const n=topicQs(t.id).length,dn=doneIn(t.id);return `<button class="tcard" data-act="ptopic" data-id="${t.id}"><span class="tk">${t.recalled?"★ Recalled":"↳ Branch of "+esc(TOP[t.from].name)}</span><b>${esc(t.name)}</b><span class="track"><i style="width:${dn/n*100}%"></i></span><span class="hint">${dn} of ${n} questions checked</span></button>`}).join("")}</div></div>`;
    el.scrollTop=0;return;
  }
  const t=TOP[PR.topic],qs=topicQs(t.id),tab=PR.tab||"summary";
  const head=`<div class="chips"><span class="chip">${DOM[t.d].m} · ${esc(DOM[t.d].name)}</span>${t.recalled?`<span class="chip rec">Recalled from TOPCIT 2026</span>`:`<span class="chip brn">Mind-map branch of ${esc(TOP[t.from].name)}</span>`}</div><h1 class="ph1">${esc(t.name)}</h1>${t.recalled?`<p class="recq">What examinees remembered: “${esc(t.recall)}”</p>`:""}`;
  const tabs=`<nav class="ptabs2" role="tablist">${PTABS.map(x=>`<button role="tab" class="ptab2${x[0]===tab?" on":""}" data-act="ptab" data-t="${x[0]}" aria-selected="${x[0]===tab}">${x[1]}${x[0]==="qa"?` (${qs.length})`:""}</button>`).join("")}</nav>`;
  let body="";
  if(tab==="summary")body=`<div class="tip">Read it aloud, then close it and explain it in your own words.</div><article class="sumcard">${t.summary.map(p=>`<p>${p}</p>`).join("")}</article><div class="brrow"><span class="fbl">Branches</span>${t.branches.map(b=>`<span class="chip">${esc(b)}</span>`).join("")}</div>`;
  else if(tab==="talk")body=`<div class="tip">Use these as the flow of a descriptive or essay answer. Turn on recall mode to blur them, then tap each to check yourself.</div><div class="toolbar"><button class="btn sm ghost" data-act="precall">${ui.recall?"Recall mode: on":"Recall mode: off"}</button></div><ol class="tline${ui.recall?" hide":""}">${t.talk.map((s,i)=>`<li><span class="dot">${i+1}</span><div class="body" data-act="reveal">${esc(s)}</div></li>`).join("")}</ol>`;
  else if(tab==="notes")body=`<div class="ngrid">${t.notes.map(n=>`<div class="ncard"><h3>${esc(n.t)}</h3><ul>${n.i.map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>`;
  else if(tab==="qa")body=`<div class="toolbar"><span class="hint">Answer first, then press <b>Check answer</b>. <b>Show answer</b> reveals it without answering.</span><span class="row0"><button class="btn sm ghost" data-act="pshowall">Show all answers</button><button class="btn sm ghost" data-act="presetall">Reset this topic</button></span></div>${qs.map((q,i)=>qaCard(q,i)).join("")}`;
  else if(tab==="links"){
    const kids=TOPICS.filter(x=>x.from===t.id);
    body=`<div class="tip">Connecting topics is what separates a good descriptive or essay answer from a list of facts.</div>${mindMap(t.name,[{label:"Branches",sub:t.branches,recalled:true},...(t.from?[{id:t.from,label:"Grows from: "+TOP[t.from].name,sub:TOP[t.from].branches.slice(0,3),recalled:true}]:[]),...kids.map(k=>({id:k.id,label:"New branch: "+k.name,sub:k.branches.slice(0,4),recalled:false}))])}<div class="lgrid">${t.links.map(l=>`<button class="lcard" data-act="ptopic" data-id="${l[0]}"><span class="lnum">${DOM[TOP[l[0]].d].m}</span><span><small>${esc(TOP[l[0]].name)}</small>${esc(l[1])}</span></button>`).join("")}</div>`;
  }
  el.innerHTML=`<div class="qwrap">${head}${tabs}<section class="pbody">${body}</section></div>`;
  ui.cv=null;mountAll(el);
}
function qaCard(q,i){
  const ps=parts(q),locked=!!PR.chk[q.id];
  const ans=ps.map((p,pi)=>`${ps.length>1?`<div class="pq"><span class="pts">Part ${pi+1} · ${p.pts} pts</span> ${p.q}</div>`:""}${p.type==="canvas"?`<div data-kind="${esc(p.kind||"")}">${answerArea(q,p,pi,locked)}</div>`:answerArea(q,p,pi,locked)}${locked?feedback(q,p,pi):""}`).join(`<div class="psep"></div>`);
  return `<article class="qcard${locked?" done":""}" id="qc-${q.id}"><div class="qch"><span class="qn2">Q${i+1}</span><span class="chip">${typeLabel(q)}</span>${brChip(q)}<span class="chip">${qPts(q)} pts</span></div><div class="qtext">${q.q}</div>${stemDia(q,locked)}<div class="abox">${ans}</div><div class="qbtns">${locked?`<button class="btn sm ghost" data-act="pretry" data-id="${q.id}">Try again</button>`:`<button class="btn sm primary" data-act="pcheck" data-id="${q.id}">Check answer</button><button class="btn sm ghost" data-act="pcheck" data-id="${q.id}">Show answer</button>`}</div></article>`;
}
function refreshCard(id){
  const el=document.getElementById("qc-"+id);if(!el)return;
  const qs=topicQs(PR.topic),i=qs.findIndex(q=>q.id===id);
  el.outerHTML=qaCard(BANK[QI[id]],i);
  const n=document.getElementById("qc-"+id);ui.cv=null;mountAll(n);
}
function pfoot(){
  const el=document.getElementById("foot");if(!el)return;
  const i=PR.topic?TOP[PR.topic].i:-1;
  el.innerHTML=`<div class="fl1"><button class="btn navy" data-act="pmove" data-i="${i-1}"${i<=0?" disabled":""}>◀ Previous topic</button><span class="pos">${PR.topic?`Topic ${i+1} / ${TOPICS.length}`:"Mind map"}</span><button class="btn navy" data-act="pmove" data-i="${i+1}"${i>=TOPICS.length-1?" disabled":""}>Next topic ▶</button></div><div class="fl2"><button class="btn red" data-act="pmock">Take a full mock</button></div>`;
}
function openTopic(id,tab){PR.topic=id;PR.dom=TOP[id].d;PR.tab=tab||"summary";save();closeDrawer();pside();pmain();pfoot();const m=document.getElementById("pmain");if(m)m.scrollTop=0}

/* ---------- events ---------- */
function refreshQ(qid){if(inPractice())refreshCard(qid);else{main();side()}}
document.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-act]");if(!b||b.disabled)return;
  const a=b.dataset.act;
  if(a==="resume"){renderExam();return}
  if(a==="lastres"){S.review=false;renderResults(false);return}
  if(a==="home"){if(S&&S.done)S.review=false;save();renderStart();return}
  if(a==="drawer"){ui.drawer=!ui.drawer;const sh=document.querySelector(".shell");if(sh)sh.classList.toggle("drawer",ui.drawer);return}
  if(a==="close"){modal(null);return}
  /* practice */
  if(a==="ptopic"){if(!inPractice()){X=PR;PR.topic=b.dataset.id;PR.dom=TOP[b.dataset.id].d;PR.tab="summary";save();renderPractice();return}openTopic(b.dataset.id);return}
  if(a==="pdom"){PR.dom=b.dataset.d;PR.topic=null;save();closeDrawer();pside();pmain();pfoot();return}
  if(a==="ptab"){PR.tab=b.dataset.t;save();pmain();return}
  if(a==="pmove"){const i=+b.dataset.i;if(TOPICS[i])openTopic(TOPICS[i].id);return}
  if(a==="precall"){ui.recall=!ui.recall;pmain();return}
  if(a==="reveal"){b.classList.add("seen");return}
  if(a==="pcheck"){PR.chk[b.dataset.id]=true;save();refreshCard(b.dataset.id);pside();return}
  if(a==="pretry"){const q=BANK[QI[b.dataset.id]];parts(q).forEach((p,pi)=>{delete PR.ans[keyOf(q,pi)];delete PR.self[keyOf(q,pi)]});delete PR.chk[q.id];save();refreshCard(q.id);pside();return}
  if(a==="pshowall"){topicQs(PR.topic).forEach(q=>PR.chk[q.id]=true);save();pmain();pside();return}
  if(a==="presetall"){modal("Reset this topic?","<p>This clears your answers and checks for every question in this topic.</p>",[["Cancel","close","ghost"],["Reset","dopreset","red"]]);return}
  if(a==="dopreset"){modal(null);topicQs(PR.topic).forEach(q=>{parts(q).forEach((p,pi)=>{delete PR.ans[keyOf(q,pi)];delete PR.self[keyOf(q,pi)]});delete PR.chk[q.id]});save();pmain();pside();return}
  if(a==="pmock"){modal("Start a full mock exam?",`<p>A fresh set of 75 questions, timed for 150 minutes.${S&&!S.done?" Your unfinished exam will be discarded.":""}</p>`,[["Cancel","close","ghost"],["Start","dopmock","red"]]);return}
  if(a==="dopmock"){modal(null);begin("full",PR.dom,(S&&S.name)||"Examinee");return}
  /* answers (exam and practice) */
  const k=b.dataset.k,i=+b.dataset.i;
  if(a==="opt"){X.ans[k]=i;save();refreshQ(k.split(":")[0]);return}
  if(a==="up"||a==="dn"){const [qid,pi]=k.split(":");const q=BANK[QI[qid]],p=parts(q)[+pi];const o=ordOf(q,p,+pi).slice();const j=a==="up"?i-1:i+1;[o[i],o[j]]=[o[j],o[i]];X.ans[k]={o,t:1};save();refreshQ(qid);const btn=document.querySelector(`[data-act="${a}"][data-i="${j}"][data-k="${k}"]`);if(btn&&!btn.disabled)btn.focus();return}
  if(a==="keep"){const [qid,pi]=k.split(":");const q=BANK[QI[qid]],p=parts(q)[+pi];X.ans[k]={o:ordOf(q,p,+pi),t:1};save();refreshQ(qid);return}
  if(a==="self"){const r=X.self[k]||(X.self[k]=[]);r[i]=b.checked;afterSelf(k);return}
  if(a==="selfall"||a==="selfnone"){const [qid,pi]=k.split(":");const p=parts(BANK[QI[qid]])[+pi];X.self[k]=p.rubric.map(()=>a==="selfall");afterSelf(k);return}
  if(!S)return;
  switch(a){
    case "go":go(+b.dataset.n);break;
    case "prev":go(S.cur-1);break;
    case "next":go(S.cur+1);break;
    case "part":S.part=i;main();break;
    case "dom":{const n=S.ids.findIndex(id=>BANK[QI[id]].d===b.dataset.d);if(n>=0)go(n);break}
    case "flag":{const q=curQ();S.flag[q.id]=!S.flag[q.id];save();main();side();break}
    case "check":{const q=curQ();S.chk[q.id]=true;save();main();side();foot();break}
    case "submit":askSubmit();break;
    case "dosubmit":modal(null);if(S.mode==="drill")S.ids.forEach(id=>S.chk[id]=true);finish(false);break;
    case "review":S.review=true;S.cur=0;S.part=0;save();renderExam();break;
    case "results":S.review=false;save();renderResults(false);break;
  }
});
function afterSelf(k){
  save();
  if(inPractice()){refreshCard(k.split(":")[0]);return}
  if(document.getElementById("main")){main();side()}
  else{const y=window.scrollY;renderResults(false);window.scrollTo(0,y)}
}
document.addEventListener("input",ev=>{
  const el=ev.target,k=el.dataset.k;if(!k||!X||el.closest(".cv"))return;
  const ty=el.dataset.ty;
  if(ty==="arr"||ty==="slot"){const arr=Array.isArray(X.ans[k])?X.ans[k]:(X.ans[k]=[]);arr[+el.dataset.i]=el.value;
    if(ty==="slot"){const q=BANK[QI[k.split(":")[0]]];const w=document.getElementById("dia-"+q.id);if(w)w.outerHTML=stemDia(q,false)}}
  else if(ty==="txt"){X.ans[k]=el.value;const h=el.nextElementSibling;if(h&&h.classList.contains("hint")){if(h.dataset.wc){const wc=el.value.trim().split(/\s+/).filter(Boolean).length;const r=h.dataset.wc.split("-");h.textContent=`${wc} words · aim for ${r[0]}–${r[1]}`}else h.textContent=el.value.length+" characters"}}
  save();if(inPractice())pside();else side();
});
document.addEventListener("click",ev=>{const s=ev.target.closest(".stemdia [data-slot]");if(!s)return;const q=BANK[QI[s.closest(".stemdia").id.slice(4)]];if(!q)return;const ps=parts(q);const k=ps.findIndex(p=>p.type==="dslots");if(k<0)return;if(!inPractice()&&k!==S.part){S.part=k;main()}const idx=sIds(q,ps[k]).indexOf(s.dataset.slot);const f=document.getElementById(`in-${keyOf(q,k)}-${idx}`);if(f&&!f.disabled)f.focus()});
document.addEventListener("keydown",ev=>{
  if(ev.key==="Escape"&&document.querySelector(".mback")){modal(null);return}
  const tag=(ev.target.tagName||"").toLowerCase();if(tag==="input"||tag==="textarea"||tag==="select")return;
  if((ev.key==="Enter"||ev.key===" ")&&ev.target.matches&&ev.target.matches("g[data-act]")){ev.preventDefault();ev.target.dispatchEvent(new MouseEvent("click",{bubbles:true}));return}
  if(ui.cv&&(ev.key==="Delete"||ev.key==="Backspace")&&ui.cv.st.sel){ev.preventDefault();ui.cv.del();return}
  if(ui.cv&&(ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==="z"){ev.preventDefault();ui.cv.undo();return}
});

/* ---------- boot ---------- */
function start(data){
  load(data);X=S||PR;
  if(S&&S.mode==="full"&&!S.done&&Date.now()>=S.deadline){renderExam();finish(true);return}
  if(S&&S.done&&S.review){renderExam();return}
  if(S&&S.done){renderResults(false);return}
  renderStart();
}
if(window.claude&&window.claude.hot&&window.claude.hot.snapshot)window.claude.hot.snapshot(()=>({s:S,h:H,p:PR}));
if(window.claude&&window.claude.hot&&window.claude.hot.ready)window.claude.hot.ready(start);else start(window.claude&&window.claude.hot&&window.claude.hot.data||{});
}
