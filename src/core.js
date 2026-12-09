{
const TYPES={mcq:"Multiple choice",short:"Short answer",code:"Fill in the code",match:"Matching",order:"Ordering",dslots:"Diagram blanks",write:"Descriptive",canvas:"Diagram drawing",essay:"Essay"};
const SELF=t=>t==="write"||t==="canvas"||t==="essay";
const NB=i=>`<span class="nb">${i+1}</span>`;
const FULL_MIN=150;
const KEY="topcit-mock-2026-v1";
const CW=860,CH=520;
const app=document.getElementById("app");
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const parts=q=>q.parts||[q];
const QI={};BANK.forEach((q,i)=>QI[q.id]=i);
const DOM={};DOMAINS.forEach(d=>DOM[d.k]=d);
let S=null,H=[],PR=null,X=null,uid=0,timer=0;
const TOP={};TOPICS.forEach((t,i)=>{t.i=i;TOP[t.id]=t});
const newPR=()=>({ans:{},self:{},chk:{},topic:null,tab:"summary",dom:"SD"});
const ui={drawer:false,modal:null,cv:null,showModel:{}};

/* ---------- storage ---------- */
function load(data){
  let r=data&&data.h?data:null;
  if(!r){try{r=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){r={}}}
  S=r.s||null;H=r.h||[];PR=r.p||newPR();
  if(S&&S.ids&&S.ids.some(id=>QI[id]==null))S=null;
}
function save(){try{localStorage.setItem(KEY,JSON.stringify({s:S,h:H,p:PR}))}catch(e){}}

/* ---------- grading ---------- */
function norm(s){return String(s==null?"":s).toLowerCase().replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim().replace(/;$/,"").replace(/\s*([(),;=<>!+\-*/%.\[\]{}:])\s*/g,"$1").trim()}
function okText(v,acc,num,tol){
  if(v==null||String(v).trim()==="")return false;
  if(num){const x=parseFloat(String(v).replace(/[,₱%\s]/g,""));return acc.some(a=>Math.abs(x-parseFloat(a))<=(tol||1e-6))}
  return acc.some(a=>norm(a)===norm(v));
}
const keyOf=(q,pi)=>q.id+":"+pi;
const sIds=(q,p)=>p.slotIds||q.slotIds||p.slots.map((_,i)=>String(i+1));
const diaOf=(q,p)=>p.dia||q.dia;
function seeded(id,n){let s=7;for(const c of id)s=(s*31+c.charCodeAt(0))>>>0;const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){s=(s*1103515245+12345)>>>0;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}if(a.every((v,i)=>v===i))a.push(a.shift());return a}
function ordOf(q,p,pi){const a=X.ans[keyOf(q,pi)];return a&&a.o?a.o:seeded(q.id+pi,p.items.length)}

function answered(q,p,pi){
  const a=X.ans[keyOf(q,pi)];
  if(a==null)return false;
  switch(p.type){
    case "mcq":return typeof a==="number";
    case "short":case "code":case "match":case "dslots":return Array.isArray(a)&&a.some(x=>x!=null&&String(x).trim()!=="");
    case "order":return !!a.t;
    case "write":case "essay":return String(a).trim()!=="";
    case "canvas":return a.n&&a.n.length>0;
  }
  return false;
}
function qState(q){const ps=parts(q);const n=ps.filter((p,i)=>answered(q,p,i)).length;return n===0?0:n===ps.length?2:1}

function grade(q,p,pi){
  const a=X.ans[keyOf(q,pi)],max=p.pts;
  let got=0,self=false,pending=false;
  switch(p.type){
    case "mcq":got=a===p.ans?max:0;break;
    case "short":{const n=p.blanks.length;p.blanks.forEach((b,i)=>{if(a&&okText(a[i],b.accept,b.num,b.tol))got+=max/n});break}
    case "code":{const n=p.blanks.length;p.blanks.forEach((b,i)=>{if(a&&okText(a[i],b))got+=max/n});break}
    case "match":{const n=p.items.length;p.items.forEach((it,i)=>{if(a&&a[i]===it[1])got+=max/n});break}
    case "dslots":{const n=p.slots.length;p.slots.forEach((s,i)=>{if(a&&a[i]===s)got+=max/n});break}
    case "order":{if(a&&a.t){const n=p.items.length;a.o.forEach((v,i)=>{if(v===i)got+=max/n})}break}
    case "write":case "canvas":case "essay":{self=true;const r=X.self[keyOf(q,pi)];if(!r)pending=true;else p.rubric.forEach((it,i)=>{if(r[i])got+=it[0]});break}
  }
  return {got,max,self,pending,full:Math.abs(got-max)<1e-6};
}
function tally(){
  let got=0,max=0,pend=0,auto=0,autoMax=0;const dom={};
  for(const id of S.ids){const q=BANK[QI[id]];parts(q).forEach((p,pi)=>{const g=grade(q,p,pi);got+=g.got;max+=g.max;if(g.pending)pend++;if(!g.self){auto+=g.got;autoMax+=g.max}
    const d=dom[q.d]||(dom[q.d]={got:0,max:0});d.got+=g.got;d.max+=g.max})}
  return {got,max,pend,auto,autoMax,dom,score:max?Math.round(got/max*1000):0};
}
const levelOf=sc=>sc>=800?5:sc>=600?4:sc>=400?3:sc>=200?2:1;

