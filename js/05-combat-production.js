/* ---------- entities ---------- */
function mkBar(w,team){const g=new T.Group();
 const bg=new T.Mesh(new T.PlaneGeometry(w,.4),new T.MeshBasicMaterial({color:0x111111,depthTest:false,transparent:true}));
 const fg=new T.Mesh(new T.PlaneGeometry(w,.4),new T.MeshBasicMaterial({color:team==='p'?0x45e06a:0xff5050,depthTest:false,transparent:true}));
 bg.renderOrder=10;fg.renderOrder=11;fg.position.z=.01;g.add(bg,fg);g.userData={fg,w};return g;}
function attach(e){
 const rg=new T.Mesh(new T.RingGeometry(e.r*1.0,e.r*1.2,28),new T.MeshBasicMaterial({color:0x7dff9a,transparent:true,opacity:.9,side:T.DoubleSide}));
 rg.rotation.x=-HP;rg.position.set(e.pos.x,.14,e.pos.z);rg.visible=false;scene.add(rg);e.ring=rg;
 const b=mkBar(Math.max(2.6,e.r*1.7),e.team);b.visible=false;scene.add(b);e.bar=b;}
function dropShadow(e){if(e.shadow){scene.remove(e.shadow);e.shadow.geometry.dispose();e.shadow.material.dispose();e.shadow=null;}}
function removeEnt(e){dropShadow(e);
 scene.remove(e.mesh);e.mesh.traverse(c=>{if(c.geometry&&!c.geometry.userData.shared)c.geometry.dispose();});
 scene.remove(e.ring);e.ring.geometry.dispose();e.ring.material.dispose();
 scene.remove(e.bar);e.bar.traverse(c=>{if(c.geometry)c.geometry.dispose();if(c.material)c.material.dispose();});}
const corpses=[],ruins=[],wrecks=[];let debs=[];
const charMat=new T.MeshPhongMaterial({color:0x1d1d1d,flatShading:true}),DG=new T.BoxGeometry(1,1,1);DG.userData.shared=true;
function addSquad(team,type,x,z){const D=UD[type],g=new T.Group();g.position.set(x,0,z);scene.add(g);
 const f=team==='p'?Math.PI*.75:-Math.PI*.25,cf=Math.cos(f),sf=Math.sin(f),sol=[];
 for(const o of(D.n===3?SQ3:D.n===1?[[0,0]]:SQ)){const m=soldierModel(type,team);if(D.hero)m.scale.setScalar(1.45);g.add(m);const sx=x+o[0]*cf+o[1]*sf,sz=z-o[0]*sf+o[1]*cf;m.position.set(sx-x,0,sz-z);m.rotation.y=f;
  sol.push({hp:D.hp,maxhp:D.hp,x:sx,z:sz,face:f,cd:Math.random()*D.cd,alive:true,mesh:m,off:o,mv:0,aimT:0,fireT:0,hitT:0,an:{w:0,a:0,ph:Math.random()*6,t:Math.random()*6}});}
 const u={id:++uid,kind:'u',team,type,cls:'inf',hp:D.hp*(D.n||4),maxhp:D.hp*(D.n||4),pos:new T.Vector3(x,0,z),r:D.r,h:D.h,mesh:g,face:f,aim:f,cd:0,order:{t:'idle'},dead:false,sol};
 attach(u);units.push(u);return u;}
function killSol(e,s,src,amt,expl){s.alive=false;if(curAtt)credit(curAtt,1);blast(new T.Vector3(s.x,1.2,s.z),1.1,0xffa040,.3);
 e.mesh.remove(s.mesh);s.mesh.position.set(s.x,0,s.z);scene.add(s.mesh);const P=s.mesh.userData.parts,p0={};P.flash.visible=false;for(const n of['body','legL','legR','armL','armR'])p0[n]=[P[n].rotation.x,P[n].rotation.z];
 const a=src?Math.atan2(s.x-src.x,s.z-src.z):Math.random()*6.28,sp=expl?7+Math.random()*4:2.5+Math.min(amt||20,40)*.08,sg=Math.random()<.5?-1:1;
 s.mesh.rotation.order='YXZ';
 corpses.push({s,t:0,dv:Math.random()<.5?0:1,sg,p0,x:s.x,y:0,z:s.z,vx:Math.sin(a)*sp+(s.kvx||0),vz:Math.cos(a)*sp+(s.kvz||0),vy:expl?7+Math.random()*6:1.5+Math.random()*1.5,sx:(expl?-8:-2)*(.5+Math.random()),sz:sg*(expl?6:1.5)*Math.random(),landed:false});
 if(corpses.length>50)scene.remove(corpses.shift().s.mesh);}
function addUnit(team,type,x,z){const D=UD[type];if(D.cls==='inf')return addSquad(team,type,x,z);const g=unitModel(type,team);g.position.set(x,0,z);scene.add(g);
 const f=team==='p'?Math.PI*.75:-Math.PI*.25;
 const u={id:++uid,kind:'u',team,type,cls:D.cls,hp:D.hp,maxhp:D.hp,pos:new T.Vector3(x,0,z),r:D.r,h:D.h,mesh:g,face:f,aim:f,cd:Math.random()*D.cd,order:{t:'idle'},dead:false};
 if(D.cls==='air'){const sh=new T.Mesh(new T.CircleGeometry(2.2,16),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.3}));sh.rotation.x=-HP;sh.position.set(x,.08,z);scene.add(sh);u.shadow=sh;}
 attach(u);units.push(u);return u;}
