/* ---------- model viewer (turntable, stats) ---------- */
const vScene=new T.Scene();vScene.background=new T.Color(0x1d2226);if(ENV)vScene.environment=ENV;
vScene.add(new T.HemisphereLight(0x9aa7b2,0x2a2c25,.9));const vsun=new T.DirectionalLight(0xe6eaee,1.1);vsun.position.set(-20,30,18);vScene.add(vsun);
const vCam=new T.PerspectiveCamera(40,1,.1,300);
const vDisc=new T.Mesh(new T.CylinderGeometry(8,8.4,.3,32),new T.MeshStandardMaterial({color:0x363a33,roughness:.95}));vDisc.position.y=-.15;vScene.add(vDisc);
let vDmg=0,vLo=false,vWire=false,vAnim=0,vFake=null,vCust=null;const vWm=new Set();
function vUnwire(){for(const m of vWm)m.wireframe=false;vWm.clear();}
function vApply(){const ud=vObj.userData;if(ud.paintMeshes)setVehDmg(ud,vFac,vDmg);if(ud.detail)for(const m of ud.detail)m.visible=!vLo;if(ud.setLod)ud.setLod(!vLo);
 if(vWire)vObj.traverse(o=>{if(o.isMesh&&o.material){for(const m of(Array.isArray(o.material)?o.material:[o.material]))if(!m.wireframe){m.wireframe=true;vWm.add(m);}}});}
let viewerOn=false,vObj=null,vFac='p',vCat='Infantry',vIdx=0,vAng=.6,vDrag=null,vDist=14,vT=0;
const soldierView=(t,sc)=>f=>{const g=soldierModel(t,f);if(sc)g.scale.setScalar(sc);return g;};
const MODELS={
 Infantry:[['Marine',soldierView('marine'),'marine'],['Rocketeer',soldierView('rocket'),'rocket'],['Sniper',soldierView('sniper'),'sniper'],['Hero',soldierView('hero',1.45),'hero']],
 Vehicles:[['Scout car',f=>unitModel('hog',f),'hog'],['Battle tank',f=>unitModel('tank',f),'tank'],['Rocket truck',f=>unitModel('rtruck',f),'rtruck'],['Tank hunter',f=>unitModel('hunter',f),'hunter'],['Heavy tank',f=>unitModel('heavy',f),'heavy'],['Mortar',f=>unitModel('mortar',f),'mortar']],
 Aircraft:[['Light helicopter',f=>unitModel('heli',f),'heli'],['Gunship',f=>unitModel('gunship',f),'gunship'],['Heavy bomber',f=>unitModel('bomber',f),'bomber']],
 Structures:['base','reactor','supply','barracks','depot','airpad'].map(t=>[BD[t].name,f=>bldModel(t,f),t,1])};
function vShow(cust,cname){
 vUnwire();if(!cust)vCust=null;if(vObj)vScene.remove(vObj);const it=cust?[cname,null,'']:MODELS[vCat][vIdx];vObj=cust||it[1](vFac);vScene.add(vObj);vFake=vObj.userData.parts?{mesh:vObj,an:{w:0,a:0,ph:0,t:0},mv:0,aimT:0,fireT:0,hitT:0}:null;vApply();
 const b=new T.Box3().setFromObject(vObj),sz=b.getSize(new T.Vector3()),m=Math.max(sz.x,sz.y,sz.z);vDist=Math.max(7,m*2.4);vObj.userData.vm=m;
 const c=cost(vObj),bd=fin(vObj).userData.bounds,D=UD[it[2]]||BD[it[2]];
 $('vinfo').innerHTML='<b>'+it[0]+'</b> ('+FAC[vFac].name+')<br>'+c.tris+' triangles, '+c.meshes+' meshes, '+c.parts+' named parts<br>Size '+bd.w.toFixed(1)+' x '+bd.h.toFixed(1)+' x '+bd.d.toFixed(1)+'. Footprint radius '+bd.r.toFixed(1)+(D?' (game collision '+D.r+')':'');
 for(const b2 of $('vlist').children)b2.className=(+b2.dataset.i===vIdx)?'on':'';
 for(const b2 of $('vcat').children)b2.className=(b2.dataset.c===vCat)?'on':'';
 for(const b2 of $('vfac').children)b2.className=(b2.dataset.f===vFac)?'on':'';vTools();}