/* ---------- diagrams ---------- */
const TW=7.1;
function slotW(v){return v?Math.round(String(v).length*TW+40):32}
function bnd(n,tx,ty){
  const dx=tx-n.x,dy=ty-n.y;if(!dx&&!dy)return [n.x,n.y];
  const hw=n.w/2,hh=n.h/2;let t;
  if(n.s==="dec")t=1/(Math.abs(dx)/hw+Math.abs(dy)/hh);
  else if(n.s==="start"||n.s==="end"||n.s==="uc")t=1/Math.sqrt((dx/hw)**2+(dy/hh)**2);
  else t=Math.min(hw/Math.max(Math.abs(dx),1e-9),hh/Math.max(Math.abs(dy),1e-9));
  return [n.x+dx*t,n.y+dy*t];
}
function slotBox(x,y,w,h,sid,o){
  const idx=o.sids?o.sids.indexOf(sid):-1,num=idx>=0?String(idx+1):"?";
  const v=o.vals&&o.vals[sid];
  const cls="slot"+(v?" filled":"")+(o.ok&&o.ok[sid]===true?" good":o.ok&&o.ok[sid]===false?" bad":"");
  const ww=Math.max(w,slotW(v));
  const L=x-ww/2,cx=v?L+13:x;
  return `<g class="${cls}" data-slot="${esc(sid)}"><rect x="${L}" y="${y-h/2}" width="${ww}" height="${h}" rx="4"/><circle cx="${cx}" cy="${y}" r="8.5" class="sn"/><text x="${cx}" y="${y+4}" text-anchor="middle" class="snt">${num}</text>${v?`<text x="${L+27}" y="${y+4.5}" class="sv">${esc(v)}</text>`:""}</g>`;
}
function nodeSvg(n,o){
  const x=n.x,y=n.y,w=n.w,h=n.h,L=x-w/2,T=y-h/2;
  const lines=String(n.t||"").split("\n");
  let sh="",tx="";
  const center=(ls,cy)=>{const lh=17,top=cy-(ls.length-1)*lh/2;return ls.map((l,i)=>{const m=l.match(/^\{(\w+)\}$/);if(m){let sw=w-14,sh2=26;if(n.s==="dec"){sw=w*.62;sh2=24}if(n.s==="io")sw=w-44;return slotBox(x,top+i*lh,sw,Math.min(sh2,h-8),m[1],o)}const m2=l.match(/^\{(\w+)\}\s+(.+)$/);if(m2){const v=o.vals&&o.vals[m2[1]],sw=Math.max(32,slotW(v)),tw=m2[2].length*TW,tot=sw+6+tw,x0=x-tot/2;return slotBox(x0+sw/2,top+i*lh,sw,20,m2[1],o)+`<text x="${x0+sw+6}" y="${top+i*lh+4.5}">${esc(m2[2])}</text>`}return `<text x="${x}" y="${top+i*lh+4.5}" text-anchor="middle">${esc(l)}</text>`}).join("")};
  switch(n.s){
    case "start":sh=`<circle cx="${x}" cy="${y}" r="${w/2}" class="fill-ink"/>`;break;
    case "end":sh=`<circle cx="${x}" cy="${y}" r="${w/2}" class="sh"/><circle cx="${x}" cy="${y}" r="${w/2-5}" class="fill-ink"/>`;break;
    case "bar":sh=`<rect x="${L}" y="${T}" width="${w}" height="${h}" rx="2" class="fill-ink"/>`;break;
    case "dec":sh=`<polygon points="${x},${T} ${L+w},${y} ${x},${T+h} ${L},${y}" class="sh"/>`;tx=center(lines,y);break;
    case "act":sh=`<rect x="${L}" y="${T}" width="${w}" height="${h}" rx="13" class="sh"/>`;tx=center(lines,y);break;
    case "term":sh=`<rect x="${L}" y="${T}" width="${w}" height="${h}" rx="${h/2}" class="sh"/>`;tx=center(lines,y);break;
    case "io":{const k=14;sh=`<polygon points="${L+k},${T} ${L+w},${T} ${L+w-k},${T+h} ${L},${T+h}" class="sh"/>`;tx=center(lines,y);break}
    case "pre":sh=`<rect x="${L}" y="${T}" width="${w}" height="${h}" class="sh"/><line x1="${L+9}" y1="${T}" x2="${L+9}" y2="${T+h}" class="ln"/><line x1="${L+w-9}" y1="${T}" x2="${L+w-9}" y2="${T+h}" class="ln"/>`;tx=center(lines,y);break;
    case "uc":sh=`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${h/2}" class="sh"/>`;tx=center(lines,y);break;
    case "txt":tx=center(lines,y);break;
    case "note":sh=`<path d="M${L},${T}H${L+w-12}L${L+w},${T+12}V${T+h}H${L}Z" class="sh"/>`;tx=center(lines,y);break;
    case "boundary":sh=`<rect x="${L}" y="${T}" width="${w}" height="${h}" class="sh bnd"/>`;tx=`<text x="${L+12}" y="${T+20}" class="b">${esc(n.t)}</text>`;break;
    case "actor":{const hy=T+10;sh=`<g class="stick"><circle cx="${x}" cy="${hy}" r="9"/><line x1="${x}" y1="${hy+9}" x2="${x}" y2="${T+48}"/><line x1="${x-16}" y1="${T+28}" x2="${x+16}" y2="${T+28}"/><line x1="${x}" y1="${T+48}" x2="${x-14}" y2="${T+68}"/><line x1="${x}" y1="${T+48}" x2="${x+14}" y2="${T+68}"/></g>`;tx=`<text x="${x}" y="${T+h+8}" text-anchor="middle">${esc(n.t)}</text>`;break}
    case "srv":{const d=9;sh=`<path d="M${L},${T}l${d},${-d}h${w}v${h}l${-d},${d}" class="sh"/><path d="M${L+w},${T}l${d},${-d}" class="ln"/><rect x="${L}" y="${T}" width="${w}" height="${h}" class="sh"/>`;tx=center(lines,y);break}
    case "cls":case "ent":{
      sh=`<rect x="${L}" y="${T}" width="${w}" height="${h}" class="sh"/>`;
      let cy=T+18;const out=[];let first=true;const lh=lines.some(l=>/^\{\w+\}/.test(l))?22:17;
      for(const l of lines){
        if(l==="--"){out.push(`<line x1="${L}" y1="${cy-9}" x2="${L+w}" y2="${cy-9}" class="ln"/>`);cy+=6;continue}
        if(first){out.push(`<text x="${x}" y="${cy}" text-anchor="middle" class="b">${esc(l)}</text>`);first=false;cy+=lh===22?20:17;continue}
        const m=l.match(/^\{(\w+)\}\s*(.*)$/);
        if(m){const v=o.vals&&o.vals[m[1]];const sw=Math.max(32,slotW(v));out.push(slotBox(L+8+sw/2,cy-4.5,sw,19,m[1],o));out.push(`<text x="${L+14+sw}" y="${cy}">${esc(m[2])}</text>`)}
        else out.push(`<text x="${L+8}" y="${cy}">${esc(l)}</text>`);
        cy+=lh;
      }
      tx=out.join("");break}
    default:sh=`<rect x="${L}" y="${T}" width="${w}" height="${h}" rx="2" class="sh"/>`;tx=center(lines,y);
  }
  const sel=o.sel&&o.sel.t==="n"&&o.sel.id===n.id,pend=o.pend===n.id;
  const hl=(sel||pend)?`<rect x="${L-5}" y="${T-5}" width="${w+10}" height="${h+10+(n.s==="actor"?14:0)}" rx="6" class="${pend?"hl pend":"hl"}"/>`:"";
  return `<g class="node"${o.ids?` data-nid="${esc(n.id)}"`:""}>${hl}${sh}${tx}</g>`;
}
function edgeSvg(e,i,N,o,P){
  const a=N[e.f],b=N[e.t];if(!a||!b)return "";
  let via=e.via?e.via.map(v=>v.slice()):(e.orth?[[a.x,(a.y+b.y)/2],[b.x,(a.y+b.y)/2]]:[]);
  const tgt0=via[0]||(e.to?[b.x+e.to[0],b.y+e.to[1]]:[b.x,b.y]);
  const p0=e.from?[a.x+e.from[0],a.y+e.from[1]]:bnd(a,tgt0[0],tgt0[1]);
  const src1=via.length?via[via.length-1]:p0;
  const pN=e.to?[b.x+e.to[0],b.y+e.to[1]]:bnd(b,src1[0],src1[1]);
  const pts=[p0,...via,pN];
  const st=e.st||"arr";
  const d="M"+pts.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join("L");
  const me={arr:`marker-end="url(#${P}a)"`,dash:`marker-end="url(#${P}o)"`,inh:`marker-end="url(#${P}t)"`,comp:`marker-start="url(#${P}f)"`,agg:`marker-start="url(#${P}h)"`,line:""}[st]||"";
  const sel=o.sel&&o.sel.t==="e"&&o.sel.i===i;
  let out=`<g class="edge${sel?" esel":""}"${o.ids?` data-eid="${i}"`:""}>`;
  if(o.ids)out+=`<path d="${d}" class="hit"/>`;
  out+=`<path d="${d}" class="ln${st==="dash"?" dsh":""}" ${me}/>`;
  if(e.l){
    let lx,ly;
    if(e.lp){lx=e.lp[0];ly=e.lp[1]}else{
      let tot=0;const seg=[];for(let k=1;k<pts.length;k++){const L=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);seg.push(L);tot+=L}
      let half=tot/2,k=0;while(k<seg.length-1&&half>seg[k]){half-=seg[k];k++}
      const f=seg[k]?half/seg[k]:0;lx=pts[k][0]+(pts[k+1][0]-pts[k][0])*f;ly=pts[k][1]+(pts[k+1][1]-pts[k][1])*f;
    }
    const m=String(e.l).match(/^\{(\w+)\}$/);
    out+=m?slotBox(lx,ly,34,22,m[1],o):`<text x="${lx}" y="${ly+4.5}" text-anchor="middle" class="elab">${esc(e.l)}</text>`;
  }
  const endLab=(p,q2,t)=>{const dx=q2[0]-p[0],dy=q2[1]-p[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;const x=p[0]+ux*20-uy*13,y=p[1]+uy*20+ux*13;return `<text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" class="elab sm">${esc(t)}</text>`};
  if(e.sl)out+=endLab(pts[0],pts[1],e.sl);
  if(e.tl)out+=endLab(pts[pts.length-1],pts[pts.length-2],e.tl);
  return out+"</g>";
}
function diaInner(d,o){
  o=o||{};const P=o.prefix||("dg"+(++uid));
  const N={};d.n.forEach(n=>N[n.id]=n);
  const defs=`<defs><marker id="${P}a" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L10,5L0,10z" class="fill-ink"/></marker><marker id="${P}o" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L10,5L0,10" class="mk-open"/></marker><marker id="${P}t" viewBox="0 0 16 16" refX="15" refY="8" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><path d="M1,1L15,8L1,15z" class="mk-hollow"/></marker><marker id="${P}f" viewBox="0 0 20 12" refX="1" refY="6" markerWidth="20" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M1,6L10,1L19,6L10,11z" class="fill-ink"/></marker><marker id="${P}h" viewBox="0 0 20 12" refX="1" refY="6" markerWidth="20" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M1,6L10,1L19,6L10,11z" class="mk-hollow"/></marker></defs>`;
  const bg=d.n.filter(n=>n.s==="boundary"),fg=d.n.filter(n=>n.s!=="boundary");
  return defs+bg.map(n=>nodeSvg(n,o)).join("")+d.e.map((e,i)=>edgeSvg(e,i,N,o,P)).join("")+fg.map(n=>nodeSvg(n,o)).join("");
}
const diaSvg=(d,o)=>`<svg class="dia" viewBox="0 0 ${d.w} ${d.h}" style="max-width:${d.w}px" role="img">${diaInner(d,o)}</svg>`;
function icon(s){const sz={term:[40,20],rect:[40,22],dec:[40,26],io:[44,22],pre:[40,22]}[s]||[40,22];const n={id:"i",s,x:30,y:16,w:sz[0],h:sz[1],t:""};return `<svg class="ico" viewBox="0 0 60 32">${nodeSvg(n,{})}</svg>`}
const richItem=t=>esc(t).replace(/\{icon:(\w+)\}/g,(m,s)=>icon(s));