function addBuilding(team,type,x,z,instant){const D=BD[type];const g=bldModel(type,team);if(team==='r')retint(g);g.position.set(x,0,z);scene.add(g);
 const b={id:++uid,kind:'b',team,type,cls:'bld',hp:D.hp*(instant?1:.3),maxhp:D.hp,pos:new T.Vector3(x,0,z),r:D.r,h:D.h,mesh:g,built:!!instant,prog:instant?1:0,queue:[],qp:0,dead:false,slot:null};
 if(!instant)g.scale.y=.2;attach(b);buildings.push(b);return b;}

const countBuilt=(team,t)=>buildings.reduce((n,b)=>n+(b.team===team&&b.type===t&&b.built&&!b.dead?1:0),0);
const popUsed=team=>units.reduce((n,u)=>n+(u.team===team&&!u.dead&&!u.guard?UD[u.type].pop:0),0)+buildings.reduce((n,b)=>n+(b.team===team?b.queue.reduce((m,t)=>m+UD[t].pop,0):0),0);
const popCap=team=>Math.min(120,30+10*countBuilt(team,'reactor'));
const sRate=team=>{const n=countBuilt(team,'supply');return 1.2+4*Math.min(n,4)+2*Math.max(0,n-4)+nodeSup(team);},wRate=team=>.3+1.2*countBuilt(team,'reactor')+.8*ownedKind(team,'relay');

/* ---------- fx ---------- */
function addFx(m,life,op,kind,r,onEnd){scene.add(m);fx.push({m,life,max:life,op,kind,r,onEnd});}
function tracer(a,b,col){const l=new T.Line(new T.BufferGeometry().setFromPoints([a,b]),new T.LineBasicMaterial({color:col,transparent:true}));l.visible=visAt(a.x,a.z)||visAt(b.x,b.z);addFx(l,.09,1,'line');}
function blast(p,r,col,life,force){const m=new T.Mesh(SMG,new T.MeshBasicMaterial({color:col,transparent:true}));m.position.copy(p);m.visible=!!force||visAt(p.x,p.z);m.scale.setScalar(r*.5);addFx(m,life||.35,.85,'blast',r);}
function marker(x,z,col){const m=new T.Mesh(new T.RingGeometry(1.2,1.6,20),new T.MeshBasicMaterial({color:col,transparent:true,side:T.DoubleSide}));m.rotation.x=-HP;m.position.set(x,.2,z);addFx(m,.6,.9,'ring');}
function msg(team,t){if(team==='p')toast(t);}
let toastT=0;function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>e.style.opacity=0,1800);}

/* ---------- combat ---------- */
const edge=(a,b)=>Math.hypot(a.pos.x-b.pos.x,a.pos.z-b.pos.z)-b.r;
function findTarget(u,range){let best=null,bs=1e9;const D=UD[u.type],mm=D.m,mn=D.min||0;
 for(const e of units){if(e.dead||e.team===u.team||!((mm[e.cls]||0)>0))continue;const d=edge(u,e);if(d<mn)continue;if(d<=range&&d<bs){bs=d;best=e;}}
 for(const e of buildings){if(e.dead||e.team===u.team)continue;const d=edge(u,e);if(d<mn)continue;if(d<=range&&d+6<bs){bs=d+6;best=e;}}
 return best;}
let curAtt=null,slowT=0;
function damage(e,amt,s,src,expl){if(e.dead)return;if(e.kind==='u')amt*=(1-.15*lvl(e.team,e.cls,'arm'))*(1-.06*(e.vet||0));
 if(e.sol){if(!s||!s.alive){const al=e.sol.filter(x=>x.alive);if(!al.length)return;s=al[(Math.random()*al.length)|0];}
  if(src){const dx=s.x-src.x,dz=s.z-src.z,L=Math.hypot(dx,dz)||1,m=expl?7:1.2;s.kvx=(s.kvx||0)+dx/L*m;s.kvz=(s.kvz||0)+dz/L*m;}
  s.hp-=amt;if(s.hp<=0)killSol(e,s,src,amt,expl);else s.hitT=.3;let h=0;for(const x of e.sol)if(x.alive)h+=x.hp;e.hp=h;}
 else{e.hp-=amt;if(src)e.lastSrc=src;
  if(e.kind==='u'){if(e.sus){e.sus.vy+=Math.min(5,amt*.07);e.sus.vp+=Math.min(2,amt*.03)*(Math.random()<.5?-1:1);e.sus.vr+=(Math.random()-.5)*Math.min(3,amt*.05);}
   if(expl&&src){const dx=e.pos.x-src.x,dz=e.pos.z-src.z,L=Math.hypot(dx,dz)||1,m=Math.min(4,amt*.05);e.kvx=(e.kvx||0)+dx/L*m;e.kvz=(e.kvz||0)+dz/L*m;}}}
 if(AIS[e.team]){const A=AIS[e.team];A.alertT=time;A.alertPos={x:e.pos.x,z:e.pos.z};}
 else if(time-lastAlert>12&&(e.kind==='b'||e.type)){lastAlert=time;lastAlertPos={x:e.pos.x,z:e.pos.z};toast('Under attack!');}
 if(e.hp<=0||(e.sol&&!e.sol.some(x=>x.alive)))kill(e);}