function vBuildUI(){
 $('vcat').innerHTML='';for(const c in MODELS){const b=document.createElement('button');b.textContent=c;b.dataset.c=c;b.onclick=()=>{vCat=c;vIdx=0;vBuildUI();vShow();};$('vcat').appendChild(b);}
 const cl=document.createElement('button');cl.textContent='Close';cl.onclick=vClose;cl.style.marginLeft='auto';$('vcat').appendChild(cl);
 $('vlist').innerHTML='';MODELS[vCat].forEach((it,i)=>{const b=document.createElement('button');b.textContent=it[0];b.dataset.i=i;b.onclick=()=>{vIdx=i;vShow();};$('vlist').appendChild(b);});
 $('vfac').innerHTML='';for(const f of['p','e','r']){const b=document.createElement('button');b.textContent=FAC[f].name;b.dataset.f=f;b.onclick=()=>{vFac=f;vShow();};$('vfac').appendChild(b);}}
function vTools(){const bar=$('vtool');bar.innerHTML='';
 const B=(t,fn,on)=>{const b=document.createElement('button');b.textContent=t;if(on)b.className='on';b.onclick=()=>{fn();vTools();};bar.appendChild(b);};
 B('Wireframe: '+(vWire?'On':'Off'),()=>{vWire=!vWire;if(!vWire)vUnwire();vApply();},vWire);
 B('Damage: '+['Clean','Scorched','Charred'][vDmg],()=>{vDmg=(vDmg+1)%3;vUnwire();vApply();},vDmg>0);
 B('Detail: '+(vLo?'Low (far)':'High (near)'),()=>{vLo=!vLo;vApply();},vLo);
 B('Anim: '+['Idle','Move','Fire','Hit'][vAnim],()=>{vAnim=(vAnim+1)%(vObj&&vObj.userData.parts?4:3);});
 B('Zoom +',()=>{vDist=clamp(vDist*.8,4,80);});B('Zoom -',()=>{vDist=clamp(vDist*1.25,4,80);});
 B('Export GLB',vExport);B('Load GLB',()=>$('vfile').click());
 if(vCust&&(vCat==='Vehicles'||vCat==='Aircraft'))B('Use in game',useGLB);}
function vName(){return(MODELS[vCat][vIdx][0]+'_'+FAC[vFac].name).replace(/[^A-Za-z0-9_]/g,'_');}
function zipStore(name,u8){const nb=new TextEncoder().encode(name);let c,crc=-1;const tb=zipStore.t||(zipStore.t=(()=>{const t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t.push(c>>>0);}return t;})());
 for(let k=0;k<u8.length;k++)crc=tb[(crc^u8[k])&255]^(crc>>>8);crc=(crc^-1)>>>0;
 const L=30+nb.length,C=46+nb.length,out=new Uint8Array(L+u8.length+C+22),dv=new DataView(out.buffer);
 dv.setUint32(0,0x04034b50,true);dv.setUint16(4,20,true);dv.setUint32(14,crc,true);dv.setUint32(18,u8.length,true);dv.setUint32(22,u8.length,true);dv.setUint16(26,nb.length,true);out.set(nb,30);out.set(u8,L);
 const o=L+u8.length;dv.setUint32(o,0x02014b50,true);dv.setUint16(o+4,20,true);dv.setUint16(o+6,20,true);dv.setUint32(o+16,crc,true);dv.setUint32(o+20,u8.length,true);dv.setUint32(o+24,u8.length,true);dv.setUint16(o+28,nb.length,true);out.set(nb,o+46);
 const e=o+C;dv.setUint32(e,0x06054b50,true);dv.setUint16(e+8,1,true);dv.setUint16(e+10,1,true);dv.setUint32(e+12,C,true);dv.setUint32(e+16,L+u8.length,true);return out;}
function vExport(){if(!T.GLTFExporter){$('vinfo').innerHTML+='<br>Exporter missing';return;}const r=vObj.rotation.y,y=vObj.position.y;vObj.rotation.y=0;vObj.position.y=0;vUnwire();vObj.updateMatrixWorld(true);
 new T.GLTFExporter().parse(vObj,async res=>{vObj.rotation.y=r;vObj.position.y=y;vApply();const nm=(vCust?'Imported':vName())+'.glb',z=zipStore(nm,new Uint8Array(res));
  try{const dl=window.claude&&await window.claude.use('downloads');if(!dl){$('vinfo').innerHTML+='<br>Saving files is not available in this view.';return;}await dl.save({filename:nm.replace('.glb','.zip'),data:new Blob([z])});$('vinfo').innerHTML+='<br>Saved '+nm.replace('.glb','.zip')+' ('+(z.length/1024|0)+' KB). Unzip it to get the .glb.';}catch(e){$('vinfo').innerHTML+='<br>Not saved ('+(e&&e.code||e)+')';}},{binary:true,onlyVisible:true});}
