/* ---------- enemy AI ---------- */
function aiThink(tm){
 const A=AIS[tm],r=res[tm];
 if(A.bo<A.order.length&&A.order[A.bo].startsWith('tech')){const eb=buildings.find(b=>b.team===tm&&b.type==='base'&&!b.dead);if(eb&&time>({tech2:110,tech3:330,tech4:560})[A.order[A.bo]]){if(eb.techUp)A.bo++;else startTech(eb);}}
 else if(A.bo<A.order.length){const t=A.order[A.bo];if(r.s>=BD[t].cost){const fs=slots[tm].filter(s=>!s.taken&&s.i<SL[tech[tm]-1]);
  if(fs.length){const s=fs[(Math.random()*fs.length)|0];r.s-=BD[t].cost;const b=addBuilding(tm,t,s.x,s.z);s.taken=b;b.slot=s;A.bo++;}}}
 const nx=A.order[A.bo],reserve=A.bo<8&&nx?(BD[nx]?BD[nx].cost:time>({tech2:110,tech3:330,tech4:560})[nx]?TC[+nx.slice(4)-1][0]:0):0;
 let pv=0,pi=0;for(const u of units)if(u.team==='p'&&!u.dead){if(u.cls==='veh')pv++;else pi++;}
 const vehHeavy=pv>pi;let pa=0;for(const u of units)if(u.team==='p'&&!u.dead&&u.cls==='air')pa++;
 for(const b of buildings){if(b.team!==tm||!b.built||b.dead||b.queue.length>=2)continue;let t=null;
  const rr=Math.random();
  if(b.type==='barracks')t=pa>=2&&rr<.6?'rocket':rr<(vehHeavy?.2:.4)?'marine':rr<(vehHeavy?.75:.7)?'rocket':'sniper';
  else if(b.type==='depot'){const dl=['hog','tank','tank','mortar','rtruck','hunter','heavy'].filter(x=>UD[x].tech<=tech[tm]);if(vehHeavy)dl.push('hunter','hunter');t=dl[(rr*dl.length)|0];}
  else if(b.type==='airpad'){const al=['heli','gunship','bomber'].filter(x=>UD[x].tech<=tech[tm]);t=al[(rr*al.length)|0];}
  if(t&&UD[t].tech>tech[tm])t=b.type==='barracks'?(rr<.5||tech[tm]<2?'marine':'rocket'):b.type==='depot'?(tech[tm]<2||rr<.4?'hog':'tank'):null;
  if(t){const D=UD[t];if(r.s-reserve>=D.cost&&r.w>=D.pw&&popUsed(tm)+D.pop<=popCap(tm))queueUnit(b,t);}}
 for(const b of buildings){if(b.team!==tm||!b.built||b.dead||b.research||time<150)continue;const cls=b.type==='barracks'?'inf':b.type==='depot'?'veh':b.type==='airpad'?'air':null;if(!cls)continue;
  for(const k of['dmg','arm','spd']){const key=cls+'_'+k,l=ups[tm][key]||0;if(l>=2||pend[tm][key]||(l>=1&&tech[tm]<2))continue;const c=UP.c[l];if(r.s-reserve>=c[0]+80&&r.w>=c[1]){startResearch(b,key);break;}}}
 const army=units.filter(u=>u.team===tm&&!u.dead&&!u.guard);
 if(!A.attacking&&time-A.alertT>8){const idle=army.filter(u=>u.order.t==='idle'&&u.cls!=='air');if(idle.length>=3){let bn=null,bd=1e9;for(const n of nodes){if(n.owner===tm)continue;const d=Math.hypot(n.x-BP[tm].x,n.z-BP[tm].z);if(d<bd){bd=d;bn=n;}}if(bn)for(const u of idle.slice(0,6))u.order={t:'amove',pos:{x:bn.x+(Math.random()-.5)*6,z:bn.z+(Math.random()-.5)*6}};}}
 {const eb=buildings.find(b=>b.team===tm&&b.type==='base'&&b.built&&!b.dead);if(eb&&tech[tm]>=2&&r.s>450&&r.w>=80)queueUnit(eb,'hero');}
 for(const u of army){const A=ABIL[u.type];if(A&&!(u.abCd>0)&&findTarget(u,UD[u.type].rng))useAbility(u);}
 if(time>200&&r.s>350){const hurt=army.filter(u=>missing(u)>0);if(hurt.length)reinforce(hurt,tm);}
const str=army.reduce((n,u)=>n+(u.sol?u.sol.filter(x=>x.alive).length:1),0);
 const tgtB=()=>{let best=null,bd=1e9;for(const b of buildings){if(b.team===tm||b.dead)continue;const d=Math.hypot(b.pos.x-BP[tm].x,b.pos.z-BP[tm].z)*(b.team==='p'?1:1.3);if(d<bd){bd=d;best=b;}}return best?{x:best.pos.x,z:best.pos.z}:{x:BP.p.x,z:BP.p.z};};
 if(!A.attacking&&str>=A.wave&&time>A.t0){A.attacking=true;A.wave=Math.min(34,A.wave+3);toast(tm==='r'?'Rebel assault incoming!':'Enemy assault incoming!');const p=tgtB();for(const u of army)u.order={t:'amove',pos:{x:p.x,z:p.z}};}
 else if(A.attacking){if(str<=2){A.attacking=false;for(const u of army)u.order={t:'amove',pos:{x:RAL[tm].x,z:RAL[tm].z}};}
  else{const p=tgtB();for(const u of army)if(u.order.t==='idle')u.order={t:'amove',pos:{x:p.x,z:p.z}};}}
 else if(time-A.alertT<8&&A.alertPos){for(const u of army)if(u.order.t==='idle')u.order={t:'amove',pos:{x:A.alertPos.x,z:A.alertPos.z}};}}