function kill(e){if(e.dead)return;e.dead=true;if(curAtt&&!e.sol)credit(curAtt,e.kind==='b'?6:4);
 if(!e.sol&&(e.cls==='veh'||e.cls==='air'||(e.kind==='b'&&e.type==='base'))&&typeof Image!=='undefined'&&nearCam(e.pos.x,e.pos.z,70)&&visAt(e.pos.x,e.pos.z)&&(e.team==='p'||(curAtt&&curAtt.team==='p')))slowT=.55;

 blast(new T.Vector3(e.pos.x,1.5,e.pos.z),e.kind==='b'?e.r*1.3:2.2,0xffa040,e.kind==='b'?.8:.45);
 if(e.kind==='b'){if(e.research){delete pend[e.team][e.research.key];e.research=null;}if(e.slot)e.slot.taken=null;if(e.type==='base'){if(e.team==='p')endGame(false);else if(!buildings.some(x=>x!==e&&x.type==='base'&&!x.dead&&x.team!=='p'))endGame(true);else toast(FAC[e.team].name+' base destroyed!');}}}
const shellGeo=new T.SphereGeometry(.4,8,6);shellGeo.userData.shared=true;const shellMat=new T.MeshBasicMaterial({color:0xffb050}),shells=[];
function impact(q){const R=q.sp,src={x:q.tx,z:q.tz};blast(new T.Vector3(q.tx,1,q.tz),R,0xffa040,.5);debris(q.tx,.5,q.tz,5,0x6b5a45,8);
 for(const e of units.concat(buildings)){if(e.dead||e.team===q.team)continue;const mm=q.mm[e.cls]||0;if(mm<=0)continue;
  if(e.sol){for(const s of e.sol)if(s.alive){const d=Math.hypot(s.x-q.tx,s.z-q.tz);if(d<=R)damage(e,q.dmg*mm*(1-.6*d/R),s,src,true);}}
  else{const d=Math.hypot(e.pos.x-q.tx,e.pos.z-q.tz)-e.r;if(d<=R)damage(e,q.dmg*mm*(1-.6*Math.max(0,d)/R),null,src,true);}}}
const bo=(u,k)=>u.buff&&u.buff[k]>0;

/* ---------- veterancy, flanking, cover, floating text ---------- */
const VETK=[4,10,20],VETC=['#d08a4a','#cfd6dd','#ffd24a'];
function credit(u,v){if(u.dead||u.team===undefined)return;u.kills=(u.kills||0)+v;const r=u.kills>=VETK[2]?3:u.kills>=VETK[1]?2:u.kills>=VETK[0]?1:0;if(r>(u.vet||0)){u.vet=r;
 if(u.sol){let h=0;for(const x of u.sol)if(x.alive){x.hp=Math.min(x.maxhp,x.hp+x.maxhp*.3);h+=x.hp;}u.hp=h;}
 else u.hp=Math.min(u.maxhp,u.hp+u.maxhp*.3);
 if(typeof document!=='undefined'){if(u.chev)u.mesh.remove(u.chev);const c=document.createElement('canvas');c.width=128;c.height=48;const g=c.getContext('2d');g.fillStyle=VETC[r-1];g.strokeStyle='#000';g.lineWidth=3;g.font='bold 34px sans-serif';g.textAlign='center';const t='^'.repeat(r);g.strokeText(t,64,36);g.fillText(t,64,36);
  const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true}));sp.scale.set(2.2,.8,1);sp.position.y=(u.h||2)+2.6;sp.renderOrder=9;u.mesh.add(sp);u.chev=sp;}
 if(u.team==='p')floatText(u.pos.x,(u.h||2)+3.4,u.pos.z,'Promoted!',0xffd24a);}}
function flankMul(t,src){if(t.kind!=='u'||t.cls==='air'||t.face===undefined||!src)return 1;const dx=src.x-t.pos.x,dz=src.z-t.pos.z,L=Math.hypot(dx,dz);if(L<6)return 1;
 const d=(dx*Math.sin(t.face)+dz*Math.cos(t.face))/L;return d<-.4?1.4:d<.2?1.15:1;}
function inCover(t,u){const px=t.pos.x,pz=t.pos.z,sx=u.pos.x-px,sz=u.pos.z-pz,SL2=Math.hypot(sx,sz)||1;
 for(const r of rocks){const rx=r.position.x-px,rz=r.position.z-pz,rd=Math.hypot(rx,rz);if(rd>5.5||rd>=SL2)continue;if((rx*sx+rz*sz)/(rd*SL2||1)>.6)return true;}return false;}
