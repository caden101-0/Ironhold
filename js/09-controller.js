/* ---------- controller (Halo Wars layout) ---------- */
let paused=false;
const pad={free:false,aW:null,active:false,x:innerWidth/2,y:innerHeight/2,prev:{},aT:0,aPos:null,aDrag:false,aUI:false,hov:null,menu:null,loc:-1,rs:false,gp:false};
const xh=$('xh'),pm=$('pm');
function panWorld(rx,ry){const c=Math.cos(cam.yaw||0),sn=Math.sin(cam.yaw||0);cam.x+=rx*c+ry*sn;cam.z+=-rx*sn+ry*c;}
const GB=(c,t)=>'<span class="gb g'+c+'">'+t+'</span>';
function padHints(){const h=$('hints');if(!pad.active){h.style.display='none';return;}
 let t;if(pm.style.display==='flex')t=[['A','Select'],['B','Back'],['G','D-pad Move']];
 else if(orb.mode)t=[['A','Fire here'],['B','Cancel']];else if(placing)t=[['A','Place here'],['B','Cancel']];
 else if(sel.length)t=[['A','Move'],['X','Attack'],['Y','Ability'],['B','Deselect'],['G','RT Cycle'],['G','L3 Menu']];
 else if(selSlot&&!pad.wClosed&&!pad.free)t=[['A','Build'],['G','LS Pick'],['B','Close']];else if(selB&&!pad.wClosed&&!pad.free&&selB.built&&selB.team==='p')t=[['A','Choose'],['G','LS Pick'],['B','Close']];else if(selB||pad.free)t=[['A','Press button'],['G','L3 Menu/Camera'],['B','Back']];
 else t=[['A','Select'],['G','LB All'],['G','LS Move'],['G','RS Rotate/Zoom'],['G','L3 Menu'],['Y','Powers'],['G','D-pad Jump']];
 const k=t.map(a=>a.join('|')).join();if(h.dataset.k!==k){h.dataset.k=k;h.innerHTML=t.map(a=>{if(a[0]==='G'){const w=a[1].split(' ');return '<span>'+GB('G',w[0])+w.slice(1).join(' ')+'</span>';}return '<span>'+GB(a[0],a[0])+a[1]+'</span>';}).join('');}h.style.display='flex';}
function showMenu(title,items,body){pad.menu={items,i:0,title,body};drawMenu();pm.style.display='flex';}
function drawMenu(){const m=pad.menu;if(!m){pm.style.display='none';return;}const b=pm.querySelector('.box');
 b.innerHTML='<h2>'+m.title+'</h2>'+(m.body||'')+m.items.map((it,i)=>'<div class="it'+(i===m.i?' sel':'')+(it.off&&it.off()?' off':'')+'" data-i="'+i+'">'+it.t+'</div>').join('');
 b.querySelectorAll('.it').forEach(el=>el.onclick=()=>{m.i=+el.dataset.i;menuGo();});}