/* ---------- orbital ---------- */
function firePulse(p){
 if(orb.hcd>0){toast('Repair Pulse recharging');orb.mode=false;panelSig='';return;}
 orb.hcd=90;orb.mode=false;panelSig='';let n=0;
 for(const u of units){if(u.dead||u.team!=='p'||Math.hypot(u.pos.x-p.x,u.pos.z-p.z)>13)continue;n++;
  if(u.sol){reinforce([u],'p',true);for(const x of u.sol)if(x.alive)x.hp=x.maxhp;let h=0;for(const x of u.sol)if(x.alive)h+=x.hp;u.hp=h;}else u.hp=Math.min(u.maxhp,u.hp+u.maxhp*.6);}
 for(const b of buildings)if(!b.dead&&b.team==='p'&&Math.hypot(b.pos.x-p.x,b.pos.z-p.z)<13)b.hp=Math.min(b.maxhp,b.hp+b.maxhp*.4);
 const sh=new T.Mesh(new T.RingGeometry(.9,1,40),new T.MeshBasicMaterial({color:0x7dff9a,transparent:true,side:T.DoubleSide}));sh.rotation.x=-HP;sh.position.set(p.x,.4,p.z);addFx(sh,.9,.8,'shock');
 blast(new T.Vector3(p.x,1,p.z),6,0x7dff9a,.6);toast(n?'Repair Pulse: '+n+' units healed':'Repair Pulse used');}
function fireOrbital(p){
 if(orb.cd>0){toast('Orbital Strike recharging');orb.mode=false;panelSig='';return;}
 orb.cd=75;orb.mode=false;panelSig='';const q={x:p.x,z:p.z};
 const w=new T.Mesh(new T.RingGeometry(7.2,8,36),new T.MeshBasicMaterial({color:0xff4040,transparent:true,side:T.DoubleSide}));w.rotation.x=-HP;w.position.set(q.x,.25,q.z);
 addFx(w,1.3,.9,'warn',0,()=>strike(q));}
function strike(q){
 const bm=new T.Mesh(new T.CylinderGeometry(3,3,140,12),new T.MeshBasicMaterial({color:0xbfefff,transparent:true}));bm.position.set(q.x,70,q.z);addFx(bm,.8,.9,'beam');
 blast(new T.Vector3(q.x,1,q.z),9,0xdff6ff,.7,true);
 debris(q.x,1,q.z,26,0x6b5a45,18);
 const sh=new T.Mesh(new T.RingGeometry(.9,1,40),new T.MeshBasicMaterial({color:0xdff6ff,transparent:true,side:T.DoubleSide}));sh.rotation.x=-HP;sh.position.set(q.x,.4,q.z);addFx(sh,.6,.8,'shock');
 const sc=new T.Mesh(new T.CircleGeometry(7,24),new T.MeshBasicMaterial({color:0x000000,transparent:true}));sc.rotation.x=-HP;sc.position.set(q.x,.06,q.z);addFx(sc,25,.5,'fade');
 for(const e of units.concat(buildings)){if(e.dead||e.team==='p')continue;if(e.sol){for(const s of e.sol)if(s.alive&&Math.hypot(s.x-q.x,s.z-q.z)<=8)damage(e,320,s,q,true);}else if(Math.hypot(e.pos.x-q.x,e.pos.z-q.z)<=8+e.r*.5)damage(e,e.kind==='b'?260:320,null,q,true);}}

