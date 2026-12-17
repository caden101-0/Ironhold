/* ---------- selection / commands ---------- */
function setSel(us,b){for(const u of sel)if(u.ring)u.ring.visible=false;if(selB&&selB.ring)selB.ring.visible=false;
 sel=us||[];selB=b||null;selSlot=null;for(const u of sel)u.ring.visible=true;if(selB)selB.ring.visible=true;placing=null;orb.mode=false;panelSig='';}
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0);
function ground(x,y){ray.setFromCamera({x:x/innerWidth*2-1,y:-(y/innerHeight)*2+1},camera);const p=new T.Vector3();return ray.ray.intersectPlane(plane,p)?p:null;}
function pickEnt(gp,sx,sy){let best=null,bd=1e9;
 if(sx!==undefined)for(const u of units){if(u.dead||u.cls!=='air'||(u.team!=='p'&&!u.vis))continue;const v=new T.Vector3(u.pos.x,7,u.pos.z).project(camera),px=(v.x+1)/2*innerWidth,py=(1-v.y)/2*innerHeight,d=Math.hypot(px-sx,py-sy);if(d<44&&d<bd){bd=d;best=u;}}
 if(best)return best;bd=1e9;
 for(const u of units){if(u.dead||(u.team!=='p'&&!u.vis))continue;const d=Math.hypot(u.pos.x-gp.x,u.pos.z-gp.z);if(d<u.r+1.7&&d<bd){bd=d;best=u;}}
 if(best)return best;
 for(const b of buildings){if(b.dead||(b.team!=='p'&&!b.vis))continue;const d=Math.hypot(b.pos.x-gp.x,b.pos.z-gp.z);if(d<b.r+.8&&d<bd){bd=d;best=b;}}
 return best;}
function onScreen(u){const v=new T.Vector3(u.pos.x,0,u.pos.z).project(camera);return Math.abs(v.x)<1&&Math.abs(v.y)<1;}
function command(gp,ent){
 if(ent&&ent.team!=='p'){for(const u of sel)if((UD[u.type].m[ent.cls]||0)>0)u.order={t:'attack',target:ent};marker(ent.pos.x,ent.pos.z,0xff5050);return;}
 const n=sel.length,cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);
 sel.forEach((u,i)=>{u.order={t:'move',pos:{x:clamp(gp.x+((i%cols)-(cols-1)/2)*2.6,-MAP+2,MAP-2),z:clamp(gp.z+(Math.floor(i/cols)-(rows-1)/2)*2.6,-MAP+2,MAP-2)}};});
 marker(gp.x,gp.z,0x7dff9a);}
function slotAt(gp){let best=null,bd=5;for(const s of slots.p){if(s.taken)continue;const d=Math.hypot(s.x-gp.x,s.z-gp.z);if(d<bd){bd=d;best=s;}}return best;}
const slotOpen=s=>s.i<SL[tech.p-1],slotNeed=s=>{for(let t=1;t<=4;t++)if(s.i<SL[t-1])return t;return 4;};
function buildAt(s,t){if(!s||s.taken||!slotOpen(s)){toast('That pad is not available');return;}const c=BD[t].cost;if(res.p.s<c){toast('Not enough supplies');return;}
 res.p.s-=c;const b=addBuilding('p',t,s.x,s.z);s.taken=b;b.slot=s;setSel([],null);}
function placeAt(gp){let best=null,bd=1e9;
 for(const s of slots.p){if(s.taken||s.i>=SL[tech.p-1])continue;const d=Math.hypot(s.x-gp.x,s.z-gp.z);if(d<bd){bd=d;best=s;}}
 if(!best||bd>7){toast('Tap a glowing slot');return;}
 const t=placing,c=BD[t].cost;if(res.p.s<c){toast('Not enough supplies');return;}
 res.p.s-=c;const b=addBuilding('p',t,best.x,best.z);best.taken=b;b.slot=best;placing=null;panelSig='';}
function tap(x,y,btn){
 if(state!=='play')return;const gp=ground(x,y);if(!gp)return;
 if(orb.mode==='heal'){firePulse(gp);return;}
 if(orb.mode){fireOrbital(gp);return;}
 if(placing){placeAt(gp);return;}
 const ent=pickEnt(gp,x,y);
 if(btn===2){if(sel.length)command(gp,ent);return;}
 if(ent&&ent.team==='p'){const now=performance.now();
  if(ent.kind==='u'){if(lastTap.type===ent.type&&now-lastTap.t<400){setSel(units.filter(u=>u.team==='p'&&!u.dead&&u.type===ent.type&&onScreen(u)));lastTap={t:0,type:''};return;}
   lastTap={t:now,type:ent.type};setSel([ent]);}
  else setSel([],ent);return;}
 if(!ent){const s=slotAt(gp);if(s){if(slotOpen(s)){setSel([],null);selSlot=s;panelSig='';return;}if(!sel.length){toast('Locked. Upgrade your Command Base to Tech '+slotNeed(s)+'.');return;}}}
 if(sel.length){command(gp,ent);return;}
 setSel([],null);}
function boxSelect(x0,y0,x1,y1){const l=Math.min(x0,x1),r=Math.max(x0,x1),t=Math.min(y0,y1),b=Math.max(y0,y1);const out=[];
 for(const u of units){if(u.team!=='p'||u.dead)continue;const v=new T.Vector3(u.pos.x,u.cls==='air'?7:1,u.pos.z).project(camera);const sx=(v.x+1)/2*innerWidth,sy=(1-v.y)/2*innerHeight;if(sx>=l&&sx<=r&&sy>=t&&sy<=b)out.push(u);}
 if(out.length)setSel(out);}