const ftx=[];
function floatText(x,y,z,txt,col){if(typeof document==='undefined'||!visAt(x,z)||!nearCam(x,z,110))return;
 const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.font='bold 40px sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#000';g.fillStyle='#'+('000000'+col.toString(16)).slice(-6);g.strokeText(txt,128,46);g.fillText(txt,128,46);
 const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true}));sp.scale.set(6,1.5,1);sp.position.set(x,y,z);sp.renderOrder=10;scene.add(sp);ftx.push({sp,t:0});}
let smT=0;
function updFx(dt){if(window.updAtmos)updAtmos(dt);for(let i=ftx.length-1;i>=0;i--){const f=ftx[i];f.t+=dt;f.sp.position.y+=dt*1.6;f.sp.material.opacity=Math.max(0,1.4-f.t*1.1);if(f.t>1.3){scene.remove(f.sp);f.sp.material.map.dispose();f.sp.material.dispose();ftx.splice(i,1);}}
 smT-=dt;if(smT>0)return;smT=.3;let n=0;
 for(const u of units){if(u.dead||(u.cls!=='veh'&&u.cls!=='air')||u.hp>u.maxhp*.5||n>5)continue;if(!visAt(u.pos.x,u.pos.z)||!nearCam(u.pos.x,u.pos.z,90))continue;n++;
  blast(new T.Vector3(u.pos.x+(Math.random()-.5),(u.h||2)+.6,u.pos.z+(Math.random()-.5)),.7+(u.hp<u.maxhp*.25?.5:0),u.hp<u.maxhp*.25?0xff7a30:0x444444,.55);}}

/* ---------- projectiles + aim ---------- */
const ACC={marine:.76,rocket:.64,sniper:.97,hog:.7,tank:.82,gunship:.7,hero:.9,heli:.72,bomber:.6,rtruck:.58,hunter:.88,heavy:.82},ACCD={inf:.74,veh:.76,air:.7};
function hitChance(u,t,sh,d){const D=UD[u.type];let a=(ACC[u.type]||ACCD[u.cls]||.72)*(sh&&sh.sk?sh.sk:1);
 const rr=Math.min(1.25,d/Math.max(1,D.rng)),far=D.rng>20?.28:.5;a*=1-far*Math.pow(rr,1.4);
 const mv=sh?sh.mv>.8:u.mov;if(mv)a*=u.cls==='veh'?.7:.8;
 a*=({inf:.92,veh:1.08,air:.85})[t.cls]||1;if(t.mov)a*=.9;
 a+=.03*lvl(u.team,u.cls,'dmg')+(bo(u,'dmg')?.08:0)+.02*(u.vet||0);if(t.cls==='inf'&&!t.mov&&inCover(t,u))a*=.72;if(sh&&sh.hp<sh.maxhp*.35)a*=.9;
 if(t.kind==='b')return Math.max(.93,Math.min(.99,a+.45));
 return Math.max(.06,Math.min(.96,a));}
const PMAX=600,pPos=new Float32Array(PMAX*6),pCol=new Float32Array(PMAX*6),pGeo=new T.BufferGeometry();
pGeo.setAttribute('position',new T.BufferAttribute(pPos,3));pGeo.setAttribute('color',new T.BufferAttribute(pCol,3));pGeo.setDrawRange(0,0);
const pLines=new T.LineSegments(pGeo,new T.LineBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));pLines.frustumCulled=false;scene.add(pLines);
const projs=[],pc=new T.Color();
const nearCam=(x,z,r)=>Math.hypot(x-cam.x,z-cam.z)<(r||95)*cam.zoom;
function spawnProj(a,e,o){const dx=e.x-a.x,dy=e.y-a.y,dz=e.z-a.z,dist=Math.hypot(dx,dy,dz)||1;
 const q=Object.assign({ax:a.x,ay:a.y,az:a.z,ux:dx/dist,uy:dy/dist,uz:dz/dist,dist,tr:0,px:e.x,py:e.y,pz:e.z,puff:0},o);
 if(projs.length>=PMAX){projEnd(q);return;}
 if(q.big){q.m=new T.Mesh(shellGeo,shellMat);q.m.scale.setScalar(.35);q.m.position.copy(a);scene.add(q.m);}projs.push(q);}