/* ---------- supply nodes ---------- */
const NCOL={n:0xcfd6dd,p:0x4da3ff,e:0xc06bff,r:0xf08a2c},MMC={p:'#4da3ff',e:'#c06bff',r:'#f08a2c'};
const nodes=NP.map((a,ni)=>{const kind=NK[ni],g=new T.Group();g.position.set(a[0],0,a[1]);
 const ringM=new T.MeshBasicMaterial({color:NCOL.n,transparent:true,opacity:.55,side:T.DoubleSide}),ring=new T.Mesh(new T.RingGeometry(7.4,8.6,36),ringM);ring.rotation.x=-HP;ring.position.y=.14;g.add(ring);
 const pm=new T.MeshPhongMaterial({color:NCOL.n,flatShading:true,emissive:0x222222}),dkm=new T.MeshPhongMaterial({color:0x2a2a2a,flatShading:true});
 const M=(geo,m,x,y,z,rx,ry,rz)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o;},B=T.BoxGeometry,C=T.CylinderGeometry;
 let top=new T.Group();top.position.y=6.3;g.add(top);
 if(kind==='depot'){for(const[x,z,r]of[[-1.6,-1,.2],[1.7,-.6,-.3],[0,1.8,.1]]){M(new B(2.4,1.8,2.4),pm,x,.9,z,0,r);M(new B(2.5,.25,2.5),dkm,x,1.85,z,0,r);}M(new B(2.2,1.6,2.2),pm,.2,2.6,.2,0,.5);top.position.y=5.2;top.add(new T.Mesh(new T.OctahedronGeometry(1.1),pm));}
 else if(kind==='relay'){M(new C(.5,.9,7,6),pm,0,3.5,0);for(const y of[2.6,4.4])M(new T.TorusGeometry(1.5,.18,6,14),pm,0,y,0,HP);for(const sx of[-1,1])M(new C(.15,.15,3,5),dkm,sx*1.9,1.5,0);top.position.y=7.6;top.add(new T.Mesh(new T.OctahedronGeometry(1.1),pm));}
 else if(kind==='salvage'){for(const[x,y,z,w,r]of[[-1.2,.6,-.8,2,.3],[1.4,.5,.6,1.7,-.4],[0,1.5,0,1.8,.8],[-.4,.5,1.8,1.4,.1],[1,1.3,-1.4,1.3,-.7]])M(new B(w,w*.7,w),pm,x,y,z,r*.5,r,r*.3);M(new C(.08,.08,4,4),dkm,2.2,2,-1.8);M(new B(1.4,.8,.05),pm,2.9,3.6,-1.8);top.position.y=4.6;top.add(new T.Mesh(new T.OctahedronGeometry(.9),pm));}
 else if(kind==='radar'){M(new C(.3,.6,5,6),pm,0,2.5,0);M(new B(2.4,.5,2.4),dkm,0,.25,0);top.position.y=5.6;const dish=new T.Mesh(new C(2.6,.4,.3,14),pm);dish.rotation.x=-.8;top.add(dish);const arm=new T.Mesh(new C(.08,.08,1.8,4),dkm);arm.position.set(0,.5,.7);arm.rotation.x=-.8;top.add(arm);}
 else if(kind==='beacon'){M(new C(.7,1.6,9,6),pm,0,4.5,0);for(const y of[1.5,3.5])M(new C(1.9-y*.25,1.9-y*.25,.35,6),dkm,0,y,0);top.position.y=11;top.add(new T.Mesh(new T.OctahedronGeometry(1.6),pm));const rg=new T.Mesh(new T.TorusGeometry(2.4,.2,6,18),pm);rg.rotation.x=HP;top.add(rg);}
 else{for(let i=0;i<12;i++){const a=i/12*Math.PI*2;if(Math.abs(Math.abs(a-Math.PI)-Math.PI)<.2)continue;M(new T.ConeGeometry(.5,3.6,5),pm,Math.cos(a)*6.2,1.8,Math.sin(a)*6.2);}M(new T.ConeGeometry(2.2,3,6),dkm,-1,1.5,-1);M(new C(.08,.08,6,4),dkm,1.5,3,1.5);M(new B(1.6,1,.06),pm,2.3,5.4,1.5);top.position.y=7;top.add(new T.Mesh(new T.OctahedronGeometry(1),pm));}
 scene.add(g);
 return{x:a[0],z:a[1],kind,c:{p:0,e:0,r:0},owner:null,g,pm,ringM,top,claimed:false};});