$('vfile').onchange=e=>{const f=e.target.files[0];if(!f)return;f.arrayBuffer().then(buf=>{new T.GLTFLoader().parse(buf,'',gl=>{vCust=gl.scene;vCust.userData.anims=gl.animations||[];vShow(vCust.clone(true),f.name.replace(/\.[^.]+$/,''));vTools();$('vinfo').innerHTML+='<br>Loaded '+f.name+(gl.animations&&gl.animations.length?' with '+gl.animations.length+' animation clips':'')},err=>{$('vinfo').innerHTML='Could not read that file: '+(err&&err.message||err);});});e.target.value='';};
function adaptGLB(src,f){const g=src.clone(true),c=mkCtx(f),u=g.userData;u.wheels=[];u.muzzles=[];u.exhausts=[];u.rotors=[];u.subs=[];u.legs=[];
 g.traverse(o=>{const n=(o.name||'').toLowerCase();if(o.isMesh&&o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach((m,i)=>{const mn=(m.name||'').toLowerCase();const nm=mn==='paint'?c.paint:mn==='accent'?c.accent:null;if(nm){if(Array.isArray(o.material))o.material[i]=nm;else o.material=nm;}});}
  if(n.startsWith('turret'))u.turret=o;else if(n.startsWith('wheel'))u.wheels.push(o);else if(n.startsWith('rotor')){o.userData.sp=30;u.rotors.push(o);}else if(n.startsWith('exhaust'))u.exhausts.push(o);else if(n.startsWith('muzzle')){const fl=new T.Mesh(gCone(.3,1.1,6),glow(c.flash));fl.rotation.x=HP;fl.position.z=.55;fl.visible=false;o.add(fl);o.userData.flash=fl;u.muzzles.push(o);}});
 return finishVeh(g,c);}
function useGLB(){const id=MODELS[vCat][vIdx][2];if(!id||!vCust)return;GLBMOD[id]=vCust;$('vinfo').innerHTML+='<br>'+id+' will now use this model in the game for this session. Name parts turret, wheel, rotor, exhaust, muzzle; name team-colour materials Paint.';}
function vOpen(){viewerOn=true;document.body.classList.add('vo');$('viewer').style.display='flex';vBuildUI();vTools();vShow();}
function vClose(){vUnwire();viewerOn=false;document.body.classList.remove('vo');$('viewer').style.display='none';}
$('bView').onclick=()=>{if(state==='play')vOpen();};
$('viewer').addEventListener('pointerdown',e=>{if(e.target.closest('.row'))return;vDrag={x:e.clientX,a:vAng};});
addEventListener('pointermove',e=>{if(vDrag)vAng=vDrag.a+(e.clientX-vDrag.x)*.01;});
addEventListener('pointerup',()=>{vDrag=null;});
$('viewer').addEventListener('wheel',e=>{vDist=clamp(vDist*(1+e.deltaY*.001),4,80);e.preventDefault();},{passive:false});
function vTick(dt){vT+=dt;if(vFake){const f=vFake;f.face=0;f.aimYaw=Math.sin(vT*.8)*.9;f.aimPit=Math.sin(vT*.5)*.2;f.mv=vAnim===1?6:0;f.aimT=vAnim===2?1:0;f.fireT=vAnim===2&&(vT%.5)<.18?.18-(vT%.5):0;f.hitT=vAnim===3?Math.max(0,.3-(vT%1.2)):0;animateSol(f,dt);}if(!vDrag)vAng+=dt*.5;if(!vObj)return;vObj.rotation.y=vAng;
 vCam.position.set(0,vDist*.45+vObj.userData.vm*.3,vDist);vCam.lookAt(0,vObj.userData.vm*.35,0);
 const ud=vObj.userData,tu=ud.turret;if(tu)tu.rotation.y=Math.sin(vT*.8)*.8;if(ud.wheels)for(const w of ud.wheels)w.rotation.x=vAnim?vT*3:0;if(ud.legs)for(const l of ud.legs)l.rotation.x=(vAnim?Math.sin(vT*3+l.userData.ph)*.4:0);if(ud.subs)for(const q of ud.subs)q.rotation.y=Math.sin(vT*1.1)*1.0;if(ud.muzzles){const on=vAnim===2&&(vT%.7)<.1;for(const m of ud.muzzles)m.userData.flash.visible=on;}if(ud.sel)ud.sel.visible=true;for(const r of vObj.userData.rotors||[])r.rotation.y+=dt*(r.userData.sp||30);}