function closeMenu(){pad.menu=null;pm.style.display='none';paused=false;}
function menuGo(){const m=pad.menu;if(!m)return;const it=m.items[m.i];if(it.off&&it.off()){toast('Not ready');return;}it.fn();}
function leaderMenu(){showMenu('Leader Powers',[{t:'Orbital Strike '+(orb.cd>0?'('+Math.ceil(orb.cd)+'s)':'- ready'),off:()=>orb.cd>0,fn:()=>{closeMenu();placing=null;orb.mode='strike';panelSig='';}},{t:'Repair Pulse '+(orb.hcd>0?'('+Math.ceil(orb.hcd)+'s)':'- ready'),off:()=>orb.hcd>0,fn:()=>{closeMenu();placing=null;orb.mode='heal';panelSig='';}},{t:'Close',fn:closeMenu}]);}
function pauseMenu(){paused=true;showMenu('Paused',[{t:'Resume',fn:closeMenu},{t:'Restart match',fn:()=>{closeMenu();resetGame();}},{t:'Controls',fn:controlsMenu}]);}
function controlsMenu(){showMenu('Controls',[{t:'Back',fn:pauseMenu}],'<p>'+GB('A','A')+'Select / move (hold A and move the camera to drag-select)</p><p>'+GB('X','X')+'Attack / attack-move</p><p>'+GB('Y','Y')+'Special ability, or leader powers with nothing selected</p><p>'+GB('B','B')+'Cancel / deselect</p><p>'+GB('G','LS')+'Move the camera (crosshair stays in the middle) &nbsp; '+GB('G','RS')+'Left/right rotates, up/down zooms, click resets</p><p>'+GB('G','L3')+'Menu cursor on/off, to press buttons and the minimap</p><p>'+GB('G','LB')+'All units &nbsp; '+GB('G','RB')+'Units in view &nbsp; '+GB('G','RT')+'Cycle unit types</p><p>'+GB('G','LT')+'Hold for fast cursor and camera</p><p>'+GB('G','D-pad')+'L/R jump between bases, buildings and nodes, Up last alert, Down selection</p><p>'+GB('G','Start')+'Pause &nbsp; '+GB('G','Back')+'Objectives</p>');}
function objectivesMenu(){const bs=t=>buildings.find(b=>b.team===t&&b.type==='base'),dead=t=>{const b=bs(t);return !b||b.dead;},mine=nodes.filter(n=>n.owner==='p').length;
 showMenu('Objectives',[{t:'Close',fn:closeMenu}],'<p class="'+(dead('e')?'ok':'')+'">'+(dead('e')?'✔ ':'• ')+'Destroy the Vaelith base</p><p class="'+(dead('r')?'ok':'')+'">'+(dead('r')?'✔ ':'• ')+'Destroy the Rebel base</p><p>• Side objectives held: '+mine+' / '+nodes.length+'</p>'+['depot','relay','salvage','radar','beacon','camp'].map(k=>{const all=nodes.filter(n=>n.kind===k),own=all.filter(n=>n.owner==='p').length,inf={depot:'+4 supplies/s each',relay:'+1.5 supplies/s and +0.8 power/s each',salvage:'one-time +150 supplies, +25 power',radar:'reveals the map around it',beacon:'Orbital and Pulse recharge faster',camp:'beat the guards: free tank, rocket and marine squads'}[k];return '<p class="'+(own===all.length?'ok':'')+'">&nbsp;&nbsp;'+(own===all.length?'✔ ':'· ')+NKN[k]+' '+own+'/'+all.length+' - '+inf+'</p>';}).join('')+'<p>• Keep your base standing</p><p>Population '+popUsed('p')+' / '+popCap('p')+' · Tech '+tech.p+'</p>');}
function padLocs(){const o=[];const b=buildings.find(x=>x.team==='p'&&x.type==='base'&&!x.dead);if(b)o.push({x:b.pos.x,z:b.pos.z,b});for(const x of buildings)if(x.team==='p'&&!x.dead&&x!==b)o.push({x:x.pos.x,z:x.pos.z,b:x});for(const n of nodes)if(n.g.visible)o.push({x:n.x,z:n.z});return o;}
function jumpTo(L){cam.x=clamp(L.x,-MAP+8,MAP-8);cam.z=clamp(L.z,-MAP+8,MAP-8);if(L.b&&L.b.team==='p')setSel([],L.b);}
function padSelectLocal(){const a=units.filter(u=>u.team==='p'&&!u.dead&&onScreen(u));if(a.length)setSel(a);else toast('No units in view');}
function padCycleType(){const ty=[...new Set(units.filter(u=>u.team==='p'&&!u.dead).map(u=>u.type))].sort();if(!ty.length){toast('No units');return;}
 const cur=sel.length&&sel.every(u=>u.type===sel[0].type)?sel[0].type:null,n=ty[(ty.indexOf(cur)+1)%ty.length],a=units.filter(u=>u.team==='p'&&!u.dead&&u.type===n);setSel(a);
 const c=a.reduce((q,u)=>({x:q.x+u.pos.x/a.length,z:q.z+u.pos.z/a.length}),{x:0,z:0});cam.x=clamp(c.x,-MAP+8,MAP-8);cam.z=clamp(c.z,-MAP+8,MAP-8);toast(FAC.p.n[n]+' x'+a.length);}
function padAttack(){if(!sel.length){toast('Select units first');return;}const gp=ground(pad.x,pad.y);if(!gp)return;const ent=pickEnt(gp,pad.x,pad.y);
 if(ent&&ent.team!=='p'){command(gp,ent);return;}
 const n=sel.length,cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);sel.forEach((u,i)=>{u.order={t:'amove',pos:{x:clamp(gp.x+((i%cols)-(cols-1)/2)*2.6,-MAP+2,MAP-2),z:clamp(gp.z+(Math.floor(i/cols)-(rows-1)/2)*2.6,-MAP+2,MAP-2)}};});marker(gp.x,gp.z,0xff9a4a);}