const nodeSupK={depot:4,relay:1.5,salvage:1,radar:1,beacon:1.5,camp:2},ownedKind=(t,k)=>nodes.filter(n=>n.owner===t&&n.kind===k).length,nodeSup=t=>nodes.reduce((s,n)=>s+(n.owner===t?nodeSupK[n.kind]:0),0);
function spawnCamps(){for(const n of nodes){if(n.kind!=='camp')continue;n.claimed=false;for(const[t,dx,dz]of[['marine',-3,-2],['marine',3,-2],['rocket',0,3],['tank',-1,0]]){const u=addUnit('r',t,n.x+dx,n.z+dz);u.guard=true;u.home={x:n.x+dx,z:n.z+dz};}}}
const guardsAlive=n=>units.some(u=>u.guard&&!u.dead&&Math.hypot(u.pos.x-n.x,u.pos.z-n.z)<16);
function nodeEvent(n,o){const t=n.owner,nm=NKN[n.kind];
 if(o==='p'&&t!=='p')toast('Lost '+nm);
 if(t&&!n.claimed&&(n.kind==='salvage'||n.kind==='camp')){n.claimed=true;
  if(n.kind==='salvage'){res[t].s+=150;res[t].w+=25;if(t==='p')toast('Salvage Cache: +150 supplies, +25 power');}
  else{addUnit(t,'tank',n.x-3,n.z+2);addUnit(t,'rocket',n.x+3,n.z+2);addUnit(t,'marine',n.x,n.z+5);if(t==='p')toast('Rebel Camp cleared: free tank, rocket and marine squads');}}
 else if(t==='p')toast('Captured '+nm+({depot:': more supplies',relay:': more power',salvage:'',radar:': map revealed',beacon:': faster powers',camp:''}[n.kind]||''));}
function updNodes(dt){for(const n of nodes){const pres={};for(const u of units){if(u.dead||u.cls==='air')continue;if(!u.guard&&Math.hypot(u.pos.x-n.x,u.pos.z-n.z)<9)pres[u.team]=1;}
  const ts=Object.keys(pres);
  if(ts.length===1&&!(n.kind==='camp'&&guardsAlive(n))){for(const k of['p','e','r'])n.c[k]=k===ts[0]?Math.min(1,n.c[k]+dt/6):Math.max(0,n.c[k]-dt/6);}
  const o=n.owner;for(const k of['p','e','r'])if(n.c[k]>=.999)n.owner=k;
  if(o&&n.c[o]<.5)n.owner=null;
  if(n.owner!==o){if(n.owner)nodeEvent(n,o);else if(o==='p')toast('Lost '+NKN[n.kind]);}
  let lead=null,lv=.05;for(const k of['p','e','r'])if(n.c[k]>lv){lv=n.c[k];lead=k;}
  const c=n.owner?NCOL[n.owner]:lead?NCOL[lead]:NCOL.n;n.pm.color.setHex(c);n.ringM.color.setHex(c);n.top.rotation.y+=dt;}}