function projEnd(q){const P=new T.Vector3(q.px,q.py,q.pz),vis=visAt(P.x,P.z)&&nearCam(P.x,P.z,130);
 if(q.hit){if(q.t.dead)return;let vs=q.vs;if(q.t.sol&&(!vs||!vs.alive)){const al=q.t.sol.filter(x=>x.alive);vs=al[(Math.random()*al.length)|0]||null;}
  const fl=flankMul(q.t,q.src);if(fl>1){q.amt*=fl;if(vis&&time-(q.t.flT||-9)>2.5){q.t.flT=time;floatText(q.t.pos.x,(q.t.h||2)+2.2,q.t.pos.z,fl>1.3?'Rear hit!':'Flanked!',0xffd070);}}
  curAtt=q.att&&!q.att.dead?q.att:null;damage(q.t,q.amt,vs,q.src,q.ex);curAtt=null;
  if(vis&&(q.t.cls==='veh'||q.t.cls==='air'))debris(P.x,Math.max(.5,P.y),P.z,3,0xffcf70,9);
  if(vs&&q.splash&&q.t.sol)for(const x of q.t.sol)if(x.alive&&x!==vs&&Math.hypot(x.x-vs.x,x.z-vs.z)<3)damage(q.t,q.amt*.6,x,q.src,true);
  if(vis){if(q.ex){blast(P,1.2,q.col2,.25);if(!vs&&q.t.cls!=='air')debris(P.x,.5,P.z,3,0x6b5a45,7);}else blast(P,.45,0xffe9b0,.1);}return;}
 if(vis){if(q.ex){blast(P,1.7,0xd8c8a0,.22);debris(P.x,.3,P.z,2,0x6b5a45,6);}else if(P.y<1.5)blast(P,.55,0xd8c8a0,.14);}
 if(!q.ex&&Math.random()<.3)for(const e of units){if(e.dead||e.team===q.team||e===q.t||!e.sol||!((q.mm[e.cls]||0)>0))continue;
  if(Math.hypot(e.pos.x-P.x,e.pos.z-P.z)<e.r+1.4){damage(e,q.amt*.5,null,q.src,false);break;}}}
function stepProj(dt){for(let i=projs.length-1;i>=0;i--){const q=projs[i];q.tr+=q.sp*dt;if(q.tr>=q.dist){projs.splice(i,1);if(q.m)scene.remove(q.m);projEnd(q);}}
 let n=0;for(const q of projs){const hx=q.ax+q.ux*q.tr,hy=q.ay+q.uy*q.tr,hz=q.az+q.uz*q.tr;
  if(q.m){q.m.position.set(hx,hy,hz);q.m.visible=visAt(hx,hz);q.puff-=dt;if(q.puff<=0&&q.m.visible&&nearCam(hx,hz,80)){q.puff=.05;blast(new T.Vector3(hx,hy,hz),.8,0x8a8680,.5);}}
  if(!visAt(hx,hz))continue;const tl=Math.max(0,q.tr-q.len),o=n*6;
  pPos[o]=q.ax+q.ux*tl;pPos[o+1]=q.ay+q.uy*tl;pPos[o+2]=q.az+q.uz*tl;pPos[o+3]=hx;pPos[o+4]=hy;pPos[o+5]=hz;
  pc.setHex(q.col);pCol[o]=pc.r*.06;pCol[o+1]=pc.g*.06;pCol[o+2]=pc.b*.06;pCol[o+3]=pc.r;pCol[o+4]=pc.g;pCol[o+5]=pc.b;n++;}
 pGeo.setDrawRange(0,n*2);pGeo.attributes.position.needsUpdate=true;pGeo.attributes.color.needsUpdate=true;}
const ABIL={heli:{n:'Strafe',cd:26,k:'rate',dur:6},bomber:{n:'Carpet Bomb',cd:34,k:'dmg',dur:6},rtruck:{n:'Salvo',cd:28,k:'rate',dur:6},hunter:{n:'Focus',cd:26,k:'dmg',dur:7},heavy:{n:'Overcharge',cd:32,k:'dmg',dur:6},hero:{n:'Overdrive',cd:35,k:'dmg',dur:8},marine:{n:'Grenade',cd:20,k:'nade'},rocket:{n:'Barrage',cd:30,k:'rate',dur:6},sniper:{n:'Focus',cd:25,k:'dmg',dur:8},hog:{n:'Boost',cd:20,k:'spd',dur:4},tank:{n:'Overcharge',cd:30,k:'dmg',dur:6},mortar:{n:'Rapid Fire',cd:30,k:'rate',dur:6},gunship:{n:'Afterburner',cd:20,k:'spd',dur:5}};
const ABD={nade:'Throw a grenade at the nearest enemy',rate:'Fire twice as fast',dmg:'Hit much harder',spd:'Move much faster'};
function useAbility(u){const A=ABIL[u.type];if(!A||u.dead||u.abCd>0)return false;
 if(A.k==='nade'){const t=findTarget(u,16);if(!t)return false;
  const tx=t.pos.x,tz=t.pos.z,dist=Math.hypot(tx-u.pos.x,tz-u.pos.z),m=new T.Mesh(shellGeo,shellMat);m.position.set(u.pos.x,2,u.pos.z);scene.add(m);
  shells.push({m,sx:u.pos.x,sz:u.pos.z,tx,tz,t:0,dur:Math.max(.6,dist/16),h:5,team:u.team,dmg:70,sp:4,mm:{inf:1,veh:.8,bld:.5,air:0}});}
 else{u.buff=u.buff||{};u.buff[A.k]=A.dur;blast(new T.Vector3(u.pos.x,1,u.pos.z),3,u.team==='p'?0x7dffe8:u.team==='r'?0xffb060:0xe0a0ff,.4);}
 u.abCd=A.cd;return true;}