function padAbility(){if(!sel.length||selB){leaderMenu();return;}let n=0;const seen=new Set();for(const u of sel){if(seen.has(u.type)||!ABIL[u.type])continue;seen.add(u.type);for(const x of sel)if(x.type===u.type&&useAbility(x))n++;}
 if(!seen.size)toast('No ability');else if(!n)toast('Abilities recharging');}
function padBack(){if(pad.menu){if(pad.menu.title==='Controls')pauseMenu();else closeMenu();return;}if(orb.mode||placing){orb.mode=false;placing=null;panelSig='';return;}if(pad.free){pad.free=false;if(!sel.length&&!selB)return;}if(sel.length||selB||selSlot)setSel([],null);}
function padRect(){let x0=Math.min(pad.aPos.x,pad.x),x1=Math.max(pad.aPos.x,pad.x),y0=Math.min(pad.aPos.y,pad.y),y1=Math.max(pad.aPos.y,pad.y);if(pad.aW){const M=150;if(x1-x0<M){const c=(x0+x1)/2;x0=c-M/2;x1=c+M/2;}if(y1-y0<M){const c=(y0+y1)/2;y0=c-M/2;y1=c+M/2;}}return[x0,y0,x1,y1];}

/* ---------- radial command wheel (controller) ---------- */
const WD={marine:'Basic infantry squad. Strong against infantry and aircraft. Can throw grenades (Y).',rocket:'Anti-vehicle rocket squad. Also hits aircraft.',sniper:'Long-range squad. Deadly against infantry.',hero:'Warden, a one-of-a-kind hero. Tough, hits hard and heals itself. Overdrive ability.',hog:'Fast scout car. Great against infantry.',tank:'Main battle tank. Strong against vehicles and buildings.',rtruck:'Rocket truck. Fires a long-range salvo.',hunter:'Tank hunter. Heavy damage to vehicles.',heavy:'Heavy tank. Slow, armoured and devastating.',mortar:'Artillery. Long range, area damage, cannot hit close targets.',heli:'Attack helicopter. Strafes ground units.',gunship:'Gunship. Fast and good against infantry.',bomber:'Heavy bomber. Carpet bombs vehicles and buildings.'};
const WIMG={};/* pictures go here later: WIMG['u:marine']='data:image/png;base64,...' */
const CLN={inf:'Infantry',veh:'Vehicle',air:'Air'},uplv=c=>(ups.p[c+'_dmg']||0)+(ups.p[c+'_arm']||0)+(ups.p[c+'_spd']||0);
function wItems(){const out=[];if(!selB&&!selSlot)return out;for(const b of $('pbtns').children){const k=b.dataset.k||'';if(!k||k==='cancel')continue;const o={b,k,off:b.classList.contains('off'),lock:b.dataset.lock?1:0,g:'L',st:0,cost:{},need:0};
  if(k.startsWith('u:')){const t=k.slice(2),D=UD[t];o.name=FAC.p.n[t];o.sub=CLN[D.cls]+(D.hero?' · Hero':'');o.cost={s:D.cost,w:D.pw,p:D.pop};o.desc=WD[t]||'';o.ic=BADGE[D.cls];o.st=uplv(D.cls);o.need=D.tech||(t==='hero'?2:1);o.verb='TRAIN';}
  else if(k.startsWith('b:')){const t=k.slice(2);o.name=BD[t].name;o.sub='Building';o.cost={s:BD[t].cost};o.desc=BD[t].d+'. Builds on the selected pad.';o.ic='<svg viewBox="0 0 24 24" fill="none" stroke="#e8f6ff" stroke-width="1.6">'+(CI[t]||CI.supply)+'</svg>';o.need=BD[t].tech||1;o.verb='BUILD';}
  else if(k==='t:up'){const c=TC[tech.p];o.name='Tech '+(tech.p+1);o.sub='Base upgrade';o.cost={s:c[0],w:c[1]};o.desc='Unlocks stronger units, more buildings and upgrades.';o.ic='<svg viewBox="0 0 24 24" fill="none" stroke="#e8f6ff" stroke-width="1.6">'+CI.up+'</svg>';o.verb='UPGRADE';}
  else if(k.startsWith('r:')){const key=k.slice(2),cl=key.slice(0,3),kd=key.slice(4),l=ups.p[key]||0;o.g='R';o.name=UP[kd].n;o.sub=CLN[cl]+' · Level '+l+'/2';o.cost=l<2?{s:UP.c[l][0],w:UP.c[l][1]}:{};o.desc=UP[kd].d+' for all '+CLN[cl].toLowerCase()+' units.';o.ic=ICON[kd];o.st=l;o.verb='RESEARCH';}
  else continue;out.push(o);}
 return out;}