/* ---------- main loop ---------- */
let fogTm=0,uiT=0,mmT=0,last=performance.now();
function update(dt){
 const sp=40*dt*cam.zoom;
 if(keys.z)cam.yaw=(cam.yaw||0)+1.6*dt;if(keys.c)cam.yaw=(cam.yaw||0)-1.6*dt;if(keys.v)cam.yaw=0;if(rotBtn)cam.yaw=(cam.yaw||0)+rotBtn*1.6*dt;
 if(keys.w||keys.arrowup)panWorld(0,-sp);if(keys.s||keys.arrowdown)panWorld(0,sp);if(keys.a||keys.arrowleft)panWorld(-sp,0);if(keys.d||keys.arrowright)panWorld(sp,0);
 cam.x=clamp(cam.x,-MAP+8,MAP-8);cam.z=clamp(cam.z,-MAP+8,MAP-8);
 if(state==='play'){
  if(slowT>0){slowT-=dt;dt*=.4;}
  updFx(dt);
  time+=dt;
  if(state==='play'){const nt=tech.p+1;if(nt<=4&&!(window.__tn>=nt)){const eb=buildings.find(b=>b.team==='p'&&b.type==='base'&&b.built&&!b.dead);if(eb&&!eb.techUp&&res.p.s>=TC[nt-1][0]&&res.p.w>=TC[nt-1][1]){window.__tn=nt;toast('Tech '+nt+' ready to upgrade');}}}
  for(const k of['p','e','r']){const m=k==='e'?.75:k==='r'?.7:1;res[k].s+=sRate(k)*dt*m;res[k].w+=wRate(k)*dt*m;}
  updNodes(dt);if(orb.cd>0)orb.cd-=dt;if(orb.hcd>0)orb.hcd-=dt;if(ownedKind('p','beacon')){if(orb.cd>0)orb.cd-=dt*.6;if(orb.hcd>0)orb.hcd-=dt*.6;}
  for(const b of buildings)if(!b.dead)updBuilding(b,dt);
  for(const u of units)if(!u.dead)updUnit(u,dt);
  separate();
  for(const tm of['e','r']){const A=AIS[tm];A.t+=dt;if(A.t>=1.5){A.t=0;aiThink(tm);}}
  if(units.some(u=>u.dead)||buildings.some(b=>b.dead)){
   for(const e of units.concat(buildings))if(e.dead)finishEnt(e);
   units=units.filter(u=>!u.dead);buildings=buildings.filter(b=>!b.dead);
   const alive=e=>!e.dead;const ns=sel.filter(alive);
   if(ns.length!==sel.length||(selB&&selB.dead))setSel(ns,selB&&!selB.dead?selB:null);}}
 for(const f of fx){f.life-=dt;const k=Math.max(0,f.life/f.max);f.m.material.opacity=f.op*k;
  if(f.kind==='blast')f.m.scale.setScalar(f.r*(1.1-.6*k));else if(f.kind==='ring')f.m.scale.setScalar(1+(1-k)*.6);else if(f.kind==='smoke'){f.m.position.y+=2.4*dt;f.m.scale.setScalar(f.r*(.5+(1-k)*1.3));}else if(f.kind==='shock')f.m.scale.setScalar(1+(1-k)*14);
  if(f.life<=0){scene.remove(f.m);if(!f.m.geometry.userData.shared)f.m.geometry.dispose();f.m.material.dispose();if(f.onEnd)f.onEnd();}}
 fx=fx.filter(f=>f.life>0);
 fogTm-=dt;if(fogTm<=0){fogTm=.15;updFog();}
 // visuals
 for(const c of corpses){c.t+=dt;const m=c.s.mesh,P=m.userData.parts;
  if(c.y>0||c.vy>0){c.vy-=30*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;c.y+=c.vy*dt;m.rotation.x+=c.sx*dt;m.rotation.z+=c.sz*dt;
   if(c.y<=0){c.y=0;if(c.vy<-4){c.vy*=-.3;c.vx*=.6;c.vz*=.6;c.sx*=.4;c.sz*=.4;}else c.vy=0;}}
  else{const f=Math.exp(-7*dt);c.vx*=f;c.vz*=f;c.x+=c.vx*dt;c.z+=c.vz*dt;
   if(!c.landed){c.landed=true;m.rotation.x=nrm(m.rotation.x);m.rotation.z=nrm(m.rotation.z);}
   const k=1-Math.exp(-9*dt);m.rotation.x+=((c.dv?-.35:-1.5)-m.rotation.x)*k;m.rotation.z+=((c.dv?c.sg*1.4:0)-m.rotation.z)*k;}
  m.position.set(c.x,c.y-(c.landed?.2:0),c.z);
  const e=Math.min(1,c.t/.5),e2=1-(1-e)*(1-e),L=(n,tx,tz)=>{const q=c.p0[n];P[n].rotation.x=q[0]+(tx-q[0])*e2;P[n].rotation.z=q[1]+(tz-q[1])*e2;};
  L('body',0,0);L('legL',.5,.1);L('legR',-.4,-.1);L('armL',-.3,-1.2);L('armR',-.2,1.2);
  m.visible=visAt(c.x,c.z);}
 physics(dt);
 while(corpses.length&&corpses[0].t>8)scene.remove(corpses.shift().s.mesh);
 for(const u of units){u.mesh.position.set(u.pos.x,0,u.pos.z);if(u.shadow){u.shadow.position.set(u.pos.x,.08,u.pos.z);u.shadow.visible=u.mesh.visible;}
  if(u.sol){const dL=Math.hypot(u.pos.x-camera.position.x,55*cam.zoom,u.pos.z-camera.position.z),hiOn=dL<62?2:dL<95?1:0;for(const s of u.sol)if(s.alive){const sl=s.mesh.userData.setLod;if(sl)sl(hiOn);s.mesh.position.set(s.x-u.pos.x,0,s.z-u.pos.z);s.mesh.rotation.y=s.face;if(u.mesh.visible)animateSol(s,dt);}}
  else{u.mesh.rotation.y=u.face;suspend(u,dt);vehFx(u,dt);{const rt=u.mesh.userData.rotors;if(rt)for(const r of rt)r.rotation.y+=dt*(r.userData.sp||30);}const t=u.mesh.userData.turret;if(t){t.rotation.y=nrm(u.aim-u.face);if(t.userData.z0===undefined)t.userData.z0=t.position.z;if(u.kick>0)u.kick-=dt;t.position.z=t.userData.z0-Math.max(0,u.kick||0)*(u.type==='tank'?3:1.5);}}
  u.ring.position.set(u.pos.x,.14,u.pos.z);markTier(u);if(u.team!=='p')u.mesh.visible=!!u.vis;}
 for(const b of buildings)if(b.team!=='p')b.mesh.visible=!!b.vis;
 const showB=e=>{if(e.team!=='p'&&!e.vis){e.bar.visible=false;return;}const sh=e.hp<e.maxhp-.5||e.ring.visible||!e.built&&e.kind==='b';e.bar.visible=sh&&!e.dead;
  if(sh){e.bar.position.set(e.pos.x,e.h+1.4,e.pos.z);e.bar.quaternion.copy(camera.quaternion);const r=clamp(e.hp/e.maxhp,0,1),fg=e.bar.userData.fg;fg.scale.x=Math.max(.001,r);fg.position.x=-(1-r)*e.bar.userData.w/2;}};
 for(const u of units)showB(u);for(const b of buildings)showB(b);
 const pulse=.35+.2*Math.sin(time*6+performance.now()*.006);
 for(const s of slots.p){s.ring.visible=!s.taken&&s.i<SL[tech.p-1];s.ring.material.opacity=s===selSlot?.55+pulse*.8:placing?.45+pulse*.6:.3;s.ring.scale.setScalar(s===selSlot?1.25:1);}
 updPads();setCam();
 uiT-=dt;if(uiT<=0){uiT=.2;updHud();updPanel();}
 mmT-=dt;if(mmT<=0){mmT=.12;drawMM();}}