const REINF=30;
function missing(u){return u.sol?u.sol.filter(x=>!x.alive).length:0;}
function reinforce(list,team,free){let n=0;const r=res[team];
 for(const u of list){if(u.dead||!u.sol||u.team!==team)continue;const D=UD[u.type];
  for(let i=0;i<u.sol.length;i++){const o=u.sol[i];if(o.alive)continue;if(!free){if(r.s<REINF)return n;r.s-=REINF;}
   const m=soldierModel(u.type,team);if(D.hero)m.scale.setScalar(1.45);u.mesh.add(m);m.position.set(0,0,0);
   const ns={hp:D.hp,maxhp:D.hp,x:u.pos.x,z:u.pos.z,face:u.face,cd:D.cd,alive:true,mesh:m,off:o.off,mv:0,aimT:0,fireT:0,hitT:0,an:{w:0,a:0,ph:Math.random()*6,t:Math.random()*6}};
   u.sol[i]=ns;n++;blast(new T.Vector3(u.pos.x,1,u.pos.z),2,team==='p'?0x7dffe8:team==='r'?0xffb060:0xe0a0ff,.4);}
  let h=0;for(const x of u.sol)if(x.alive)h+=x.hp;u.hp=h;}
 return n;}
function shoot(u,t,sh){const D=UD[u.type],rt=bo(u,'rate')?.5:1;if(sh){sh.cd=D.cd*rt*(.85+Math.random()*.3);sh.fireT=.18;}else{u.cd=D.cd*rt;u.kick=.22;}
 let vs=null;if(t.sol){const al=t.sol.filter(x=>x.alive);vs=al[(Math.random()*al.length)|0]||null;}
 const ex=D.ex!==undefined?D.ex:D.dmg>15,dmgB=D.dmg*(1+.2*lvl(u.team,u.cls,'dmg'))*(bo(u,'dmg')?1.9:1);
 if(D.arty){u.kick=.5;if(u.sus)u.sus.vp-=3;
  const tx=(vs?vs.x:t.pos.x)+(Math.random()-.5)*3,tz=(vs?vs.z:t.pos.z)+(Math.random()-.5)*3,dist=Math.hypot(tx-u.pos.x,tz-u.pos.z);
  const m=new T.Mesh(shellGeo,shellMat);m.position.set(u.pos.x,3,u.pos.z);scene.add(m);
  shells.push({m,sx:u.pos.x,sz:u.pos.z,tx,tz,t:0,dur:Math.max(.9,dist/20),h:8+dist*.25,team:u.team,dmg:dmgB,sp:D.sp,mm:D.m});
  blast(new T.Vector3(u.pos.x,3,u.pos.z),1.4,0xffd070,.2);return;}
 let a=new T.Vector3(sh?sh.x:u.pos.x,u.cls==='air'?7:u.h*.6,sh?sh.z:u.pos.z);const b=new T.Vector3((vs?vs.x:t.pos.x)+(Math.random()-.5),t.cls==='air'?7:vs?1.4:Math.min(t.h*.5,2),(vs?vs.z:t.pos.z)+(Math.random()-.5));
 {const rgz=sh&&sh.mesh&&sh.mesh.userData.rig;if(rgz&&sh.mesh.userData.lv===2){sh.mesh.updateMatrixWorld(true);a=rgz.tip.getWorldPosition(new T.Vector3());}const mzs=!sh&&u.mesh.userData.muzzles;if(mzs&&mzs.length){u.mi=((u.mi||0)+1)%mzs.length;const mo=mzs[u.mi];u.mesh.updateMatrixWorld(true);a=mo.getWorldPosition(new T.Vector3());const fl=mo.userData.flash;if(fl){fl.visible=true;u.flashT=.08;}}}

 if(sh&&!sh.sk)sh.sk=.88+Math.random()*.24;
 const col2=u.team==='p'?0xffa040:u.team==='r'?0xff9a40:0x6dffb0,col=u.team==='p'?(ex?0xffd070:0xbfe6ff):u.team==='r'?(ex?0xff9a40:0xffd9a0):(ex?0x6dffb0:0xe0a0ff);
 const d=Math.hypot(b.x-a.x,b.z-a.z),hit=Math.random()<hitChance(u,t,sh,d),e=b.clone();
 if(!hit){const L=Math.max(.01,d),ux=(b.x-a.x)/L,uz=(b.z-a.z)/L,sd=(Math.random()<.5?-1:1)*(1.1+Math.random()*(1.2+d*.12)),ext=1+Math.random()*7;
  e.x+=-uz*sd+ux*ext;e.z+=ux*sd+uz*ext;e.y=t.cls==='air'?e.y+(Math.random()<.5?-2:2):Math.max(.1,e.y*(1-ext/9));}
 const big=ex&&D.dmg>=20,sp=D.rng>20?130:big?40:ex?58:88;
 spawnProj(a,e,{hit,t,vs,sp,len:big?7:ex?3.5:2.6,col,col2,big,ex,splash:!!(vs&&u.cls==='veh'&&ex),team:u.team,mm:D.m,att:u,
  amt:dmgB*(D.m[t.cls]||0)*(.9+Math.random()*.2)*(t.kind==='b'?1:1.3)*(1+.12*(u.vet||0)),src:{x:sh?sh.x:u.pos.x,z:sh?sh.z:u.pos.z}});
 if(!sh&&u.sus)u.sus.vp-=ex?2.2:.15;}