function wAngles(it){const L=it.filter(o=>o.g==='L'),R=it.filter(o=>o.g==='R'),a=[];
 if(R.length){const ls=Math.min(215,Math.max(140,L.length*31)),rs=L.length>5?90:140;L.forEach((o,i)=>o.a=180+ls/2-(i+.5)*ls/L.length);R.forEach((o,i)=>o.a=-rs/2+(i+.5)*rs/R.length);}else it.forEach((o,i)=>o.a=-90+(i+.5)*360/it.length);}
const wR=$('rw');let wSig='';
/* icon pictures: assets/icons/<file>.svg|png (see assets/icons/README.md). Missing file = placeholder stays. */
function iconFile(k){if(k.startsWith('u:'))return'units/'+k.slice(2);if(k==='t:up')return'misc/tech';if(k==='b:supply')return'misc/supply';if(k.startsWith('b:'))return'buildings/'+k.slice(2);if(k.startsWith('r:'))return'upgrades/'+({dmg:'weapons',arm:'armor',spd:'speed'})[k.slice(-3)];return null;}
(function loadIcons(){if(typeof Image==='undefined')return;const keys=['t:up','b:supply','b:reactor','b:barracks','b:depot','b:airpad'];for(const t in UD)keys.push('u:'+t);for(const c of['inf','veh','air'])for(const kd of['dmg','arm','spd'])keys.push('r:'+c+'_'+kd);
 for(const k of keys){const f=iconFile(k);if(!f)continue;const tryExt=(exts)=>{if(!exts.length)return;const im=new Image(),url='assets/icons/'+f+'.'+exts[0];im.onload=()=>{WIMG[k]=url;wSig='';};im.onerror=()=>tryExt(exts.slice(1));im.src=url;};tryExt(['svg','png']);}})();
function wheelHide(){if(wR.style.display!=='none'&&wR.style.display!=='')wR.style.display='none';}
function wheelDraw(it,w){const o=it[w.i];if(!o)return;const sig=it.map(x=>x.k+x.off+x.lock+x.st+(x.sub)).join()+w.i+(selB&&selB.queue?selB.queue.length+':'+Math.floor((selB.qp||0)):'')+(selSlot?'s'+selSlot.i:'')+tech.p+res.p.s;
 wR.style.display='flex';if(sig===wSig)return;wSig=sig;
 wR.querySelector('.slots').innerHTML=it.map((x,i)=>{const a=x.a*Math.PI/180,img=WIMG[x.k];return '<div class="sl'+(i===w.i?' hot':'')+(x.off?' off':'')+(x.lock?' lock':'')+'" style="left:'+(50+Math.cos(a)*37)+'%;top:'+(50+Math.sin(a)*37)+'%"><div class="pic">'+(img?'<img src="'+img+'">':x.ic)+'</div>'+x.name.split(' ').slice(0,2).join(' ')+(x.st?'<div class="st">'+x.st+'</div>':'')+'</div>';}).join('');
 const c=o.cost,bad=o.lock?'Needs Tech '+o.need:o.off?(o.k.startsWith('r:')&&(ups.p[o.k.slice(2)]||0)>=2?'Maxed':'Not available yet'):'';
 const sbq=selB||{queue:[]},prod=selB&&selB.queue&&selB.queue.length?'<div class="hint" style="color:#9fd2ff">Training '+FAC.p.n[selB.queue[0]]+' '+Math.floor(selB.qp/UD[selB.queue[0]].t*100)+'%'+(selB.queue.length>1?' (+'+(selB.queue.length-1)+')':'')+'</div>':selB&&selB.research?'<div class="hint" style="color:#9fd2ff">Researching '+Math.floor(selB.research.t/selB.research.dur*100)+'%</div>':'';
 wR.querySelector('.core').innerHTML='<h2>'+o.name+'</h2><div class="sb">'+o.sub+'</div><div class="cost">'+(c.s!==undefined?'<span>'+HI.s+c.s+'</span>':'')+(c.w?'<span>'+HI.p+c.w+'</span>':'')+(c.p?'<span>'+HI.pop+c.p+'</span>':'')+'</div><div class="hint'+(bad?' bad':'')+'">'+(bad||'Ⓐ '+o.verb+' &nbsp; Ⓑ CLOSE')+'</div>'+prod;
 wR.querySelector('.side').innerHTML='<h3>'+o.name+'</h3>'+o.desc+'<small>'+(selB?BD[selB.type].name:'Build pad '+(selSlot.i+1))+(o.need>1?' · Tech '+o.need:'')+'</small>';}