const selectArmy=()=>{const a=units.filter(u=>u.team==='p'&&!u.dead);if(a.length)setSel(a);else toast('No units');};

/* ---------- input ---------- */
let rotBtn=0;
try{for(const b of document.querySelectorAll('#rotb button')){const r=+b.dataset.r;b.addEventListener('pointerdown',e=>{e.stopPropagation();if(r)rotBtn=r;else cam.yaw=0;});}}catch(_){}
addEventListener('pointerup',()=>rotBtn=0);addEventListener('pointercancel',()=>rotBtn=0);
const ptrs=new Map(),keys={};let pinch0=null,drag=null,multi=false,lastPan=null;
const pang=()=>{const a=[...ptrs.values()];return Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x);};
const pdist=()=>{const a=[...ptrs.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1;};
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId);}catch(_){}
 ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,btn:e.button,mouse:e.pointerType==='mouse',moved:false});
 if(ptrs.size>=2){multi=true;pinch0={d:pdist(),z:cam.zoom,a:pang(),y:cam.yaw||0};drag=null;$('selbox').style.display='none';}
 else{drag=e.pointerType==='mouse'?(e.button===0?'box':e.button===1?'pan':'cmd'):(boxMode?'box':'pan');}});
cv.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(ptrs.size>=2&&pinch0){cam.zoom=clamp(pinch0.z*pinch0.d/pdist(),.55,2.4);let da=pinch0.a-pang();da=Math.atan2(Math.sin(da),Math.cos(da));cam.yaw=pinch0.y+da;return;}
 if(!p.moved&&Math.hypot(p.x-p.sx,p.y-p.sy)>9)p.moved=true;if(!p.moved)return;
 if(drag==='pan'){const k=58.8*cam.zoom/innerHeight;panWorld(-dx*k,-dy*k*1.29);}
 else if(drag==='box'){const s=$('selbox').style;s.display='block';s.left=Math.min(p.sx,p.x)+'px';s.top=Math.min(p.sy,p.y)+'px';s.width=Math.abs(p.x-p.sx)+'px';s.height=Math.abs(p.y-p.sy)+'px';}});
function up(e){const p=ptrs.get(e.pointerId);if(!p)return;ptrs.delete(e.pointerId);
 $('selbox').style.display='none';
 if(multi){if(ptrs.size===0){multi=false;pinch0=null;}return;}
 if(e.type==='pointercancel'){return;}
 if(!p.moved)tap(p.x,p.y,p.mouse?p.btn:0);
 else if(drag==='box')boxSelect(p.sx,p.sy,p.x,p.y);}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{cam.zoom=clamp(cam.zoom*(1+e.deltaY*.001),.55,2.4);e.preventDefault();},{passive:false});
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(e.key==='Escape'||e.key.toLowerCase()==='x'){if(!placing&&!orb.mode)setSel([],null);placing=null;orb.mode=false;panelSig='';}if(e.key.toLowerCase()==='q')selectArmy();});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0;});
$('bArmy').onclick=selectArmy;
$('bBox').onclick=()=>{boxMode=!boxMode;$('bBox').textContent='Box Select: '+(boxMode?'On':'Off');$('bBox').className=boxMode?'on':'';};
$('bOrb').onclick=()=>{if(state!=='play')return;if(orb.cd>0){toast('Orbital Strike recharging');return;}placing=null;orb.mode=orb.mode==='strike'?false:'strike';panelSig='';};
$('bHeal').onclick=()=>{if(state!=='play')return;if(orb.hcd>0){toast('Repair Pulse recharging');return;}placing=null;orb.mode=orb.mode==='heal'?false:'heal';panelSig='';};
$('bRe').onclick=resetGame;
const mm=$('mm');let mmDown=false;
function mmGo(e){const r=mm.getBoundingClientRect();cam.x=clamp((e.clientX-r.left)/r.width*MAP*2-MAP,-MAP+10,MAP-10);cam.z=clamp((e.clientY-r.top)/r.height*MAP*2-MAP,-MAP+10,MAP-10);}
mm.addEventListener('pointerdown',e=>{mmDown=true;try{mm.setPointerCapture(e.pointerId);}catch(_){}mmGo(e);});
mm.addEventListener('pointermove',e=>{if(mmDown)mmGo(e);});
mm.addEventListener('pointerup',()=>mmDown=false);mm.addEventListener('pointercancel',()=>mmDown=false);

/* ---------- panel ---------- */
const ICON={
 dmg:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="13" fill="none" stroke="#ffd36b" stroke-width="3"/><circle cx="24" cy="24" r="4" fill="#ffd36b"/><path d="M24 3v11M24 34v11M3 24h11M34 24h11" stroke="#ffd36b" stroke-width="3" stroke-linecap="round"/></svg>',
 arm:'<svg viewBox="0 0 48 48"><path d="M24 4 L40 10 V24 C40 34 33 41 24 45 C15 41 8 34 8 24 V10 Z" fill="#2c5590" stroke="#ffd36b" stroke-width="3" stroke-linejoin="round"/><path d="M24 11 V39 M13 20 H35" stroke="#ffd36b" stroke-width="2.5" opacity=".75"/></svg>',
 spd:'<svg viewBox="0 0 48 48"><path d="M9 11 L23 24 L9 37 M25 11 L39 24 L25 37" fill="none" stroke="#ffd36b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const BADGE={
 inf:'<svg viewBox="0 0 16 16"><circle cx="8" cy="5" r="3.2" fill="#9fd0ff"/><path d="M2 15 C2 9.5 14 9.5 14 15 Z" fill="#9fd0ff"/></svg>',
 air:'<svg viewBox="0 0 16 16"><path d="M8 1 L10 6 L15 9 L15 11 L10 10 L9.5 14 L11 15 L5 15 L6.5 14 L6 10 L1 11 L1 9 L6 6 Z" fill="#9fd0ff"/></svg>',
 veh:'<svg viewBox="0 0 16 16"><rect x="1" y="9" width="14" height="5" rx="2" fill="#9fd0ff"/><rect x="4" y="5" width="7" height="4" fill="#9fd0ff"/><rect x="10" y="6" width="5.5" height="1.8" fill="#9fd0ff"/></svg>'};