const nodeCount=t=>nodes.filter(n=>n.owner===t).length;
/* ---------- fog of war ---------- */
const FC=150,FS=2,FO=150;
const vis=new Uint8Array(FC*FC),expl=new Uint8Array(FC*FC);
const VIS={marine:24,rocket:24,hero:26,rtruck:24,hunter:28,heavy:28,sniper:30,hog:26,tank:28,mortar:24,gunship:30,heli:30,bomber:30,base:38,reactor:22,supply:20,barracks:24,depot:24,airpad:24};
const fogC=document.createElement('canvas');fogC.width=fogC.height=FC;const fogX=fogC.getContext('2d'),fogI=fogX.createImageData(FC,FC);
const fogT=new T.CanvasTexture(fogC);fogT.magFilter=fogT.minFilter=T.LinearFilter;fogT.generateMipmaps=false;
const fogM=new T.Mesh(new T.PlaneGeometry(300,300),new T.MeshBasicMaterial({map:fogT,transparent:true,depthWrite:false}));
fogM.rotation.x=-HP;fogM.position.y=.35;fogM.renderOrder=2;scene.add(fogM);
const mmF=document.createElement('canvas');mmF.width=mmF.height=70;const mmFX=mmF.getContext('2d'),mmFI=mmFX.createImageData(70,70);
const cellOf=(x,z)=>clamp(Math.floor((z+FO)/FS),0,FC-1)*FC+clamp(Math.floor((x+FO)/FS),0,FC-1);
function visAt(x,z){return vis[cellOf(x,z)]===1;}
function updFog(){
 vis.fill(0);
 const mark=(x,z,R)=>{const cx=(x+FO)/FS,cz=(z+FO)/FS,rc=R/FS,r2=rc*rc;
  for(let j=Math.max(0,Math.floor(cz-rc));j<=Math.min(FC-1,Math.ceil(cz+rc));j++)for(let i=Math.max(0,Math.floor(cx-rc));i<=Math.min(FC-1,Math.ceil(cx+rc));i++){const dx=i+.5-cx,dz=j+.5-cz;if(dx*dx+dz*dz<=r2){vis[j*FC+i]=1;expl[j*FC+i]=1;}}};
 for(const u of units)if(u.team==='p'&&!u.dead)mark(u.pos.x,u.pos.z,VIS[u.type]);
 for(const b of buildings)if(b.team==='p'&&!b.dead)mark(b.pos.x,b.pos.z,VIS[b.type]);
 for(const n of nodes)if(n.owner==='p')mark(n.x,n.z,n.kind==='radar'?46:12);
 const d=fogI.data;
 for(let k=0;k<FC*FC;k++){d[k*4]=d[k*4+1]=d[k*4+2]=0;d[k*4+3]=vis[k]?0:expl[k]?105:255;}
 fogX.putImageData(fogI,0,0);fogT.needsUpdate=true;
 const m=mmFI.data;for(let j=0;j<70;j++)for(let i=0;i<70;i++){const k=(j*2+5)*FC+i*2+5,q=(j*70+i)*4;m[q]=m[q+1]=m[q+2]=0;m[q+3]=vis[k]?0:expl[k]?110:255;}
 mmFX.putImageData(mmFI,0,0);
 for(const u of units)if(u.team!=='p')u.vis=visAt(u.pos.x,u.pos.z);
 for(const b of buildings)if(b.team!=='p'){if(visAt(b.pos.x,b.pos.z))b.seen=true;b.vis=!!b.seen;}
 for(const r of rocks)r.visible=expl[cellOf(r.position.x,r.position.z)]===1;
 for(const n of nodes)n.g.visible=expl[cellOf(n.x,n.z)]===1;}

/* ---------- game flow ---------- */
function endGame(win){if(state!=='play')return;state=win?'won':'lost';
 $('endT').textContent=win?'Victory':'Defeat';
 $('endP').textContent=win?'Both enemy bases have fallen. Time: '+fmt(time):'Your command base was destroyed. Time: '+fmt(time);
 $('end').style.display='flex';}
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function resetGame(){window.__tn=0;
 for(const e of units.concat(buildings))removeEnt(e);units=[];buildings=[];
 for(const f of fx){scene.remove(f.m);if(!f.m.geometry.userData.shared)f.m.geometry.dispose();f.m.material.dispose();}fx=[];
 for(const k of['p','e','r'])for(const s of slots[k])s.taken=null;
 res.p={s:400,w:30};res.e={s:400,w:30};res.r={s:400,w:30};tech.p=1;tech.e=1;tech.r=1;upSig='~';ups.p={};ups.e={};ups.r={};pend.p={};pend.e={};pend.r={};time=0;state='play';lastAlert=-99;lastAlertPos=null;
 for(const k in AIS){const A=AIS[k];A.t=0;A.bo=0;A.wave=A.w0;A.attacking=false;A.alertT=-99;A.alertPos=null;}
 for(const n of nodes){n.c={p:0,e:0,r:0};n.owner=null;n.claimed=false;}orb.cd=20;orb.hcd=30;orb.mode=false;placing=null;sel=[];selB=null;panelSig='';
 const pb=addBuilding('p','base',BP.p.x,BP.p.z,true),eb=addBuilding('e','base',BP.e.x,BP.e.z,true),rb=addBuilding('r','base',BP.r.x,BP.r.z,true);
 addUnit('p','marine',BP.p.x+11,BP.p.z-11);addUnit('e','marine',BP.e.x-11,BP.e.z+11);addUnit('r','marine',BP.r.x+11,BP.r.z+11);for(const c of corpses)scene.remove(c.s.mesh);corpses.length=0;for(const w of wrecks)killMesh(w.m);wrecks.length=0;for(const q of shells)scene.remove(q.m);shells.length=0;for(const q of projs)if(q.m)scene.remove(q.m);projs.length=0;for(const r of ruins)killMesh(r.m);ruins.length=0;for(const d of debs)scene.remove(d.m);debs=[];
 spawnCamps();expl.fill(0);updFog();toast('Fog of war: scout to find the Vaelith and the Rebels');cam.x=BP.p.x+4;cam.z=BP.p.z-4;cam.zoom=1;$('end').style.display='none';setSel([],pb);}