function wheelStep(g,B,E,lx,ly){let it=wItems();if(!it.length){wheelHide();return false;}wAngles(it);const sk=selB||selSlot,w=pad.w=pad.w&&pad.w.b===sk?pad.w:{b:sk,i:0};if(w.i>=it.length)w.i=0;
 const m=Math.hypot(lx,ly);if(m>.5){const a=Math.atan2(ly,lx)*180/Math.PI;let best=0,bd=999;it.forEach((o,i)=>{let d=Math.abs(((a-o.a+540)%360)-180);if(d<bd){bd=d;best=i;}});w.i=best;}
 if(E(12)||E(14))w.i=(w.i+it.length-1)%it.length;if(E(13)||E(15))w.i=(w.i+1)%it.length;
 if(E(0)){const o=it[w.i];if(o.lock)toast('Needs Tech '+o.need);else o.b.click();}
 if(E(1))pad.wClosed=true;
 for(const i of[2,3,4,5,7])E(i);if(E(9))pauseMenu();
 wheelDraw(it,w);return true;}
function padPoll(dt){const gps=navigator.getGamepads?navigator.getGamepads():[];let g=null;for(const q of gps)if(q&&q.connected){g=q;break;}
 if(!g){if(pad.gp){pad.gp=false;toast('Controller disconnected');}return;}
 if(!pad.gp){pad.gp=true;pad.active=true;toast('Controller connected');}
 const B=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5)),E=i=>{const v=B(i),r=v&&!pad.prev[i];pad.prev[i]=v;return r;};
 const dz=(x,y)=>{const m=Math.hypot(x,y);if(m<.18)return[0,0];const k=(m-.18)/.82;return[x/m*k*k,y/m*k*k];};
 const fast=(g.buttons[6]&&g.buttons[6].value>.3)?2.4:1,ax=g.axes;
 const[lx,ly]=dz(ax[0]||0,ax[1]||0),[rx,ry]=dz(ax[2]||0,ax[3]||0);
 const anyIn=lx||ly||rx||ry||g.buttons.some(b=>b.pressed);if(anyIn&&!pad.active){pad.active=true;}
 // menu navigation
 if(pad.menu){wheelHide();const m=pad.menu;if(E(12))m.i=(m.i+m.items.length-1)%m.items.length,drawMenu();if(E(13))m.i=(m.i+1)%m.items.length,drawMenu();if(E(0))menuGo();if(E(1))padBack();if(E(9)){if(m.title==='Paused')closeMenu();}if(E(8)&&m.title==='Objectives')closeMenu();
  for(const i of[2,3,4,5,7,14,15])E(i);return;}
 // command wheel
 {const sk=selB||selSlot;if(sk!==pad.wB){pad.wB=sk;pad.wClosed=false;}}
 if(pad.active&&((selB&&selB.team==='p'&&selB.built)||selSlot)&&!placing&&!orb.mode&&!pad.wClosed&&!pad.free){if(wheelStep(g,B,E,lx,ly)){xh.style.display='none';return;}}else wheelHide();
 // cursor
 if(E(10)){pad.free=!pad.free;toast(pad.free?'Menu cursor':'Camera mode');}
 if(pad.free){pad.x=clamp(pad.x+lx*720*fast*dt,0,innerWidth);pad.y=clamp(pad.y+ly*720*fast*dt,0,innerHeight);}
 else{pad.x=innerWidth/2;pad.y=innerHeight/2;if(lx||ly)panWorld(lx*70*cam.zoom*fast*dt,ly*70*cam.zoom*fast*dt);}
 // camera
 if(E(11))cam.yaw=0;cam.yaw=(cam.yaw||0)-rx*1.7*fast*dt;cam.zoom=clamp(cam.zoom*(1+ry*1.3*fast*dt),.55,2.4);
 cam.x=clamp(cam.x,-MAP+8,MAP-8);cam.z=clamp(cam.z,-MAP+8,MAP-8);
 // hover
 const el=document.elementFromPoint(pad.x,pad.y),bt=el&&el.closest&&el.closest('button');
 if(pad.hov!==bt){if(pad.hov)pad.hov.classList.remove('padhov');pad.hov=bt;if(bt)bt.classList.add('padhov');}
 let cls='';if(!bt&&state==='play'){const gp=ground(pad.x,pad.y);if(gp){const e=pickEnt(gp,pad.x,pad.y);if(e)cls=e.team==='p'?'fr':'en';}}
 xh.className=cls;
 // A
 const A=B(0);if(A&&!pad.prev.a){pad.prev.a=true;pad.aT=performance.now();pad.aPos={x:pad.x,y:pad.y};pad.aW=pad.free?null:ground(pad.x,pad.y);pad.aDrag=false;pad.aUI=false;
   if(state!=='play'&&$('end').style.display!=='none'){resetGame();}
   else if(bt){bt.click();pad.aUI=true;}else if(el&&el.id==='mm'){mmGo({clientX:pad.x,clientY:pad.y});pad.aUI=true;}}
 else if(A&&!pad.aUI){if(pad.aW){const v=new T.Vector3(pad.aW.x,0,pad.aW.z).project(camera);pad.aPos={x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight};}if(!pad.aDrag&&performance.now()-pad.aT>260&&Math.hypot(pad.x-pad.aPos.x,pad.y-pad.aPos.y)>14)pad.aDrag=true;
   if(pad.aDrag){const r=padRect(),s=$('selbox').style;s.display='block';s.left=r[0]+'px';s.top=r[1]+'px';s.width=(r[2]-r[0])+'px';s.height=(r[3]-r[1])+'px';}}
 else if(!A&&pad.prev.a){pad.prev.a=false;$('selbox').style.display='none';if(!pad.aUI){if(pad.aDrag){const r=padRect();boxSelect(r[0],r[1],r[2],r[3]);}else tap(pad.x,pad.y,0);}pad.aDrag=false;}
 if(E(1))padBack();if(E(2))padAttack();if(E(3))padAbility();
 if(E(4)){selectArmy();}if(E(5))padSelectLocal();if(E(7))padCycleType();
 if(E(9))pauseMenu();if(E(8))objectivesMenu();
 if(E(14)||E(15)){const L=padLocs();if(L.length){const d=B(15)?1:-1;pad.loc=((pad.loc<0?0:pad.loc)+d+L.length)%L.length;jumpTo(L[pad.loc]);}}
 if(E(12)&&lastAlertPos){cam.x=lastAlertPos.x;cam.z=lastAlertPos.z;toast('Last alert');}
 if(E(13)){const t=sel.length?sel[0]:selB;if(t){cam.x=t.pos.x;cam.z=t.pos.z;}else{const L=padLocs();if(L[0])jumpTo(L[0]);}}
 xh.style.left=pad.x+'px';xh.style.top=pad.y+'px';}
function padUI(){xh.style.display=pad.active&&!pad.menu&&wR.style.display!=='flex'?'block':'none';padHints();}
addEventListener('pointermove',e=>{if(e.isTrusted&&pad.active&&(e.pointerType==='mouse'||e.pointerType==='touch')){pad.active=false;}},true);
addEventListener('pointerdown',e=>{if(e.isTrusted)pad.active=false;},true);

function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(viewerOn){vTick(dt);renderer.render(vScene,vCam);return;}padPoll(dt);padUI();if(!document.hidden&&!paused)update(dt);renderer.render(scene,camera);}
window.__g={AIS,projs,hitChance,pad,cam,selectArmy,padPoll,get paused(){return paused;},get sel(){return sel;},get selB(){return selB;},get orb(){return orb;},scene,nodes,vOpen,vShow,MODELS,cost,wrecks,ruins,get debs(){return debs;},damage,addUnit,corpses,startResearch,ups,pend,get units(){return units;},useAbility,reinforce,missing,ABIL,tech,startTech,SL,get buildings(){return buildings;},res,ai,slots,addBuilding,queueUnit,get state(){return state;},get time(){return time;},update,resetGame,tap,setSel,UD,BD};
resetGame();requestAnimationFrame(loop);