function squadStep(u,D,dt,tgt,des){
 if(des!==null)u.face=turn(u.face,des,9*dt);
 const cf=Math.cos(u.face),sf=Math.sin(u.face),sp=D.spd*1.5*(1+.1*lvl(u.team,'inf','spd'))*dt;
 for(const s of u.sol){if(!s.alive)continue;s.cd-=dt;
  if(s.kvx||s.kvz){s.x+=s.kvx*dt;s.z+=s.kvz*dt;const dk=Math.exp(-6*dt);s.kvx*=dk;s.kvz*=dk;}
  const dx=u.pos.x+s.off[0]*cf+s.off[1]*sf-s.x,dz=u.pos.z-s.off[0]*sf+s.off[1]*cf-s.z,d=Math.hypot(dx,dz);
  if(d>.05){const st=Math.min(d,sp);s.x+=dx/d*st;s.z+=dz/d*st;s.mv=st/dt;}else s.mv=0;
  if(tgt&&Math.hypot(tgt.pos.x-s.x,tgt.pos.z-s.z)-tgt.r<=D.rng){
   s.aimT=.7;s.aimYaw=Math.atan2(tgt.pos.x-s.x,tgt.pos.z-s.z);{const dd=Math.max(2,Math.hypot(tgt.pos.x-s.x,tgt.pos.z-s.z));s.aimPit=-Math.atan2((tgt.cls==='air'?7:(tgt.h||2)*.55)-1.9,dd);}s.face=turn(s.face,s.aimYaw,(s.mesh.userData.rig?5:12)*dt);if(s.cd<=0)shoot(u,tgt,s);}
  else if(d>.5)s.face=turn(s.face,Math.atan2(dx,dz),10*dt);
  else s.face=turn(s.face,u.face,6*dt);}}
function updUnit(u,dt){
 const D=UD[u.type];u.cd-=dt;if(u.abCd>0)u.abCd-=dt;if(D.hero&&u.sol){const x=u.sol[0];if(x.alive&&x.hp<x.maxhp){x.hp=Math.min(x.maxhp,x.hp+5*dt);u.hp=x.hp;}}if(u.buff)for(const k in u.buff)if(u.buff[k]>0)u.buff[k]-=dt;if(u.kvx||u.kvz){u.pos.x+=u.kvx*dt;u.pos.z+=u.kvz*dt;const dk=Math.exp(-5*dt);u.kvx*=dk;u.kvz*=dk;}let o=u.order,tgt=null;
 if(o.t==='attack'){if(o.target.dead)u.order=o={t:'idle'};else tgt=o.target;}
 if(!tgt)tgt=findTarget(u,o.t==='move'?D.rng:D.rng*1.7);
 if(u.guard&&!tgt&&o.t==='idle'&&Math.hypot(u.pos.x-u.home.x,u.pos.z-u.home.z)>3)u.order=o={t:'move',pos:u.home};
 let goal=null,moving=false,des=null;
 if(o.t==='move')goal=o.pos;
 else if(tgt){if(edge(u,tgt)>D.rng*.9)goal=tgt.pos;}
 else if(o.t==='amove')goal=o.pos;
 if(goal){const dx=goal.x-u.pos.x,dz=goal.z-u.pos.z,d=Math.hypot(dx,dz);
  if(d>.7){const st=Math.min(D.spd*(1+.1*lvl(u.team,u.cls,'spd'))*(bo(u,'spd')?2:1)*dt,d);u.pos.x+=dx/d*st;u.pos.z+=dz/d*st;des=Math.atan2(dx,dz);moving=true;}
  else if(o.t==='move'||(o.t==='amove'&&!tgt))u.order={t:'idle'};}
 u.mov=moving;if(u.sol){squadStep(u,D,dt,tgt,des);return;}
 const hasT=!!u.mesh.userData.turret;let ta=0,inR=false;
 if(tgt&&edge(u,tgt)<=D.rng){inR=true;ta=Math.atan2(tgt.pos.x-u.pos.x,tgt.pos.z-u.pos.z);
  if(hasT)u.aim=turn(u.aim,ta,6*dt);else if(!moving)des=ta;}
 else if(hasT)u.aim=turn(u.aim,u.face,6*dt);
 if(des!==null)u.face=turn(u.face,des,9*dt);
 if(inR&&u.cd<=0&&(!hasT||Math.abs(nrm(ta-u.aim))<.25))shoot(u,tgt);}