function upBtn(cls,k){const key=cls+'_'+k,b=document.createElement('button');b.className='cb ub';b.dataset.k='r:'+key;
 b.innerHTML='<div class="ic">'+ICON[k]+'<span class="bd">'+BADGE[cls]+'</span><div class="pr"></div></div><div class="pp"><s></s><s></s></div><div class="nm"></div><div class="ds"></div><div class="cs"></div>';
 b.onclick=()=>startResearch(selB,key);return b;}
let upSig='';
function updStrip(){const keys=Object.keys(ups.p).filter(k=>ups.p[k]>0),sig=keys.map(k=>k+ups.p[k]).join();if(sig===upSig)return;upSig=sig;
 $('upstrip').innerHTML=keys.map(k=>{const l=ups.p[k];return '<div class="us">'+ICON[k.slice(4)]+'<span class="bd">'+BADGE[k.slice(0,3)]+'</span><div class="pp">'+'<s class="f"></s>'.repeat(l)+'<s></s>'.repeat(2-l)+'</div></div>';}).join('');}
const CI={reactor:'<path d="M12 3l8 4v6c0 4-3.5 7-8 8-4.5-1-8-4-8-8V7z"/><path d="M12 8v8M8 12h8"/>',supply:'<rect x="4" y="9" width="16" height="9"/><path d="M4 9l8-5 8 5M9 18v-5h6v5"/>',barracks:'<rect x="3" y="8" width="18" height="11"/><path d="M7 8V5h10v3M10 19v-5h4v5"/>',depot:'<rect x="2" y="9" width="20" height="8"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="18" r="2.2"/><path d="M13 9V6h6"/>',airpad:'<circle cx="12" cy="12" r="9"/><path d="M12 6l3 6h-6zM12 12v6"/>',
 star:'<path d="M12 3l2.6 6 6.4.6-4.8 4.3 1.4 6.3L12 17l-5.6 3.2 1.4-6.3L3 9.6 9.4 9z"/>',plus:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>',stop:'<rect x="6" y="6" width="12" height="12"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',up:'<path d="M12 20V6M6 12l6-6 6 6"/>'};
function cmdIcon(key){let g='';if(key.startsWith('b:'))g=CI[key.slice(2)]||CI.supply;else if(key.startsWith('u:')){const t=key.slice(2),c=UD[t]&&UD[t].cls;return '<span class="ci">'+(BADGE[c]||BADGE.inf)+'</span>';}
 else if(key.startsWith('a:'))g=CI.star;else if(key==='f')g=CI.plus;else if(key==='stop')g=CI.stop;else if(key==='desel'||key==='cancel')g=CI.x;else if(key==='t:up')g=CI.up;
 return g?'<span class="ci"><svg viewBox="0 0 24 24" fill="none" stroke="#cfe3ff" stroke-width="1.7" stroke-linejoin="round">'+g+'</svg></span>':'';}
function cbtn(name,sub,key,fn){const b=document.createElement('button');b.className='cb';b.dataset.k=key;b.innerHTML=cmdIcon(key)+'<b>'+name+'</b><i>'+sub+'</i>';b.onclick=fn;return b;}
const costTxt=D=>D.cost+' supplies'+(D.pw?' + '+D.pw+' power':'');
function lockBtn(b,need){if(tech.p<need){b.dataset.lock=1;b.querySelector('i').textContent='Needs Tech '+need;}return b;}
function buildPanel(){const box=$('pbtns');box.innerHTML='';
 if(orb.mode){box.appendChild(cbtn('Cancel','Esc','cancel',()=>{orb.mode=false;panelSig='';}));return;}
 if(placing){box.appendChild(cbtn('Cancel','Stop placing','cancel',()=>{placing=null;panelSig='';}));return;}
 if(selB&&selB.team==='p'&&selB.built){
  if(selB.type==='base'){const n=tech.p+1;if(n<=4){const c=TC[n-1],bt=cbtn('Tech '+n,selB.techUp?'Upgrading '+Math.floor(selB.techUp.t/selB.techUp.dur*100)+'%':c[0]+' supplies + '+c[1]+' power','t:up',()=>startTech(selB));box.appendChild(bt);}box.appendChild(lockBtn(cbtn(FAC.p.n.hero,costTxt(UD.hero)+'. Only one','u:hero',()=>queueUnit(selB,'hero')),2));}
  else if(selB.type==='barracks')for(const t of['marine','rocket','sniper'])box.appendChild(lockBtn(cbtn(FAC.p.n[t],costTxt(UD[t]),'u:'+t,()=>queueUnit(selB,t)),UD[t].tech));
  else if(selB.type==='depot')for(const t of['hog','tank','rtruck','hunter','heavy','mortar'])box.appendChild(lockBtn(cbtn(FAC.p.n[t],costTxt(UD[t]),'u:'+t,()=>queueUnit(selB,t)),UD[t].tech));
  else if(selB.type==='airpad')for(const t of['heli','gunship','bomber'])box.appendChild(lockBtn(cbtn(FAC.p.n[t],costTxt(UD[t]),'u:'+t,()=>queueUnit(selB,t)),UD[t].tech));
  if(selB.type==='barracks'||selB.type==='depot'||selB.type==='airpad'){const cls=selB.type==='barracks'?'inf':selB.type==='depot'?'veh':'air';for(const k of['dmg','arm','spd'])box.appendChild(upBtn(cls,k));}}
 else if(selSlot){for(const t of['reactor','supply','barracks','depot','airpad']){const s=selSlot;box.appendChild(lockBtn(cbtn(BD[t].name,BD[t].cost+' supplies. '+BD[t].d,'b:'+t,()=>buildAt(s,t)),BD[t].tech));}}
 else if(sel.length){const seen=new Set();
  for(const u of sel){if(seen.has(u.type)||!ABIL[u.type])continue;seen.add(u.type);const A=ABIL[u.type],ty=u.type;
   box.appendChild(cbtn(A.n,ABD[A.k],'a:'+ty,()=>{let n=0;for(const x of sel)if(x.type===ty&&useAbility(x))n++;if(!n)toast(A.k==='nade'?'No enemy in range':'Recharging');}));}
  if(sel.some(u=>u.sol))box.appendChild(cbtn('Reinforce','','f',()=>{const n=reinforce(sel,'p');if(!n)toast(sel.some(u=>missing(u))?'Not enough supplies':'Squads are full');}));
  box.appendChild(cbtn('Stop','Halt orders','stop',()=>{for(const u of sel)u.order={t:'idle'};}));
  box.appendChild(cbtn('Deselect','Clear selection','desel',()=>setSel([],null)));}}
function updPanel(){
 updStrip();
 const sig=(selB?selB.id+':'+selB.built+':'+tech.p+(selB.techUp?'u':''):'')+'|'+(sel.length?'U'+[...new Set(sel.map(u=>u.type))].sort().join():'')+'|'+(selSlot?selSlot.i+':'+tech.p:'')+'|'+(placing||'')+'|'+orb.mode;
 if(sig!==panelSig){panelSig=sig;buildPanel();}
 let info='';
 if(orb.mode)info=orb.mode==='heal'?'Tap the map to heal your units there.':'Tap the map to call the Orbital Strike.';
 else if(placing)info='Tap a glowing slot to build a '+BD[placing].name+'.';
 else if(selSlot)info='Build pad '+(selSlot.i+1)+'. Pick a building.';
 else if(selB){const b=selB;info=(b.team==='p'?'':FAC[b.team].name+' ')+BD[b.type].name+'  HP '+Math.max(0,Math.ceil(b.hp))+'/'+b.maxhp;
  if(!b.built)info+='  Building '+Math.floor(b.prog*100)+'%';
  else if(b.queue.length)info+='  Training '+FAC.p.n[b.queue[0]]+' '+Math.floor(b.qp/UD[b.queue[0]].t*100)+'%'+(b.queue.length>1?' (+'+(b.queue.length-1)+' queued)':'');
  else if(b.type==='base')info+='  Upgrade to unlock more pads';if(b.research)info+='  Researching '+upName(b.research.key)+' '+Math.floor(b.research.t/b.research.dur*100)+'%';}
 else if(sel.length){const c={};let hp=0,mx=0;for(const u of sel){c[u.type]=(c[u.type]||0)+1;hp+=u.hp;mx+=u.maxhp;}
  info=Object.keys(c).map(k=>FAC.p.n[k]+' x'+c[k]).join(', ')+'  HP '+Math.floor(hp/mx*100)+'%';const men=sel.reduce((n,u)=>n+(u.sol?u.sol.filter(x=>x.alive).length:0),0);if(men)info+='  ('+men+' men)';}
 if(!orb.mode&&!placing)info=selSlot?info:(selB&&selB.team==='p'&&selB.built&&selB.type==='base')?'Upgrade the base to unlock more pads. Tap a pad to build.':'';$('pinfo').textContent=info;
 for(const b of $('pbtns').querySelectorAll('button')){const k=b.dataset.k||'';let ok=true;
  if(k.startsWith('b:'))ok=res.p.s>=BD[k.slice(2)].cost;
  else if(k.startsWith('u:')){const D=UD[k.slice(2)];ok=res.p.s>=D.cost&&res.p.w>=D.pw&&popUsed('p')+D.pop<=popCap('p');}
  if(k.startsWith('r:')){const key=k.slice(2),kd=key.slice(4),l=ups.p[key]||0,pd=pend.p[key],rs=selB.research&&selB.research.key===key?selB.research:null;
   b.querySelector('.nm').textContent=UP[kd].n;b.querySelector('.ds').textContent=UP[kd].d;
   b.querySelector('.cs').textContent=rs?'Researching '+Math.floor(rs.t/rs.dur*100)+'%':pd?'Researching elsewhere':l>=2?'Maxed':(l>=1&&tech.p<2)?'Needs Tech 2':UP.c[l][0]+' + '+UP.c[l][1]+' power';
   b.querySelectorAll('.pp s').forEach((x,i)=>x.className=i<l?'f':'');
   b.querySelector('.pr').style.height=(rs?Math.floor(rs.t/rs.dur*100):0)+'%';
   ok=l<2&&(l<1||tech.p>=2)&&!pd&&!selB.research&&res.p.s>=UP.c[l][0]&&res.p.w>=UP.c[l][1];b.classList.toggle('on',!!pd);}
  if(k.startsWith('a:')){const ty=k.slice(2),us=sel.filter(u=>u.type===ty&&!u.dead),rd=us.filter(u=>!(u.abCd>0)).length,mn=Math.min(...us.map(u=>u.abCd>0?u.abCd:0));
   b.querySelector('i').textContent=rd?ABD[ABIL[ty].k]+(us.length>1?' ('+rd+'/'+us.length+')':''):'Ready in '+Math.ceil(mn)+'s';ok=rd>0;}
  if(k==='f'){const ms=sel.reduce((n,u)=>n+missing(u),0);b.querySelector('i').textContent=ms?ms+' fallen, '+ms*REINF+' supplies':'Squads full';ok=ms>0&&res.p.s>=REINF;}
  if(b.dataset.lock)ok=false;if(k==='t:up'){ok=!selB.techUp&&res.p.s>=TC[tech.p][0]&&res.p.w>=TC[tech.p][1];b.querySelector('i').textContent=selB.techUp?'Upgrading '+Math.floor(selB.techUp.t/selB.techUp.dur*100)+'%':TC[tech.p][0]+' supplies + '+TC[tech.p][1]+' power';}
  b.classList.toggle('off',!ok);}
 orb.mx=Math.max(orb.mx||20,orb.cd);orb.hmx=Math.max(orb.hmx||30,orb.hcd);
 $('bOrb').querySelector('.t').innerHTML=orb.cd>0?'Orbital<br>'+Math.ceil(orb.cd)+'s':'Orbital<br>READY';$('bOrb').style.setProperty('--p',1-orb.cd/orb.mx);
 $('bOrb').className='rg'+(orb.mode==='strike'?' on':(orb.cd>0?' off':''));
 $('bHeal').querySelector('.t').innerHTML=orb.hcd>0?'Pulse<br>'+Math.ceil(orb.hcd)+'s':'Pulse<br>READY';$('bHeal').style.setProperty('--p',1-orb.hcd/orb.hmx);
 $('bHeal').className='rg h'+(orb.mode==='heal'?' on':(orb.hcd>0?' off':''));
 updCard();updGrp();}
function hpc(f){return f<.33?' low':f<.66?' mid':'';}
const csig={};function setC(id,html){if(csig[id]===html)return;csig[id]=html;$(id).innerHTML=html;}
function updCard(){let port='',h='';
 if(selB){const b=selB,f=Math.max(0,b.hp)/b.maxhp;port=b.type==='base'?CI.reactor:CI[b.type]||CI.supply;port='<svg viewBox="0 0 24 24" fill="none" stroke="#cfe3ff" stroke-width="1.5">'+port+'</svg>';
  h='<h3>'+BD[b.type].name+'</h3><p>'+(b.team==='p'?'Your building':FAC[b.team].name+' building')+'</p><div class="hpb'+hpc(f)+'"><i style="width:'+Math.round(f*100)+'%"></i></div>'+
   '<p style="margin-top:6px">'+(!b.built?'Building '+Math.floor(b.prog*100)+'%':b.queue&&b.queue.length?'Training '+FAC.p.n[b.queue[0]]+' '+Math.floor(b.qp/UD[b.queue[0]].t*100)+'%':b.techUp?'Upgrading tech '+Math.floor(b.techUp.t/b.techUp.dur*100)+'%':b.research?'Researching '+upName(b.research.key)+' '+Math.floor(b.research.t/b.research.dur*100)+'%':'HP '+Math.max(0,Math.ceil(b.hp))+' / '+b.maxhp)+'</p>';}
 else if(sel.length){let hp=0,mx=0,men=0;const c={};for(const u of sel){hp+=u.hp;mx+=u.maxhp;c[u.type]=(c[u.type]||0)+1;if(u.sol)men+=u.sol.filter(x=>x.alive).length;}
  const ts=Object.keys(c),u0=sel[0],f=hp/mx,nm=ts.length===1?FAC.p.n[ts[0]]+(sel.length>1?' x'+sel.length:''):sel.length+' units ('+ts.length+' types)';
  port='<svg viewBox="0 0 16 16">'+BADGE[u0.cls].replace(/<svg[^>]*>|<\/svg>/g,'')+'</svg>';
  const cl=ts.length===1?u0.cls:null,lv=k=>cl?lvl('p',cl,k):0,pips=n=>'<span class="pp">'+'<s class="f"></s>'.repeat(n)+'<s></s>'.repeat(2-n)+'</span>';
  let sold='';if(sel.length===1&&u0.sol)sold='<div class="sold">'+u0.sol.map(x=>'<s class="'+(x.alive?'':'d')+'"><i style="height:'+(x.alive?Math.round(x.hp/x.maxhp*100):0)+'%"></i></s>').join('')+'</div>';
  h='<h3>'+nm+'</h3><p>'+(cl?({inf:'Infantry',veh:'Vehicle',air:'Aircraft'})[cl]:'Mixed')+(men&&sel.length>1?' · '+men+' men':'')+'</p><div class="hpb'+hpc(f)+'"><i style="width:'+Math.round(f*100)+'%"></i></div>'+sold+
   (cl?'<div class="lvr"><b>Aim '+Math.round(100*hitChance(u0,{cls:'inf'},null,UD[u0.type].rng*.5))+'%</b> Wpn'+pips(lv('dmg'))+'Arm'+pips(lv('arm'))+'Spd'+pips(lv('spd'))+'</div>':'');}
 else{port='<svg viewBox="0 0 24 24" fill="none" stroke="#6d8fbf" stroke-width="1.5"><circle cx="12" cy="12" r="8"/><path d="M12 4v4M12 16v4M4 12h4M16 12h4"/></svg>';h='<h3>No selection</h3><p>Tap a unit or building.<br>Drag to pan, pinch to zoom.</p>';}
 setC('selcard','<div class="port">'+port+'</div><div style="flex:1;min-width:0">'+h+'</div>');}
function updGrp(){let h='';if(sel.length>1&&!selB){const g={};for(const u of sel){(g[u.type]=g[u.type]||[]).push(u);}
  for(const t in g){const a=g[t],hp=a.reduce((n,u)=>n+u.hp,0),mx=a.reduce((n,u)=>n+u.maxhp,0),f=hp/mx;h+='<div class="gc steel" data-t="'+t+'">'+BADGE[a[0].cls]+'<em>x'+a.length+'</em><div class="hpb'+hpc(f)+'"><i style="width:'+Math.round(f*100)+'%"></i></div></div>';}}
 if(csig.grp!==h){csig.grp=h;const gr=$('grp');gr.innerHTML=h;for(const el of gr.children)el.onclick=()=>{const t=el.dataset.t;setSel(sel.filter(u=>u.type===t));};}}
const HI={s:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffd36b" stroke-width="2"><path d="M12 3l8 4v6c0 4-3.5 7-8 8-4.5-1-8-4-8-8V7z"/></svg>',p:'<svg viewBox="0 0 24 24" fill="none" stroke="#7fd0ff" stroke-width="2"><path d="M13 2L5 14h6l-1 8 9-12h-6z"/></svg>',pop:'<svg viewBox="0 0 24 24" fill="none" stroke="#9fd0ff" stroke-width="2"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 1.5 6 5"/></svg>',t:'<svg viewBox="0 0 24 24" fill="none" stroke="#c9a3ff" stroke-width="2"><path d="M4 20V10l8-6 8 6v10zM9 20v-6h6v6"/></svg>'};
const hsig={};function setH(id,html){if(hsig[id]===html)return;hsig[id]=html;$(id).innerHTML=html;}
function updHud(){
 setH('rS',HI.s+'<div><small>SUPPLIES</small><b>'+Math.floor(res.p.s)+'</b><em>+'+sRate('p').toFixed(1)+'/s</em></div>');
 setH('rP',HI.p+'<div><small>POWER</small><b>'+Math.floor(res.p.w)+'</b><em>+'+wRate('p').toFixed(1)+'/s</em></div>');
 const pu=popUsed('p'),pc=popCap('p'),full=pu>=pc;$('rPop').classList.toggle('full',full);
 setH('rPop',HI.pop+'<div><small>POPULATION'+(full?' FULL':'')+'</small><b>'+pu+' / '+pc+'</b><div class="pbar"><i style="width:'+Math.min(100,Math.round(pu/pc*100))+'%"></i></div></div>');
 setH('rTech',HI.t+'<div><small>TECH</small><b>Level '+tech.p+'</b></div>');$('rS').dataset.t=tech.p;
 setH('rT','<div><small>TIME</small><b>'+fmt(time)+'</b></div>');}
const mmc=mm.getContext('2d');
function drawMM(){const k=150/(MAP*2),X=x=>(x+MAP)*k;mmc.fillStyle='#2b3b2c';mmc.fillRect(0,0,150,150);mmc.drawImage(mmF,0,0,150,150);
 for(const n of nodes){if(!n.g.visible)continue;mmc.fillStyle=n.owner?MMC[n.owner]:'#cfd6dd';const mx=X(n.x),my=X(n.z),k=n.kind;mmc.beginPath();if(k==='depot'){mmc.rect(mx-3,my-3,6,6);}else if(k==='relay'){mmc.moveTo(mx,my-4);mmc.lineTo(mx+3.6,my+3);mmc.lineTo(mx-3.6,my+3);mmc.closePath();}else if(k==='salvage'){mmc.moveTo(mx,my-4);mmc.lineTo(mx+3.5,my);mmc.lineTo(mx,my+4);mmc.lineTo(mx-3.5,my);mmc.closePath();}else if(k==='beacon'){for(let i=0;i<10;i++){const a=i*Math.PI/5-HP,r=i%2?2:4.6;mmc.lineTo(mx+Math.cos(a)*r,my+Math.sin(a)*r);}mmc.closePath();}else if(k==='camp'){mmc.rect(mx-3.5,my-1.2,7,2.4);mmc.rect(mx-1.2,my-3.5,2.4,7);}else{mmc.arc(mx,my,3.2,0,6.3);}mmc.fill();if(k==='radar'){mmc.strokeStyle=mmc.fillStyle;mmc.beginPath();mmc.arc(mx,my,5,0,6.3);mmc.stroke();}}
 for(const b of buildings){if(b.dead||(b.team!=='p'&&!b.vis))continue;mmc.fillStyle=MMC[b.team];const s=b.type==='base'?9:5;mmc.fillRect(X(b.pos.x)-s/2,X(b.pos.z)-s/2,s,s);}
 for(const u of units){if(u.dead||(u.team!=='p'&&!u.vis))continue;mmc.fillStyle=u.team==='p'?(u.ring.visible?'#7dff9a':'#8fd0ff'):u.team==='e'?'#e08fff':'#ffb060';mmc.fillRect(X(u.pos.x)-1.5,X(u.pos.z)-1.5,3,3);}
 mmc.strokeStyle='#fff';mmc.lineWidth=1;mmc.strokeRect(X(cam.x)-26*cam.zoom*k,X(cam.z)-18*cam.zoom*k,52*cam.zoom*k,36*cam.zoom*k);}

const killMesh=m=>{scene.remove(m);m.traverse(c=>{if(c.geometry&&!c.geometry.userData.shared)c.geometry.dispose();});};
function removeUI(e){scene.remove(e.ring);e.ring.geometry.dispose();e.ring.material.dispose();scene.remove(e.bar);e.bar.traverse(c=>{if(c.geometry)c.geometry.dispose();if(c.material)c.material.dispose();});}
function finishEnt(e){
 if(e.kind==='b'){removeUI(e);ruins.push({m:e.mesh,t:0,st:0});debris(e.pos.x,3,e.pos.z,e.type==='base'?30:16,e.team==='p'?0x56604a:0x6a3aa0,e.type==='base'?20:14);}
 else if(!e.sol&&(e.cls==='veh'||e.cls==='air')){removeUI(e);dropShadow(e);makeWreck(e);}
 else removeEnt(e);}
function debris(x,y,z,n,col,pw){for(let i=0;i<n;i++){const m=new T.Mesh(DG,mat(col)),sc=.25+Math.random()*.55;m.scale.set(sc,sc*(.5+Math.random()),sc);
  m.position.set(x+(Math.random()-.5)*2,y,z+(Math.random()-.5)*2);m.rotation.set(Math.random()*6,Math.random()*6,0);
  const a=Math.random()*6.28,v=pw*(.3+Math.random()*.7);scene.add(m);
  debs.push({m,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:pw*(.4+Math.random()*.6),sx:(Math.random()-.5)*14,sz:(Math.random()-.5)*14,t:0,life:3+Math.random()*2});}
 while(debs.length>160)scene.remove(debs.shift().m);}
const SMG=new T.SphereGeometry(1,8,6);SMG.userData.shared=true;
function smoke(x,y,z,col,r,life){const m=new T.Mesh(SMG,new T.MeshBasicMaterial({color:col,transparent:true}));m.position.set(x,y,z);m.scale.setScalar(r*.5);m.visible=visAt(x,z);addFx(m,life||1.3,.55,'smoke',r);}
function makeWreck(e){const m=e.mesh;if(m.userData.muzzles){launchParts(e);blast(new T.Vector3(e.pos.x,1.5,e.pos.z),4.5,0xffa040,.5);}m.rotation.order='YXZ';m.traverse(c=>{if(c.isMesh)c.material=charMat;});
 const src=e.lastSrc,a=src?Math.atan2(e.pos.x-src.x,e.pos.z-src.z):Math.random()*6.28,sp=3+Math.random()*3;
 wrecks.push({m,x:e.pos.x,y:e.cls==='air'?7:0,z:e.pos.z,vx:Math.sin(a)*sp,vz:Math.cos(a)*sp,vy:e.cls==='air'?1:13+Math.random()*5,sx:(Math.random()-.5)*7,sz:(Math.random()-.5)*7,t:0,landed:false,flip:Math.random()<.4,lift:0,h:Math.min(e.h,3),st:0});
 debris(e.pos.x,1.5,e.pos.z,e.type==='tank'?10:7,e.team==='p'?0x56604a:0x6a3aa0,13);}
function physics(dt){
 stepProj(dt);
 for(const q of shells){q.t+=dt;const k=Math.min(1,q.t/q.dur);
  q.m.position.set(q.sx+(q.tx-q.sx)*k,3*(1-k)+q.h*4*k*(1-k),q.sz+(q.tz-q.sz)*k);
  q.m.visible=visAt(q.m.position.x,q.m.position.z)||visAt(q.sx,q.sz);
  if(k>=1){q.done=true;scene.remove(q.m);impact(q);}}
 for(let i=shells.length-1;i>=0;i--)if(shells[i].done)shells.splice(i,1);
 for(const d of debs){d.t+=dt;const m=d.m;d.vy-=30*dt;m.position.x+=d.vx*dt;m.position.z+=d.vz*dt;m.position.y+=d.vy*dt;
  if(m.position.y<m.scale.y*.5){m.position.y=m.scale.y*.5;if(d.vy<-2)d.vy*=-.4;else d.vy=0;d.vx*=.8;d.vz*=.8;d.sx*=.5;d.sz*=.5;}
  m.rotation.x+=d.sx*dt;m.rotation.z+=d.sz*dt;m.visible=visAt(m.position.x,m.position.z);
  if(d.t>d.life){scene.remove(m);d.dead=true;}}
 debs=debs.filter(d=>!d.dead);
 for(const w of wrecks){w.t+=dt;const m=w.m;
  if(w.y>0||w.vy>0){w.vy-=30*dt;w.x+=w.vx*dt;w.z+=w.vz*dt;w.y+=w.vy*dt;m.rotation.x+=w.sx*dt;m.rotation.z+=w.sz*dt;
   if(w.y<=0){w.y=0;if(w.vy<-5){w.vy*=-.3;w.vx*=.6;w.vz*=.6;w.sx*=.4;w.sz*=.4;debris(w.x,.5,w.z,4,0x3a3a3a,6);}else w.vy=0;}}
  else{const f=Math.exp(-5*dt);w.vx*=f;w.vz*=f;w.x+=w.vx*dt;w.z+=w.vz*dt;
   if(!w.landed){w.landed=true;m.rotation.x=nrm(m.rotation.x);m.rotation.z=nrm(m.rotation.z);}
   const k=1-Math.exp(-6*dt);m.rotation.x+=((w.flip?0:.12)-m.rotation.x)*k;
   m.rotation.z+=((w.flip?(m.rotation.z<0?-Math.PI:Math.PI):.08)-m.rotation.z)*k;w.lift+=((w.flip?w.h:0)-w.lift)*k;}
  m.position.set(w.x,w.y+w.lift,w.z);m.visible=visAt(w.x,w.z);
  w.st-=dt;if(w.st<=0&&w.t<14){w.st=.22;smoke(w.x+(Math.random()-.5)*1.5,2.2,w.z+(Math.random()-.5)*1.5,(w.t<6&&Math.random()<.4)?0xff8030:0x2a2a2a,1.6,1.5);}
  if(w.t>16)w.done=true;}
 for(const w of wrecks)if(w.done)killMesh(w.m);wrecks.splice(0,wrecks.length,...wrecks.filter(w=>!w.done));
 for(const r of ruins){r.t+=dt;const k=Math.min(1,r.t/1.4),m=r.m;
  m.scale.y=Math.max(.08,1-.92*k);m.rotation.z=Math.sin(r.t*35)*.04*(1-k);m.rotation.x=Math.sin(r.t*29)*.03*(1-k);
  if(r.t>.4&&!r.ch){r.ch=true;m.traverse(c=>{if(c.isMesh)c.material=charMat;});}
  r.st-=dt;if(r.st<=0&&r.t<7){r.st=.2;smoke(m.position.x+(Math.random()-.5)*5,1+Math.random()*2,m.position.z+(Math.random()-.5)*5,0x333333,2.2,1.6);}
  m.visible=visAt(m.position.x,m.position.z);if(r.t>10)r.done=true;}
 for(const r of ruins)if(r.done)killMesh(r.m);ruins.splice(0,ruins.length,...ruins.filter(r=>!r.done));}
function suspend(u,dt){let S=u.sus;if(!S)S=u.sus={y:u.cls==='air'?7:0,vy:0,p:0,vp:0,r:0,vr:0,lx:u.pos.x,lz:u.pos.z,lf:u.face,sp:0,wh:0};
 if(dt<=0)return;
 const v=Math.hypot(u.pos.x-S.lx,u.pos.z-S.lz)/dt,w=nrm(u.face-S.lf)/dt,ns=S.sp+(v-S.sp)*Math.min(1,dt*8),acc=(ns-S.sp)/dt;
 S.lx=u.pos.x;S.lz=u.pos.z;S.lf=u.face;S.sp=ns;
 const hov=!!u.mesh.userData.hover,air=u.cls==='air',spd=Math.min(1,ns/8),lim=air?.35:.12;
 const pT=-clamp(acc*.01,-lim,lim)+(air?.12*spd:0),rT=clamp(w*ns*.004*(air?2:1),-lim,lim),yT=air?7+.35*Math.sin(time*2+u.id):(hov?.5+.12*Math.sin(time*3+u.id):0)+(Math.sin(u.pos.x*.9)+Math.sin(u.pos.z*.7+1))*.06*spd;
 S.vy+=(-110*(S.y-yT)-11*S.vy)*dt;S.y+=S.vy*dt;
 S.vp+=(-110*(S.p-pT)-11*S.vp)*dt;S.p+=S.vp*dt;
 S.vr+=(-110*(S.r-rT)-11*S.vr)*dt;S.r+=S.vr*dt;
 const m=u.mesh;m.rotation.order='YXZ';m.position.y=Math.max(0,S.y);m.rotation.x=S.p;m.rotation.z=S.r;
 S.wh+=ns*dt/.58;const ws=m.userData.wheels;if(ws)for(const x of ws)x.rotation.x=S.wh;}
function animateSol(s,dt){const A=s.an,P=s.mesh.userData.parts,k=1-Math.exp(-10*dt),k2=1-Math.exp(-28*dt);
 A.w+=(Math.min(1,s.mv/6)-A.w)*k;
 if(s.aimT>0)s.aimT-=dt;A.a+=((s.aimT>0?1:0)-A.a)*k;
 A.ph+=dt*(4+s.mv*.8);A.t+=dt;
 if(s.fireT>0)s.fireT-=dt;if(s.hitT>0)s.hitT-=dt;
 if(s.mesh.userData.lv===2&&s.mesh.userData.rig){rigPose(s,dt);s.mesh.position.y=0;return;}
 const sw=Math.sin(A.ph)*A.w,kick=Math.max(0,s.fireT)/.18,h=Math.max(0,s.hitT)/.3,a=A.a,fa=1-a;
 const Q={legL:[sw*.9-.1*a,0],legR:[-sw*.9+.1*a,0],
  armL:[fa*(-sw*.7-.1)-.9*a,.5*a-.5*h],armR:[fa*(sw*.7-.1)-.95*a+.25*kick,.5*h],
  body:[-.1*kick-.3*h+.05*a,0]};
 for(const n in Q){const p=P[n];p.rotation.x+=(Q[n][0]-p.rotation.x)*k2;p.rotation.z+=(Q[n][1]-p.rotation.z)*k2;}
 P.body.position.y=Math.sin(A.t*2)*.03*(1-A.w);
 s.mesh.position.y=Math.abs(Math.cos(A.ph))*A.w*.14;
 P.flash.visible=s.fireT>.11;}
function markTier(u){const t=lvl(u.team,u.cls,'dmg')+lvl(u.team,u.cls,'arm')+lvl(u.team,u.cls,'spd'),n=Math.ceil(t/2);
 if(u.pipN===n)return;u.pipN=n;
 if(u.pips){u.mesh.remove(u.pips);u.pips.traverse(c=>{if(c.geometry)c.geometry.dispose();});u.pips=null;}
 if(!n)return;const g=new T.Group(),col=u.team==='p'?0x7fd0ff:0xd89aff;
 for(let i=0;i<n;i++)gl(g,new T.BoxGeometry(.4,.4,.4),col,(i-(n-1)/2)*.6,0,0);
 g.position.y=u.h+.6;u.mesh.add(g);u.pips=g;}