/* ---------- answer areas ---------- */
function stemDia(q,locked){
  const ps=parts(q);const k=ps.findIndex(p=>p.type==="dslots");
  const d=q.dia;if(!d)return "";
  const o={};
  if(k>=0){const p=ps[k],ids=sIds(q,p),a=X.ans[keyOf(q,k)]||[];o.sids=ids;o.vals={};ids.forEach((sid,i)=>{if(a[i])o.vals[sid]=a[i]});
    if(locked){o.ok={};ids.forEach((sid,i)=>o.ok[sid]=a[i]===p.slots[i])}}
  return `<div class="scroll diawrap stemdia" id="dia-${q.id}">${diaSvg(d,o)}</div>`;
}
function answerArea(q,p,pi,locked){
  const k=keyOf(q,pi),a=X.ans[k],dis=locked?" disabled":"";
  switch(p.type){
    case "mcq":return `<div class="opts">${p.opts.map((t,i)=>{const on=a===i,cls=locked?(i===p.ans?" right":on?" wrong":""):"";return `<button class="opt${on?" on":""}${cls}" data-act="opt" data-k="${k}" data-i="${i}"${dis}>${NB(i)}<span>${esc(t)}</span></button>`}).join("")}</div>`;
    case "short":return `<div class="shorts">${p.blanks.map((b,i)=>{const v=a&&a[i]||"";const st=locked?(okText(v,b.accept,b.num,b.tol)?" right":" wrong"):"";return `<label class="srow"><span>${esc(b.label)}</span><input class="inp${st}${b.num?"":" mono"}" id="in-${k}-${i}" data-k="${k}" data-i="${i}" data-ty="arr" value="${esc(v)}" size="${b.w||20}" autocomplete="off" spellcheck="false"${dis}></label>`}).join("")}</div>`;
    case "code":{let i=0;const html=esc(p.code).replace(/\[\[(\d+)\]\]/g,()=>{const j=i++;const v=a&&a[j]||"";const acc=p.blanks[j];const w=(p.w&&p.w[j])||Math.max(...acc.map(s=>s.length))+3;const st=locked?(okText(v,acc)?" right":" wrong"):"";return `${NB(j)}<input class="cin${st}" id="in-${k}-${j}" data-k="${k}" data-i="${j}" data-ty="arr" value="${esc(v)}" style="width:${w+1}ch" autocomplete="off" spellcheck="false" aria-label="Blank ${j+1}"${dis}>`});
      return `<div class="codebox"><div class="codehead">${esc(p.lang||"Code")}</div><pre class="code">${html}</pre></div>`}
    case "match":return `<table class="mtab"><tbody>${p.items.map((it,i)=>{const v=a&&a[i]||"";const st=locked?(v===it[1]?" right":" wrong"):"";return `<tr><td class="ml">${richItem(it[0])}</td><td class="mr"><select class="sel${st}" id="in-${k}-${i}" data-k="${k}" data-i="${i}" data-ty="arr"${dis}><option value="">Choose…</option>${p.pool.map(o=>`<option${o===v?" selected":""}>${esc(o)}</option>`).join("")}</select></td></tr>`}).join("")}</tbody></table>`;
    case "dslots":{const ids=sIds(q,p);return `<div class="slotlist">${ids.map((sid,i)=>{const v=a&&a[i]||"";const st=locked?(v===p.slots[i]?" right":" wrong"):"";return `<label class="srow">${NB(i)}<select class="sel${st}" id="in-${k}-${i}" data-k="${k}" data-i="${i}" data-ty="slot"${dis}><option value="">Choose…</option>${p.pool.map(o=>`<option${o===v?" selected":""}>${esc(o)}</option>`).join("")}</select></label>`}).join("")}</div>`}
    case "order":{const o=ordOf(q,p,pi);return `<ol class="ord">${o.map((it,pos)=>{const st=locked&&a&&a.t?(it===pos?" right":" wrong"):"";return `<li class="orow${st}"><span class="onum">${pos+1}</span><span class="otx">${esc(p.items[it])}</span>${locked?"":`<button class="ob" data-act="up" data-k="${k}" data-i="${pos}" aria-label="Move up"${pos===0?" disabled":""}>▲</button><button class="ob" data-act="dn" data-k="${k}" data-i="${pos}" aria-label="Move down"${pos===o.length-1?" disabled":""}>▼</button>`}</li>`}).join("")}</ol>${locked?"":`<p class="hint">Use the arrows to reorder. The order counts as answered once you move an item${a&&a.t?"":` or <button class="link" data-act="keep" data-k="${k}">keep this order</button>`}.</p>`}`}
    case "write":return `<textarea class="ta${p.mono?" mono":""}" id="in-${k}" data-k="${k}" data-ty="txt" rows="${p.mono?14:10}" spellcheck="${p.mono?"false":"true"}" placeholder="${p.mono?"Write your code here":"Write your answer here"}"${dis}>${esc(a||"")}</textarea><div class="hint">${String(a||"").length} characters</div>`;
    case "essay":{const wc=String(a||"").trim().split(/\s+/).filter(Boolean).length;return `<textarea class="ta essay" id="in-${k}" data-k="${k}" data-ty="txt" rows="18" placeholder="Write your essay here. Answer every numbered part."${dis}>${esc(a||"")}</textarea><div class="hint wc" data-wc="${p.words[0]}-${p.words[1]}">${wc} words · aim for ${p.words[0]}–${p.words[1]}</div>`}
    case "canvas":return locked?`<div class="scroll diawrap cvro">${diaSvg({w:CW,h:CH,n:(a&&a.n)||[],e:(a&&a.e)||[]},{})}</div>`:canvasHtml(k);
  }
  return "";
}
function correctHtml(q,p,pi){
  switch(p.type){
    case "mcq":return `${NB(p.ans)} ${esc(p.opts[p.ans])}`;
    case "short":return p.blanks.map(b=>`${esc(b.label)}: <code>${esc(b.show||b.accept[0])}</code>`).join("<br>");
    case "code":return p.blanks.map((b,i)=>`${NB(i)} <code>${esc(b[0])}</code>${b.length>1?` (also <code>${b.slice(1).map(esc).join("</code>, <code>")}</code>)`:""}`).join(" &nbsp; ");
    case "match":return `<ul class="clist">${p.items.map(it=>`<li>${richItem(it[0])} → <b>${esc(it[1])}</b></li>`).join("")}</ul>`;
    case "dslots":return p.slots.map((s,i)=>`${NB(i)} <b>${esc(s)}</b>`).join(" &nbsp; ");
    case "order":return `<ol class="clist">${p.items.map(t=>`<li>${esc(t)}</li>`).join("")}</ol>`;
    case "essay":return `<div class="model essaym">${p.model}</div>`;
    case "write":return p.mono?`<pre class="code model">${esc(p.model)}</pre>`:`<div class="model">${p.model}</div>`;
    case "canvas":return `<div class="scroll diawrap">${diaSvg(p.model,{})}</div>`;
  }
  return "";
}
function feedback(q,p,pi,noAns){
  const g=grade(q,p,pi),k=keyOf(q,pi);
  const pts=n=>Math.round(n*10)/10;
  let head;
  if(g.self)head=g.pending?`<span class="pill wait">Self-check needed</span> Compare your answer with the model and tick what you got.`:`<span class="pill">Self-checked</span> ${pts(g.got)} / ${g.max} points`;
  else head=g.full?`<span class="pill okp">Correct</span> ${g.max} / ${g.max} points`:g.got>0?`<span class="pill part">Partly correct</span> ${pts(g.got)} / ${g.max} points`:`<span class="pill badp">Incorrect</span> 0 / ${g.max} points`;
  const r=X.self[k]||[];
  const rub=g.self?`<div class="rub"><div class="rubh">Rubric</div>${p.rubric.map((it,i)=>`<label class="rrow"><input type="checkbox" data-act="self" data-k="${k}" data-i="${i}"${r[i]?" checked":""}><span>${esc(it[1])}</span><b>${it[0]}</b></label>`).join("")}<div class="rubf"><button class="btn sm ghost" data-act="selfall" data-k="${k}">Tick all</button><button class="btn sm ghost" data-act="selfnone" data-k="${k}">Clear, score 0</button></div></div>`:"";
  return `<div class="fb"><div class="fbh">${head}</div>${noAns?"":`<div class="fbsec"><div class="fbl">${g.self?"Model answer":"Correct answer"}</div>${correctHtml(q,p,pi)}</div>`}${rub}${p.exp?`<div class="fbsec"><div class="fbl">Explanation</div>${p.exp}</div>`:""}</div>`;
}