function separate(){
 for(let i=0;i<units.length;i++){const a=units[i];if(a.dead)continue;
  for(let j=i+1;j<units.length;j++){const b=units[j];if(b.dead||(a.cls==='air')!==(b.cls==='air'))continue;
   const dx=b.pos.x-a.pos.x,dz=b.pos.z-a.pos.z,m=(a.r+b.r)*.85,d2=dx*dx+dz*dz;
   if(d2<m*m&&d2>1e-4){const d=Math.sqrt(d2),p=(m-d)/2,nx=dx/d,nz=dz/d;a.pos.x-=nx*p;a.pos.z-=nz*p;b.pos.x+=nx*p;b.pos.z+=nz*p;}
   else if(d2<=1e-4){a.pos.x+=(Math.random()-.5)*.1;a.pos.z+=(Math.random()-.5)*.1;}}
  for(const bd of buildings){if(bd.dead||a.cls==='air')continue;const dx=a.pos.x-bd.pos.x,dz=a.pos.z-bd.pos.z,m=bd.r+a.r*.6,d=Math.hypot(dx,dz);
   if(d<m&&d>1e-4){a.pos.x+=dx/d*(m-d);a.pos.z+=dz/d*(m-d);}}
  a.pos.x=clamp(a.pos.x,-MAP+2,MAP-2);a.pos.z=clamp(a.pos.z,-MAP+2,MAP-2);}}

/* ---------- production ---------- */
function queueUnit(b,type){const D=UD[type],r=res[b.team];
 if(!b.built||b.dead)return false;
 if(tech[b.team]<D.tech){msg(b.team,'Needs Tech '+D.tech);return false;}
 if(D.hero&&(units.some(u=>u.team===b.team&&!u.dead&&u.type===type)||buildings.some(x=>x.team===b.team&&!x.dead&&x.queue.includes(type)))){msg(b.team,'Your hero is already in play');return false;}
 if(b.queue.length>=5){msg(b.team,'Queue full');return false;}
 if(r.s<D.cost){msg(b.team,'Not enough supplies');return false;}
 if(r.w<D.pw){msg(b.team,'Not enough power');return false;}
 if(popUsed(b.team)+D.pop>popCap(b.team)){msg(b.team,'Population full. Build a Reactor.');return false;}
 r.s-=D.cost;r.w-=D.pw;b.queue.push(type);return true;}
function startResearch(b,key){const team=b.team,l=ups[team][key]||0,r=res[team];
 if(!b.built||b.dead)return false;
 if(l>=2){msg(team,'Already maxed');return false;}
 if(l>=1&&tech[team]<2){msg(team,'Level 2 needs Tech 2');return false;}
 if(pend[team][key]){msg(team,'Already researching');return false;}
 if(b.research){msg(team,'This building is busy researching');return false;}
 const c=UP.c[l];if(r.s<c[0]){msg(team,'Not enough supplies');return false;}if(r.w<c[1]){msg(team,'Not enough power');return false;}
 r.s-=c[0];r.w-=c[1];b.research={key,t:0,dur:UP.t[l]};pend[team][key]=1;msg(team,'Researching '+upName(key));return true;}
function startTech(b){const team=b.team,n=tech[team]+1,r=res[team];
 if(!b.built||b.dead||b.type!=='base')return false;
 if(n>4){msg(team,'Max tech');return false;}
 if(b.techUp){msg(team,'Already upgrading');return false;}
 const c=TC[n-1];if(r.s<c[0]){msg(team,'Not enough supplies');return false;}if(r.w<c[1]){msg(team,'Not enough power');return false;}
 r.s-=c[0];r.w-=c[1];b.techUp={t:0,dur:c[2],to:n};msg(team,'Upgrading to Tech '+n);panelSig='';return true;}
function updBuilding(b,dt){
 if(!b.built){b.prog+=dt/BD[b.type].t;b.hp=Math.min(b.maxhp,b.hp+b.maxhp*.7/BD[b.type].t*dt);b.mesh.scale.y=.2+.8*Math.min(1,b.prog);
  if(b.prog>=1){b.built=true;b.mesh.scale.y=1;b.hp=Math.max(b.hp,b.maxhp*.95);if(b.team==='p')toast(BD[b.type].name+' ready');if(selB===b)panelSig='';}return;}
 if(b.techUp){const q=b.techUp;q.t+=dt;if(q.t>=q.dur){tech[b.team]=q.to;b.techUp=null;msg(b.team,'Tech '+q.to+' reached');if(b.team==='p')toast('Tech '+q.to+' unlocked: '+['','','Rocketeers, Scorpions, Air Pad. More slots.','Snipers, Mortars, Gunships. More slots.','Base fully upgraded. All 7 slots open.'][q.to]);panelSig='';}}
 if(b.research){const q=b.research;q.t+=dt;if(q.t>=q.dur){ups[b.team][q.key]=(ups[b.team][q.key]||0)+1;delete pend[b.team][q.key];b.research=null;msg(b.team,upName(q.key)+' complete');panelSig='';}}
 if(b.queue.length){b.qp+=dt;if(b.qp>=UD[b.queue[0]].t){const type=b.queue.shift();b.qp=0;
  let dx=-b.pos.x,dz=-b.pos.z;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;const j=(Math.random()-.5)*5;
  const sx=b.pos.x+dx*(b.r+2.5)-dz*j,sz=b.pos.z+dz*(b.r+2.5)+dx*j;
  const u=addUnit(b.team,type,sx,sz);if(b.team==='p')u.order={t:'move',pos:{x:sx+dx*7,z:sz+dz*7}};}}}