/* ---------- canvas editor ---------- */
const SHP={start:[24,24,"","Initial node"],end:[26,26,"","Final node"],act:[150,40,"Action","Action"],dec:[44,44,"","Decision / merge"],bar:[200,8,"","Fork / join bar"],cls:[170,70,"ClassName\n--\nattribute: Type","Class"],actor:[40,80,"Actor","Actor"],uc:[140,50,"Use case","Use case"],rect:[150,40,"Process","Process box"],io:[170,44,"Input / output","Input / output"],term:[110,36,"Start","Start / end (flowchart)"],txt:[120,26,"Text","Text"]};
const ESTY=[["arr","Arrow"],["line","Line (association)"],["dash","Dashed arrow (include / extend)"],["inh","Inheritance (hollow triangle)"],["comp","Composition (filled diamond)"],["agg","Aggregation (hollow diamond)"]];
function fit(n){
  const ls=String(n.t||"").split("\n"),mx=Math.max(0,...ls.map(l=>l.length)),base=SHP[n.s];if(!base)return;
  if(["start","end","bar","actor"].includes(n.s))return;
  if(n.s==="cls"){const div=ls.filter(l=>l==="--").length;n.w=Math.max(140,Math.round(mx*TW+24));n.h=(ls.length-div)*17+div*6+12;return}
  if(n.s==="dec"){if(!n.t){n.w=44;n.h=44}else{n.w=Math.max(70,Math.round(mx*TW+56));n.h=Math.max(48,ls.length*17+32)}return}
  n.w=Math.max(base[0]*.6,Math.round(mx*TW+(n.s==="io"?44:n.s==="uc"?40:28)));n.h=Math.max(base[1],ls.length*17+16);
}
function freeSpot(d,n){
  for(let r=0;r<5;r++)for(let c=0;c<4;c++){const x=120+c*200,y=70+r*100;
    if(!d.n.some(m=>Math.abs(m.x-x)<(m.w+n.w)/2+20&&Math.abs(m.y-y)<(m.h+n.h)/2+20))return [x,y]}
  return [CW/2+(d.n.length%5)*12,CH/2+(d.n.length%5)*12];
}
function canvasHtml(k){
  return `<div class="cv" data-k="${k}"><div class="cvbar"><div class="seg" role="group" aria-label="Tool"><button class="segb on" data-cv="mode-sel">Select / move</button><button class="segb" data-cv="mode-con">Connect</button></div><button class="btn sm ghost" data-cv="undo">Undo</button><button class="btn sm ghost" data-cv="del">Delete</button><button class="btn sm ghost" data-cv="clear">Clear all</button><span class="cvhint" aria-live="polite"></span></div><div class="cvbody"><div class="pal" aria-label="Shapes">${Object.keys(SHP).map(s=>{const b=SHP[s],n={id:"p",s,x:40,y:22,w:Math.min(b[0],64),h:Math.min(b[1],s==="actor"?34:30),t:s==="txt"?"Aa":""};if(s==="actor"){n.h=34;n.w=20}if(s==="bar"){n.w=60;n.h=6}return `<button class="pb" data-cv="add" data-s="${s}" title="${esc(b[3])}"><svg viewBox="0 0 80 ${s==="actor"?54:44}">${nodeSvg(s==="actor"?Object.assign(n,{y:20,t:""}):n,{})}</svg><span>${esc(b[3])}</span></button>`}).join("")}</div><div class="stage"><svg class="cvs" viewBox="0 0 ${CW} ${CH}"><g class="cvg"></g></svg></div><div class="prop"></div></div></div>`;
}
function mountCanvas(el){
  const k=el.dataset.k,svg=el.querySelector(".cvs"),g=el.querySelector(".cvg"),prop=el.querySelector(".prop"),hint=el.querySelector(".cvhint");
  const st={mode:"sel",sel:null,pend:null,hist:[],drag:null};
  const inst={st,k,del,undo:()=>undo()};ui.cv=inst;el.addEventListener("pointerdown",()=>{ui.cv=inst},true);
  const get=()=>X.ans[k]||(X.ans[k]={n:[],e:[],seq:0});
  const snap=()=>{st.hist.push(JSON.stringify(get()));if(st.hist.length>60)st.hist.shift()};
  const commit=()=>{save();side()};
  const draw=()=>{const d=get();g.innerHTML=diaInner({w:CW,h:CH,n:d.n,e:d.e},{ids:true,sel:st.sel,pend:st.pend,prefix:"cv"+k.replace(/\W/g,"")})};
  const setHint=t=>hint.textContent=t;
  function undo(){if(!st.hist.length)return;X.ans[k]=JSON.parse(st.hist.pop());st.sel=null;st.pend=null;draw();renderProp();commit()}
  function del(){const d=get();if(!st.sel)return;snap();if(st.sel.t==="n"){const id=st.sel.id;d.n=d.n.filter(n=>n.id!==id);d.e=d.e.filter(e=>e.f!==id&&e.t!==id)}else d.e.splice(st.sel.i,1);st.sel=null;draw();renderProp();commit()}
  function pt(ev){const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
  function renderProp(){
    const d=get();
    if(st.sel&&st.sel.t==="n"){const n=d.n.find(x=>x.id===st.sel.id);if(!n){st.sel=null;return renderProp()}
      const noText=["start","end","bar"].includes(n.s);
      prop.innerHTML=`<div class="ph">${esc(SHP[n.s][3])}</div>${noText?`<p class="hint">This shape has no text.</p>`:`<div class="fld wide"><label class="pl" for="cvt-${k}">Text</label><textarea id="cvt-${k}" class="ta sm" data-cvp="t" rows="${n.s==="cls"?5:2}">${esc(n.t)}</textarea></div>`}<button class="btn sm danger" data-cv="del">Delete shape</button>${n.s==="cls"?`<p class="hint">Put <b>--</b> on its own line to start a new compartment.</p>`:n.s==="dec"?`<p class="hint">Leave it empty in an activity diagram; write the question inside for a flowchart.</p>`:""}`;
    }else if(st.sel&&st.sel.t==="e"){const e=d.e[st.sel.i];if(!e){st.sel=null;return renderProp()}
      prop.innerHTML=`<div class="ph">Connector</div><div class="fld wide"><label class="pl" for="cvs-${k}">Style</label><select id="cvs-${k}" class="sel" data-cvp="st">${ESTY.map(s=>`<option value="${s[0]}"${(e.st||"arr")===s[0]?" selected":""}>${s[1]}</option>`).join("")}</select></div><div class="fld"><label class="pl" for="cvl-${k}">Label or guard</label><input id="cvl-${k}" class="inp" data-cvp="l" value="${esc(e.l||"")}" placeholder="[valid], «include»"></div><div class="fld"><label class="pl" for="cvsl-${k}">Label at start</label><input id="cvsl-${k}" class="inp" data-cvp="sl" value="${esc(e.sl||"")}" placeholder="1"></div><div class="fld"><label class="pl" for="cvtl-${k}">Label at arrow end</label><input id="cvtl-${k}" class="inp" data-cvp="tl" value="${esc(e.tl||"")}" placeholder="0..*"></div><button class="btn sm ghost" data-cv="rev">Reverse</button><button class="btn sm danger" data-cv="del">Delete connector</button>`;
    }else prop.innerHTML=`<ol class="howto"><li>Click a shape on the left to add it.</li><li>Drag shapes to move them. <b>Double-click</b> a shape to rename it, or edit its text here.</li><li>Choose <b>Connect</b>, click the first shape, then the second, to draw an arrow.</li><li>Click an arrow to change its style or add a guard like <b>[valid]</b>.</li></ol>`;
  }
  el.addEventListener("click",ev=>{
    const b=ev.target.closest("[data-cv]");if(!b)return;const a=b.dataset.cv,d=get();
    if(a==="mode-sel"||a==="mode-con"){st.mode=a==="mode-con"?"con":"sel";st.pend=null;el.querySelectorAll(".segb").forEach(x=>x.classList.toggle("on",x===b));setHint(st.mode==="con"?"Click the shape the arrow starts from.":"");draw()}
    else if(a==="add"){snap();const s=b.dataset.s,base=SHP[s];d.seq=(d.seq||0)+1;const n={id:"n"+d.seq,s,x:0,y:0,w:base[0],h:base[1],t:base[2]};fit(n);const spot=freeSpot(d,n);n.x=spot[0];n.y=spot[1];d.n.push(n);st.sel={t:"n",id:n.id};st.mode="sel";el.querySelectorAll(".segb").forEach((x,i)=>x.classList.toggle("on",i===0));draw();renderProp();commit();focusText()}
    else if(a==="undo")undo();
    else if(a==="del")del();
    else if(a==="clear"){if(!d.n.length)return;snap();d.n=[];d.e=[];st.sel=null;draw();renderProp();commit();setHint("Cleared. Undo brings it back.")}
    else if(a==="rev"&&st.sel&&st.sel.t==="e"){snap();const e=d.e[st.sel.i];[e.f,e.t]=[e.t,e.f];[e.sl,e.tl]=[e.tl,e.sl];draw();renderProp();commit()}
  });
  prop.addEventListener("focusin",ev=>{if(ev.target.dataset.cvp)snap()});
  prop.addEventListener("input",ev=>{const f=ev.target.dataset.cvp;if(!f)return;const d=get();
    if(st.sel.t==="n"){const n=d.n.find(x=>x.id===st.sel.id);n.t=ev.target.value;fit(n)}else{d.e[st.sel.i][f]=ev.target.value}
    draw();save()});
  prop.addEventListener("change",ev=>{if(ev.target.dataset.cvp)commit()});
  function focusText(){const f=prop.querySelector("[data-cvp=t],[data-cvp=l]");if(f){f.focus();if(f.select)f.select()}}
  function inlineEdit(id){
    const d=get(),n=d.n.find(x=>x.id===id);if(!n||["start","end","bar"].includes(n.s))return;
    const stage=el.querySelector(".stage");stage.querySelectorAll(".ined").forEach(x=>x.remove());
    const m=svg.getScreenCTM(),sr=stage.getBoundingClientRect(),k2=m.a;
    const ta=document.createElement("textarea");ta.className="ined";ta.value=n.t;ta.setAttribute("aria-label","Shape text");
    const place=()=>{const w=Math.max(n.w,120)*k2,h=Math.max(n.h,34)*k2;ta.style.left=(m.e-sr.left+stage.scrollLeft+(n.x*k2)-w/2)+"px";ta.style.top=(m.f-sr.top+stage.scrollTop+(n.y*k2)-h/2)+"px";ta.style.width=w+"px";ta.style.height=h+"px";ta.style.fontSize=Math.max(13,13*k2)+"px"};
    place();stage.appendChild(ta);snap();ta.focus();ta.select();
    let closed=false;const done=keep=>{if(closed||!ta.isConnected)return;closed=true;if(!keep){S0()}ta.remove();draw();renderProp();commit()};
    const S0=()=>{undo()};
    ta.addEventListener("input",()=>{n.t=ta.value;fit(n);draw();place()});
    ta.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&n.s!=="cls"){e.preventDefault();done(true)}else if(e.key==="Escape"){e.preventDefault();done(false)}e.stopPropagation()});
    ta.addEventListener("blur",()=>done(true));
  }
  svg.addEventListener("dblclick",ev=>{const nn=ev.target.closest("[data-nid]"),ee=ev.target.closest("[data-eid]");if(nn){st.sel={t:"n",id:nn.dataset.nid};draw();renderProp();inlineEdit(nn.dataset.nid)}else if(ee){st.sel={t:"e",i:+ee.dataset.eid};draw();renderProp();focusText()}});
  svg.addEventListener("pointerdown",ev=>{
    const d=get(),p=pt(ev),tg=(ev.target===svg&&document.elementFromPoint(ev.clientX,ev.clientY))||ev.target,nn=tg.closest&&tg.closest("[data-nid]"),ee=tg.closest&&tg.closest("[data-eid]");
    if(nn){const id=nn.dataset.nid;
      if(st.mode==="con"){
        if(!st.pend){st.pend=id;setHint("Now click the shape the arrow goes to.")}
        else if(st.pend!==id){snap();d.e.push({f:st.pend,t:id,st:el.closest("[data-kind]")&&el.closest("[data-kind]").dataset.kind==="class"?"line":"arr"});st.sel={t:"e",i:d.e.length-1};st.pend=null;setHint("Connected. Click another start shape, or switch to Select.");commit();renderProp()}
        draw();return}
      const now=Date.now();if(st.last&&st.last.id===id&&now-st.last.t<450){st.last=null;st.sel={t:"n",id};draw();renderProp();ev.preventDefault();st.pendEdit=id;return}st.last={id,t:now};
      st.sel={t:"n",id};const n=d.n.find(x=>x.id===id);st.drag={id,dx:p.x-n.x,dy:p.y-n.y,moved:false};
      try{svg.setPointerCapture(ev.pointerId)}catch(e){}
      ev.preventDefault();
    }else if(ee){st.sel={t:"e",i:+ee.dataset.eid}}
    else{st.sel=null;st.pend=null;if(st.mode==="con")setHint("Click the shape the arrow starts from.")}
    draw();renderProp();
  });
  svg.addEventListener("pointermove",ev=>{if(!st.drag)return;const d=get(),n=d.n.find(x=>x.id===st.drag.id);if(!n)return;const p=pt(ev);
    if(!st.drag.moved){snap();st.drag.moved=true}
    n.x=Math.round(Math.min(CW-n.w/2,Math.max(n.w/2,p.x-st.drag.dx))/2)*2;n.y=Math.round(Math.min(CH-n.h/2-(n.s==="actor"?14:0),Math.max(n.h/2,p.y-st.drag.dy))/2)*2;draw()});
  const up=()=>{if(st.drag){if(st.drag.moved)commit();st.drag=null}if(st.pendEdit){const id=st.pendEdit;st.pendEdit=null;setTimeout(()=>inlineEdit(id),30)}};
  svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
  draw();renderProp();
}

