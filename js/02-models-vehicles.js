/* ---------- model helpers ---------- */
/* ===== model kit: shared geometry, PBR materials, team paint, parts, bounds ===== */
const PAL={p:{paint:0x56604a,trim:0x2b2f2a,accent:0x3d7be0,glow:0x7fd0ff},e:{paint:0x6a3aa0,trim:0x24143a,accent:0xa24be0,glow:0x6dffb0},r:{paint:0x8a6840,trim:0x3a2c22,accent:0xf08a2c,glow:0xffb060}};
const mats={},gmats={},pmats={},GC={};
const mat=c=>mats[c]||(mats[c]=new T.MeshStandardMaterial({color:c,flatShading:true,metalness:.3,roughness:.65,envMapIntensity:.55}));
const matM=(c,m,r)=>{const k=c+'_'+m+'_'+r;return mats[k]||(mats[k]=new T.MeshStandardMaterial({color:c,flatShading:true,metalness:m,roughness:r,envMapIntensity:.8}));};
const emis=(c,i)=>{const k='e'+c+'_'+i;return mats[k]||(mats[k]=new T.MeshStandardMaterial({color:0x101010,emissive:c,emissiveIntensity:i||1.4,flatShading:true,roughness:.5}));};
const glow=c=>gmats[c]||(gmats[c]=new T.MeshBasicMaterial({color:c}));
/* team paint: one shared material per faction; setPaint recolours every model of that team at once */
const paintMat=f=>pmats[f]||(pmats[f]=Object.assign(new T.MeshStandardMaterial({color:PAL[f].paint,flatShading:true,metalness:.45,roughness:.5,envMapIntensity:.7}),{userData:{paint:f}}));
const accentMat=f=>pmats['a'+f]||(pmats['a'+f]=new T.MeshStandardMaterial({color:PAL[f].accent,flatShading:true,metalness:.3,roughness:.45,envMapIntensity:.6}));
function setPaint(f,hex,acc){PAL[f].paint=hex;paintMat(f).color.setHex(hex);if(acc!==undefined){PAL[f].accent=acc;accentMat(f).color.setHex(acc);}}
/* shared geometry cache: every model reuses the same buffers */
function sg(key,mk){return GC[key]||(GC[key]=(g=>{g.userData.shared=true;return g;})(mk()));}
const gBox=(w,h,d)=>sg('b'+w+'_'+h+'_'+d,()=>new T.BoxGeometry(w,h,d));
const gCyl=(rt,rb,h,n)=>sg('c'+rt+'_'+rb+'_'+h+'_'+n,()=>new T.CylinderGeometry(rt,rb,h,n));
const gCone=(r,h,n)=>sg('n'+r+'_'+h+'_'+n,()=>new T.ConeGeometry(r,h,n));
const gSph=(r,w,h)=>sg('s'+r+'_'+w+'_'+h,()=>new T.SphereGeometry(r,w,h));
/* tapered box (hull slopes, wedges): top and bottom width/depth */
const gTpr=(wt,wb,h,dt,db)=>sg('t'+wt+'_'+wb+'_'+h+'_'+dt+'_'+db,()=>{const g=new T.CylinderGeometry(.7071,.7071,h,4,1);g.rotateY(Math.PI/4);const P=g.attributes.position;
  for(let i=0;i<P.count;i++){const top=P.getY(i)>0;P.setX(i,P.getX(i)*(top?wt:wb));P.setZ(i,P.getZ(i)*(top?dt:db));}P.needsUpdate=true;g.computeVertexNormals();return g;});
/* chamfered block: octagonal footprint (cut corners) */
const gOct=(w,h,d)=>sg('o'+w+'_'+h+'_'+d,()=>{const g=new T.CylinderGeometry(.5,.5,h,8,1);g.rotateY(Math.PI/8);const P=g.attributes.position,k=1/Math.cos(Math.PI/8);for(let i=0;i<P.count;i++){P.setX(i,P.getX(i)*k*w);P.setZ(i,P.getZ(i)*k*d);}P.needsUpdate=true;g.computeVertexNormals();return g;});
function add(g,geo,m,x,y,z,rx,ry,rz){const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;g.add(o);return o;}
const bx=(g,w,h,d,c,x,y,z,rx,ry,rz)=>add(g,gBox(w,h,d),mat(c),x,y,z,rx,ry,rz);
const cy=(g,rt,rb,h,c,x,y,z,seg,rx,ry,rz)=>add(g,gCyl(rt,rb,h,seg||10),mat(c),x,y,z,rx,ry,rz);
const cn=(g,r,h,c,x,y,z,seg,rx,ry,rz)=>add(g,gCone(r,h,seg||6),mat(c),x,y,z,rx,ry,rz);
const sp=(g,r,c,x,y,z,sx,sy,sz)=>{const o=add(g,gSph(r,10,8),mat(c),x,y,z);if(sx)o.scale.set(sx,sy,sz);return o;};
const gl=(g,geo,c,x,y,z,rx,ry,rz)=>add(g,geo,glow(c),x,y,z,rx,ry,rz);
/* new-style builders: material passed in, so team paint/PBR/emissive plug straight in */
const mBox=(g,w,h,d,m,x,y,z,rx,ry,rz)=>add(g,gBox(w,h,d),m,x,y,z,rx,ry,rz);
const mTpr=(g,wt,wb,h,dt,db,m,x,y,z,rx,ry,rz)=>add(g,gTpr(wt,wb,h,dt,db),m,x,y,z,rx,ry,rz);
const mOct=(g,w,h,d,m,x,y,z,rx,ry,rz)=>add(g,gOct(w,h,d),m,x,y,z,rx,ry,rz);
const mCyl=(g,rt,rb,h,m,x,y,z,n,rx,ry,rz)=>add(g,gCyl(rt,rb,h,n||10),m,x,y,z,rx,ry,rz);
const mSph=(g,r,m,x,y,z,sx,sy,sz)=>{const o=add(g,gSph(r,10,8),m,x,y,z);if(sx)o.scale.set(sx,sy,sz);return o;};
/* named animation pivot: build the part inside the returned group, rotate the group to animate it */
function pivot(g,name,x,y,z){const p=new T.Group();p.position.set(x||0,y||0,z||0);g.add(p);(g.userData.parts=g.userData.parts||{})[name]=p;return p;}
/* finish a model: origin on the ground, records collision footprint and cost */
function fin(g,o){const b=new T.Box3().setFromObject(g),sz=b.getSize(new T.Vector3());g.userData.bounds={w:sz.x,h:sz.y,d:sz.z,r:Math.max(sz.x,sz.z)/2,minY:b.min.y};if(o)Object.assign(g.userData,o);return g;}
function cost(g){let tris=0,meshes=0;g.traverse(o=>{if(!o.isMesh)return;for(let q=o;q;q=q.parent)if(!q.visible)return;meshes++;const gm=o.geometry;tris+=(gm.index?gm.index.count:gm.attributes.position.count)/3;});const u=g.userData;return{tris:Math.round(tris),meshes,parts:Object.keys(u.parts||{}).length+(u.rig?(u.lv===2?7:0):0)+(u.turret?1:0)+(u.wheels?u.wheels.length:0)+(u.rotors?u.rotors.length:0)};}
/* image-based light so metal reads as metal (tiny, built once) */
let ENV=null;
try{const es=new T.Scene(),sph=new T.SphereGeometry(50,16,12),cols=[];const P=sph.attributes.position;
 for(let i=0;i<P.count;i++){const y=P.getY(i)/50,c=new T.Color().setRGB(.06+.22*Math.max(0,y)+.04,.065+.24*Math.max(0,y)+.045,.07+.26*Math.max(0,y)+.05);cols.push(c.r,c.g,c.b);}
 sph.setAttribute('color',new T.Float32BufferAttribute(cols,3));es.add(new T.Mesh(sph,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
 const pm=new T.PMREMGenerator(renderer);ENV=pm.fromScene(es).texture;scene.environment=ENV;pm.dispose();}catch(e){ENV=null;}
const HP=Math.PI/2;

/* ===== vehicle system: every vehicle = one builder + the shared rig below =====
   userData contract: turret (main yaw pivot, recoils on fire), subs[] (secondary turrets that track independently),
   wheels[] (spin with speed), legs[] (walker gait), rotors[], muzzles[] (fire points + flash mesh), exhausts[] (engine points),
   paintMeshes[] (team paint, swapped for damage states), sel (selection brackets), hover (skiff flag) */
const VEHS={},dmgMats={};
function mkCtx(f){const H=f!=='e',P=PAL[f];
 return{f,H,paint:paintMat(f),accent:accentMat(f),trim:matM(P.trim,.55,.5),dark:matM(0x1b1c1d,.45,.55),steel:matM(H?0x6f757a:0x7a6a8a,.85,.32),rubber:matM(0x141414,0,.95),
  glass:matM(0x1b2a38,.9,.08),glowM:emis(P.glow,1.7),lamp:emis(0xfff0c0,1.8),warn:emis(0xff7a20,1.5),flash:H?0xffd88a:0x7dffb8};}
function defVeh(id,fn){VEHS[id]=f=>{const g=new T.Group(),c=mkCtx(f),u=g.userData;u.wheels=[];u.muzzles=[];u.exhausts=[];u.rotors=[];u.subs=[];u.legs=[];fn(g,c,f);g.scale.setScalar(.72);return finishVeh(g,c);};}
function wheelAt(g,c,r,w,x,y,z){const wg=new T.Group();wg.position.set(x,y,z);g.add(wg);
 mCyl(wg,r,r,w,c.rubber,0,0,0,14,0,0,HP);mCyl(wg,r*.58,r*.58,w+.05,c.steel,0,0,0,8,0,0,HP);
 for(let i=0;i<4;i++){const a=i*HP;mBox(wg,w+.1,r*.14,r*.14,c.dark,0,Math.sin(a)*r*.38,Math.cos(a)*r*.38);}
 g.userData.wheels.push(wg);return wg;}
function muzzleAt(g,c,parent,x,y,z,s){s=s||1;const o=new T.Object3D();o.position.set(x,y,z);parent.add(o);
 const fl=new T.Mesh(gCone(.3*s,1.1*s,6),glow(c.flash));fl.rotation.x=HP;fl.position.z=.55*s;fl.visible=false;o.add(fl);o.userData.flash=fl;g.userData.muzzles.push(o);return o;}
function exhaustAt(g,c,parent,x,y,z,rx){mCyl(parent,.11,.14,.75,c.dark,x,y,z,8,rx||0);const o=new T.Object3D();o.position.set(x,y+.45,z);parent.add(o);g.userData.exhausts.push(o);return o;}
function subTurret(g,c,parent,x,y,z,s){const p=new T.Group();p.position.set(x,y,z);parent.add(p);g.userData.subs.push(p);
 mCyl(p,.28*s,.32*s,.18,c.steel,0,0,0,8);mBox(p,.4*s,.3*s,.5*s,c.paint,0,.22*s,0);mCyl(p,.05*s,.05*s,.9*s,c.dark,0,.24*s,.6*s,6,HP);return p;}
/* damage states: swap team-paint meshes to scorched / charred variants (per unit, materials shared) */
function dmgMat(team,st,acc){const k=team+st+(acc?'a':'p');if(dmgMats[k])return dmgMats[k];
 const base=new T.Color(acc?PAL[team].accent:PAL[team].paint).multiplyScalar(st===1?.5:.2);
 return dmgMats[k]=new T.MeshStandardMaterial({color:base,flatShading:true,metalness:.3,roughness:.95,emissive:st===2?0x3a1204:0,envMapIntensity:.3});}
const selMat=new T.LineBasicMaterial({color:0x7dff9a});
function finishVeh(g,c){const u=g.userData;u.paintMeshes=[];
 g.traverse(o=>{if(o.isMesh&&(o.material===c.paint||o.material===c.accent)){o.userData.mat0=o.material;o.userData.acc=o.material===c.accent;u.paintMeshes.push(o);}});
 const b=new T.Box3().setFromObject(g),sz=b.getSize(new T.Vector3()),ct=b.getCenter(new T.Vector3()),hx=sz.x/2+.15,hz=sz.z/2+.15,L=.7,pts=[];
 for(const sx of[-1,1])for(const sz2 of[-1,1]){const x=ct.x+sx*hx,z=ct.z+sz2*hz;pts.push(x,.08,z,x-sx*L,.08,z,x,.08,z,x,.08,z-sz2*L);}
 const sg2=new T.BufferGeometry();sg2.setAttribute('position',new T.Float32BufferAttribute(pts,3));const sel=new T.LineSegments(sg2,selMat);sel.visible=false;g.add(sel);u.sel=sel;
 return fin(g);}
function setVehDmg(ud,team,st){for(const m of ud.paintMeshes)m.material=st?dmgMat(team,st,m.userData.acc):m.userData.mat0;if(ud.vcm)ud.vcm.color.setScalar([1,.62,.32][st]);}
function vehFx(u,dt){const ud=u.mesh.userData;if(!ud.exhausts)return;
 if(ud.sel)ud.sel.visible=u.ring.visible;
 if(u.flashT>0){u.flashT-=dt;if(u.flashT<=0)for(const m of ud.muzzles)m.userData.flash.visible=false;}
 const fr=u.hp/u.maxhp,st=fr<.33?2:fr<.66?1:0;
 if(st!==u.dmgSt){u.dmgSt=st;setVehDmg(ud,u.team,st);}
 if(ud.detail){const dd=Math.hypot(u.pos.x-camera.position.x,55*cam.zoom,u.pos.z-camera.position.z)<110;if(ud.dOn!==dd){ud.dOn=dd;for(const m of ud.detail)m.visible=dd;}}
 const S=u.sus,spd=S?S.sp:0,tv=nrm(u.aim-u.face);
 for(const p of ud.subs){p.rotation.y+=nrm(tv+Math.sin(time*.7+u.id)*.5-p.rotation.y)*Math.min(1,dt*5);}
 if(ud.legs.length){const sp=Math.min(1,spd/5);for(const l of ud.legs)l.rotation.x=Math.sin((S?S.wh:0)*.9+l.userData.ph)*.4*sp;}
 if(!u.mesh.visible)return;
 u.fxT=(u.fxT||0)-dt;if(u.fxT<=0){u.fxT=st?.16:spd>1?.2:.9;const V=new T.Vector3();
  if(ud.exhausts.length&&(spd>1||u.fxT>.5||st)){const ex=ud.exhausts[(Math.random()*ud.exhausts.length)|0];ex.getWorldPosition(V);
   if(st===2){smoke(V.x,V.y,V.z,Math.random()<.5?0xff7a20:0x1a1a1a,1.1,.9);}
   else if(st===1){smoke(V.x,V.y,V.z,0x2a2a2a,1.1,1.1);}
   else smoke(V.x,V.y,V.z,u.team==='e'?0x6dffb0:0x555555,.55,.7);}}}
function launchParts(e){const ud=e.mesh.userData;e.mesh.updateMatrixWorld(true);const ps=[];if(ud.turret)ps.push(ud.turret);for(const w of(ud.wheels||[]).slice(0,4))ps.push(w);for(const s of(ud.subs||[]))ps.push(s);
 for(const p of ps){const isT=p===ud.turret;scene.attach(p);p.traverse(c=>{if(c.isMesh)c.material=charMat;});const a=Math.random()*6.28,s=4+Math.random()*5;
  wrecks.push({m:p,x:p.position.x,y:p.position.y,z:p.position.z,vx:Math.sin(a)*s,vz:Math.cos(a)*s,vy:(isT?18:11)+Math.random()*9,sx:(Math.random()-.5)*14,sz:(Math.random()-.5)*14,t:0,landed:false,flip:false,lift:0,h:.4,st:isT?0:99});}
 ud.turret=null;ud.wheels=[];ud.subs=[];ud.muzzles=[];ud.exhausts=[];}
/* ---- alien (Vaelith) shared skeletons ---- */
function alienSkiff(g,c,o){const u=g.userData;u.hover=true;const L=o.L,W=o.W;
 mTpr(g,W*.35,W,.7,L*.55,L,c.paint,0,1.15,0);mTpr(g,W*.15,W*.5,.45,L*.2,L*.5,c.paint,0,1.0,L*.5);
 mBox(g,W*1.1,.1,L*.5,c.trim,0,1.55,-L*.1);
 for(const sx of[-1,1]){mSph(g,.7,c.paint,sx*W*.62,.8,-L*.15,.8,.6,2.1);mCyl(g,.55,.55,.12,c.glowM,sx*W*.62,.45,-L*.15,12);mTpr(g,.12,.5,1.2,.9,1.7,c.accent,sx*W*.5,1.7,-L*.35,0,0,sx*.25);
  mBox(g,.08,.08,L*.7,c.glowM,sx*W*.3,1.35,0);}
 mSph(g,.5,c.glowM,0,1.7,L*.18,1,.5,1.6);
 const tg=new T.Group();tg.position.set(0,1.85,-L*.15);g.add(tg);u.turret=tg;mSph(tg,.5,c.paint,0,0,0);mBox(tg,.5,.3,.5,c.trim,0,-.2,0);
 for(let i=0;i<o.n;i++){const x=(i-(o.n-1)/2)*.4;mCyl(tg,.07,.1,o.len,c.dark,x,.02,o.len/2+.3,8,HP);muzzleAt(g,c,tg,x,.02,o.len+.35,1);}
 exhaustAt(g,c,g,0,1.5,-L*.5);skiffDetail(g,c,o,tg);}

function hiDetail(g,sp,parent){const u=g.userData,vm=u.vcm=u.vcm||vcMetal.clone(),Lm=new T.Mesh(mergeHi(sp,0,0,0,'lite'),vm),Dm=new T.Mesh(mergeHi(sp,0,0,0,'only'),vm);(parent||g).add(Lm,Dm);(u.detail=u.detail||[]).push(Dm);}
const VP={plate:0x3a1c5a,chit:0x7a4cb0,dk:0x24143a,gl:0x33f0ff,gr:0x6dffb0,bone:0xcfc3dc,col:0xa24be0};
function skiffDetail(g,c,o,tg){const L=o.L,W=o.W,V=VP,H=[],U=[];
 for(const sx of[-1,1]){H.push(SB(W*.5,.14,L*.55,V.plate,sx*W*.28,1.62,-L*.1,{rz:sx*.2,k:2}),SB(.1,.34,L*.36,V.col,sx*W*.62,1.2,-L*.15,{rz:sx*.5}),
  DD(SB(.9,.05,.1,V.gl,sx*W*.62,1.0,-L*.4)),DD(SB(.9,.05,.1,V.gl,sx*W*.62,1.0,-L*.15)),DD(SB(.9,.05,.1,V.gl,sx*W*.62,1.0,L*.1)),
  DD(SN(.12,1.1,V.bone,sx*W*.25,1.05,L*.6,4,{rx:HP})),DD(SN(.1,.8,V.col,sx*.4,1.5,-L*.52,4,{rx:-1.9})),DD(SS(.1,V.gl,sx*.28,1.42,L*.3)));}
 H.push(SB(W*.7,.12,L*.6,V.dk,0,.62,0),DD(SS(.25,V.gl,0,1.4,L*.28,{sz:1.6,sy:.6})));for(let i=0;i<4;i++)H.push(SB(.14,.2,.5,V.plate,0,1.62+(i<2?i*.02:(3-i)*.02),-L*.4+i*.7,{k:2}));
 U.push(SC(.2,.25,.8,V.plate,0,.02,.8,8,{rx:HP}),SS(.34,V.chit,0,0,-.1,{k:2}),DD(SC(.2,.2,.05,V.gl,0,.02,1.2,8,{rx:HP})),DD(SC(.17,.17,.05,V.gl,0,.02,o.len*.7,8,{rx:HP})));
 hiDetail(g,H,g);hiDetail(g,U,tg);}
function alienWalker(g,c,o){const u=g.userData;mSph(g,o.R,c.paint,0,o.R*1.15+.5,0,1.15,.55,1.35);mBox(g,o.R*1.1,.2,o.R*1.5,c.trim,0,o.R*1.35+.5,-.2);
 for(let i=0;i<o.legs;i++){const side=i%2?1:-1,row=(i>>1)-((o.legs/2-1)/2);const p=new T.Group();p.position.set(side*o.R*.9,o.R*.95+.4,row*o.R*.9);g.add(p);p.userData.ph=i*1.1;u.legs.push(p);
  mBox(p,.28,o.R*1.2,.28,c.trim,side*.55,-o.R*.5,0,0,0,-side*.55);mBox(p,.26,o.R*.9,.26,c.paint,side*1.05,-o.R*1.1,0,0,0,side*.25);mBox(p,.5,.14,.5,c.dark,side*1.3,-o.R*1.55,0);}
 mCone2(g,c);const tg=new T.Group();tg.position.set(0,o.R*1.55+.55,.3);g.add(tg);u.turret=tg;mSph(tg,o.R*.5,c.paint,0,0,0);mBox(tg,o.R*.5,.2,o.R*.5,c.glowM,0,o.R*.4,0);
 for(let i=0;i<o.n;i++){const x=(i-(o.n-1)/2)*.55;mCyl(tg,.12,.2,o.len,c.dark,x,0,o.len/2+.3,8,HP);mCyl(tg,.22,.22,.5,c.glowM,x,0,o.len+.45,8,HP);muzzleAt(g,c,tg,x,0,o.len+.75,1.2);}
 exhaustAt(g,c,g,0,o.R*1.5+.6,-o.R*1.3);}
function mCone2(g,c){}

/* ---- Ironguard vehicle detail layers (merged hi-detail meshes; DD parts hide when far, the rest stays) ---- */
function ironVeh(kind,g,c,tg,rk){const RB=c.f==='r',plate=RB?0x5b4632:0x3b4046,dk=RB?0x2a211a:0x1f2224,olive=RB?0x6a4a30:0x4a5a30,steel=RB?0x7a6a58:0x6a7076,tan=RB?0x7a6a48:0x8a7d5a,white=0xe6e2d0,col=FAC[c.f].col,warn=0xd9a82a,H=[],U=[],R=[];
 if(kind==='hog'){
  for(const sx of[-1,1]){
   H.push(SB(.05,.5,1.4,plate,sx*1.02,1.3,.3,HK),SB(.05,.1,1.4,col,sx*1.04,1.05,.3),DD(SB(.05,.5,.1,dk,sx*1.04,1.3,-.5)),
    DD(SB(.05,.2,.12,dk,sx*1.0,2.1,.7)),DD(SB(.12,.14,.05,0x2a3a40,sx*1.05,2.12,.76)),
    DD(SC(.04,.04,.5,dk,sx*.9,.5,-2.1,5)),DD(SB(.45,.35,.05,dk,sx*1.25,.5,-.75)),DD(SB(.45,.35,.05,dk,sx*1.25,.5,2.0)),
    DD(SB(.35,.04,.1,dk,sx*.4,1.68,1.3,{rx:-.16})),DD(SB(.35,.04,.1,dk,sx*.4,1.68,1.55,{rx:-.16})),
    DD(SB(.25,.35,.12,olive,sx*.85,1.75,-2.0)),DD(SB(.18,.25,.1,steel,sx*.85,1.75,-2.1)));
   for(const z of[-1.4,1.4])H.push(DD(SC(.12,.12,.06,steel,sx*1.52,.58,z,8,{rz:HP})));}
  H.push(SB(2.2,.12,.2,steel,0,.62,2.1),SB(2.3,.12,.3,plate,0,.98,2.1),DD(SC(.16,.16,.5,dk,0,.68,2.0,8,{rz:HP})),
   DD(SB(1.5,.05,1.1,dk,0,2.48,0)),DD(SB(1.5,.04,.06,steel,0,2.52,-.3)),DD(SB(1.5,.04,.06,steel,0,2.52,.3)),
   SC(.45,.45,.18,dk,0,1.5,-2.0,10,{rx:HP}),DD(SC(.3,.3,.2,steel,0,1.5,-2.0,8,{rx:HP})),SB(1.9,.06,.3,col,0,1.4,-2.2),
   DD(SC(.03,.03,2.2,dk,-1.0,3.3,-1.4,4)),DD(SB(2.0,.05,.5,plate,0,1.64,1.65,{rx:-.16})),DD(SB(.2,.5,.08,warn,.4,1.1,-2.25)));
  U.push(SB(.95,.55,.08,plate,0,.36,.64,{rx:-.15,k:1}),DD(SC(.07,.07,.4,dk,0,.7,.1,6)),DD(SS(.1,0x2a3a40,0,.95,.1)));
  for(const sx of[-1,1])U.push(SB(.04,.22,.42,col,sx*.46,.4,-.05),DD(SC(.03,.03,.55,steel,sx*.38,.28,.45,5,{rx:HP})),SC(.12,.12,.6,plate,sx*.2,.33,1.2,8,{rx:HP}),DD(SB(.18,.14,.3,olive,sx*.62,.12,-.45)));}
 if(kind==='rtruck'){
  for(const sx of[-1,1]){
   H.push(SB(.3,.38,1.15,plate,sx*1.22,1.06,-1.0,HK),SB(.31,.08,1.0,col,sx*1.22,1.28,-1.0),DD(SB(.04,.2,.4,steel,sx*1.38,1.0,-1.0)),
    SB(.5,.06,.5,dk,sx*.9,.33,-2.9),DD(SB(.12,.4,.12,steel,sx*.9,.5,-2.9)),DD(SB(.3,.14,.06,0xb02a1a,sx*.7,1.2,-2.74)),
    DD(SB(.05,.18,.12,dk,sx*1.0,2.35,2.3)),DD(SB(.45,.35,.05,dk,sx*1.28,.5,-1.0)),DD(SB(.45,.35,.05,dk,sx*1.28,.5,1.0)),
    DD(SC(.04,.04,.5,dk,sx*.4,.7,-3.0,5)));
   for(const z of[-2,0,2])H.push(DD(SC(.13,.13,.06,steel,sx*1.58,.62,z,8,{rz:HP})));}
  H.push(DD(SB(1.0,.3,.05,dk,0,1.5,2.92)),SB(1.4,.1,.22,plate,0,2.5,2.0),DD(SB(.9,.05,.05,0xd9a82a,0,2.57,2.0)),
   DD(SB(1.4,.06,.5,dk,0,1.62,2.65,{rx:-.1})),SB(2.2,.2,.1,plate,0,1.05,3.0),DD(SC(.12,.12,.5,dk,0,.78,3.0,8,{rz:HP})),
   SB(2.1,.05,.1,warn,0,1.5,-2.72),DD(SC(.3,.3,.14,dk,0,1.95,-2.3,10,{rx:HP})),DD(SB(1.8,.05,.5,steel,0,1.33,-.2)));
  U.push(SC(1.08,1.08,.08,dk,0,.12,0,16),DD(SC(.08,.08,1.2,steel,-.7,.55,-.75,8,{rx:-.9})),DD(SC(.08,.08,1.2,steel,.7,.55,-.75,8,{rx:-.9})),DD(SB(.5,.2,.4,olive,.5,.3,-.9)));
  for(const sx of[-1,1])R.push(SB(.06,1.3,2.5,plate,sx*1.03,0,0,HK),SB(.07,.2,1.2,col,sx*1.05,.4,.2),DD(SB(.06,.35,.5,dk,sx*1.06,-.2,-.6)));
  R.push(DD(SB(.9,.05,.6,steel,0,.7,-.4)),DD(SC(.03,.03,2.0,dk,.5,.72,.2,4,{rx:HP})),SB(2.0,.2,.05,warn,0,-.5,-1.27),SB(2.0,.2,.05,dk,0,-.3,-1.27,{k:1}));
  for(let r=0;r<2;r++)for(let k=0;k<3;k++){const x=(k-1)*.62,y=(r-.5)*.58;R.push(DD(SC(.28,.28,.06,dk,x,y,1.3,10,{rx:HP})),SB(.5,.06,.12,steel,x,y+.3,1.1));}}
 if(kind==='hunter'){
  for(const sx of[-1,1]){
   for(let i=0;i<4;i++)H.push(SB(.06,.45,.85,plate,sx*1.8,1.1,-1.35+i*.9,HK),DD(SC(.04,.04,.05,steel,sx*1.84,1.2,-1.35+i*.9,6,{rz:HP})));
   H.push(SB(.07,.12,3.4,col,sx*1.82,.88,0),DD(SB(.12,.12,.25,steel,sx*.8,.85,2.55)),DD(SB(.38,.22,.1,dk,sx*.9,1.4,2.32)),
    SB(.5,.3,.5,olive,sx*.7,2.05,-2.1,HK),DD(SB(.4,.06,.4,steel,sx*.7,2.22,-2.1)),DD(SB(.5,.3,.05,dk,sx*1.7,.5,-2.3)),DD(SB(.5,.3,.05,dk,sx*1.7,.5,2.3)));
   U.push(SB(.08,.35,1.6,plate,sx*1.08,.25,0,HK),SB(.04,.22,.5,col,sx*1.13,.28,.05));
   for(let i=0;i<4;i++)U.push(DD(SC(.06,.06,.28,dk,sx*.7,.78,.7-i*.17,6,{rx:.3,rz:-sx*.4})));}
  H.push(DD(SC(.025,.025,2.4,dk,-.8,2.9,-1.9,4)),SB(2.0,.06,.12,steel,0,1.62,2.25,{rx:-.3}),DD(SB(1.6,.05,.3,dk,0,1.55,2.3,{rx:-.3})),SB(1.6,.1,.5,plate,0,1.9,-2.45,HK));
  U.push(SC(.26,.26,.9,plate,0,.42,2.4,10,{rx:HP}),SC(.23,.23,1.2,plate,0,.42,3.7,10,{rx:HP}),DD(SB(.55,.06,.14,dk,0,.72,5.0)),DD(SB(.55,.06,.14,dk,0,.12,5.0)),
   SB(1.4,.4,.5,plate,0,.35,-1.3,HK),DD(SB(.5,.25,.3,olive,-.4,.65,-1.35)),DD(SB(.5,.25,.3,tan,.4,.65,-1.35)),
   DD(SC(.3,.3,.08,steel,-.45,.78,-.3,10)),DD(SC(.05,.05,.35,dk,-.5,.98,-.55,6)),DD(SS(.13,0x2a3a40,-.5,1.18,-.55)),SB(1.3,.5,.12,plate,0,.4,1.25,{rx:-.2,k:1}));}
 if(kind==='heavy'){
  for(const sx of[-1,1]){
   for(let i=0;i<6;i++)H.push(SB(.1,.62,.9,plate,sx*2.32,1.12,-2.4+i*.96,HK),DD(SC(.035,.035,.05,steel,sx*2.38,1.25,-2.4+i*.96-.3,6,{rz:HP})),DD(SC(.035,.035,.05,steel,sx*2.38,1.25,-2.4+i*.96+.3,6,{rz:HP})));
   H.push(SB(.03,.3,.7,white,sx*2.39,1.15,-.6),DD(SB(.03,.3,.07,col,sx*2.39,1.15,-.1)),DD(SB(.03,.3,.07,col,sx*2.39,1.15,.05)),
    DD(SC(.06,.06,3.4,dk,sx*1.72,2.0,.4,6,{rx:HP})),DD(SC(.03,.03,3.0,dk,sx*1.75,3.4,-2.5,4)),DD(SB(.3,.2,.1,0xfff0c0,sx*1.3,1.45,2.95)),
    DD(SB(.6,.4,.5,olive,sx*1.55,2.0,2.0)),DD(SB(.7,.12,.5,steel,sx*1.25,2.22,1.1)),DD(SB(.5,.5,.14,dk,sx*.9,1.45,-3.02)));
   U.push(SB(.14,.55,.7,plate,sx*1.66,.55,1.0,HK),SB(.14,.55,.7,plate,sx*1.66,.55,.2,HK),SB(.14,.55,.7,plate,sx*1.66,.55,-.6,HK),SB(.04,.3,.6,col,sx*1.75,.58,.2),
    DD(SB(.6,.4,.4,tan,sx*.7,1.0,-1.8)),SC(.26,.26,1.2,plate,sx*.5,.6,3.5,10,{rx:HP}),SC(.36,.36,.3,steel,sx*.5,.6,5.25,10,{rx:HP}),DD(SC(.28,.28,.5,plate,sx*.5,.6,4.2,10,{rx:HP})));
   for(let i=0;i<4;i++)U.push(DD(SC(.08,.08,.3,dk,sx*1.15,1.0,.9-i*.18,6,{rx:.3,rz:-sx*.5})));}
  H.push(SB(2.8,.1,1.4,plate,0,2.14,2.45,{rx:-.4,k:1}),SB(3.4,.14,.5,plate,0,1.3,3.05),SB(2.4,.4,.6,tan,0,2.15,-3.0,HK),DD(SB(1.2,.08,.5,dk,0,1.4,3.25)));
  for(let x=-1.2;x<=1.21;x+=.4)H.push(DD(SB(.3,.05,.14,dk,x,2.1,-.55)));
  U.push(SB(2.8,.7,.8,plate,0,.55,-1.75,HK),DD(SC(.44,.44,.08,steel,-.75,1.2,-.8,10)),DD(SC(.04,.04,.7,dk,-.75,1.7,-.5,4,{rx:HP})),SB(.06,.25,.8,col,0,1.02,.4));}
 if(RB){const sheet=0x8a6a44,rust=0x6a4a30,T={hog:[[-.9,1.5,1.0,.9,.8,.1],[.9,1.55,-.3,.8,.9,-.1],[-.2,2.52,.1,1.5,1.1,.05]],rtruck:[[-.2,2.55,2.0,1.5,.9,.05],[.3,1.75,-2.2,1.9,.8,-.1]],hunter:[[.3,1.88,1.9,1.6,.9,-.3],[-.5,2.02,-1.0,1.1,.8,0]],heavy:[[.3,2.2,-1.6,2.6,1.2,.05],[-.6,2.25,1.2,1.4,.9,-.2]]};for(const q of T[kind]||[])H.push(SB(q[3],.07,q[4],(q[0]>0)?sheet:rust,q[0],q[1],q[2],{rx:q[5],k:1}),DD(SC(.42,.42,.22,dk,q[0]+.3,q[1]+.22,q[2]-.2,10,{rx:HP})));}
 if(H.length)hiDetail(g,H,g);if(U.length)hiDetail(g,U,tg);if(R.length)hiDetail(g,R,rk);kPal=0;}
/* ---- 1 scout car (type hog) ---- */
defVeh('hog',(g,c,f)=>{
 if(!c.H){alienSkiff(g,c,{L:3.8,W:2.1,n:1,len:1.5});return;}
 mBox(g,2.0,.45,3.9,c.trim,0,.78,0);
 mTpr(g,1.85,2.3,.75,3.1,3.9,c.paint,0,1.25,-.05);
 mTpr(g,1.4,1.95,.4,1.0,1.7,c.paint,0,1.55,1.5,-.16);mBox(g,1.2,.06,.7,c.dark,0,1.78,1.5,-.16);
 mTpr(g,1.5,1.85,.8,1.2,1.7,c.paint,0,1.95,.0);
 mBox(g,1.45,.06,.8,c.glass,0,2.1,.85,-.85);for(const sx of[-1,1])mBox(g,.06,.45,1.05,c.glass,sx*.88,2.0,-.0);
 mBox(g,1.7,.08,1.3,c.trim,0,2.42,0);
 mBox(g,2.3,.3,.35,c.accent,0,.85,2.0);for(const sx of[-1,1]){mBox(g,.32,.2,.14,c.lamp,sx*.8,1.3,1.97);mBox(g,.05,1.15,.05,c.dark,sx*.95,2.6,-1.2);}mBox(g,2,.05,.05,c.dark,0,3.12,-1.2);
 for(const sx of[-1,1])for(const z of[-1.4,1.4]){mBox(g,.55,.12,1.15,c.paint,sx*1.25,1.18,z);wheelAt(g,c,.58,.5,sx*1.25,.58,z);}
 mBox(g,1.9,.14,1.35,c.paint,0,1.35,-1.55);mBox(g,.7,.4,.5,c.trim,-.5,1.6,-1.65);mBox(g,.5,.3,.5,c.accent,.55,1.55,-1.7);
 const tg=new T.Group();tg.position.set(0,2.55,-.35);g.add(tg);g.userData.turret=tg;
 mCyl(tg,.6,.65,.16,c.steel,0,0,0,12);mBox(tg,.9,.5,.85,c.paint,0,.33,0);mBox(tg,.3,.28,.5,c.dark,0,.62,-.1);
 for(const sx of[-1,1]){mCyl(tg,.07,.09,1.45,c.dark,sx*.2,.33,1.0,8,HP);mCyl(tg,.13,.13,.3,c.steel,sx*.2,.33,1.7,8,HP);muzzleAt(g,c,tg,sx*.2,.33,1.9,.8);mBox(tg,.3,.34,.3,c.trim,sx*.62,.28,-.15);}
 for(const sx of[-1,1])exhaustAt(g,c,g,sx*.75,1.15,-2.02);mCyl(g,.03,.03,1.2,c.dark,.9,3.2,-1.3,4);if(c.f!=='e')ironVeh('hog',g,c,tg);});
/* ---- 2 battle tank (type tank) ---- */
/* ---- HSA battle tank detail layer (hi-detail merged mesh; hidden by LOD when far) ---- */
function tankDetail(g,c,tg){const RB=c.f==='r';kPal=RB?3:0;const plate=RB?0x5b4632:0x3b4046,dk=RB?0x2a211a:0x1f2224,tan=RB?0x7a6a48:0x8a7d5a,steel=RB?0x7a6a58:0x6a7076,col=FAC[c.f].col,white=RB?0xd9c9a0:0xe6e2d0;
 const H=[],U=[];
 for(const sx of[-1,1]){
  for(let z=-2.3;z<=2.31;z+=.27)H.push(DD(SB(.86,.05,.17,0x2a2a27,sx*1.6,1.04,z)));
  for(let i=0;i<5;i++)H.push(SB(.1,.56,.9,plate,sx*2.26,1.05,-1.9+i*.98,HK));
  for(let i=0;i<5;i++)for(const zz of[-.36,.36])H.push(DD(SC(.035,.035,.05,steel,sx*2.32,1.2,-1.9+i*.98+zz,6,{rz:HP})));
  H.push(DD(SC(.06,.06,3.2,dk,sx*1.3,1.9,-.9,6,{rx:HP})),DD(SB(.2,.4,.22,0x4a5a30,sx*1.0,1.98,-2.3)),DD(SB(.2,.4,.22,0x4a5a30,sx*1.3,1.98,-2.3)),
   DD(SB(.34,.26,.18,dk,sx*.9,1.75,2.42)),DD(SB(.2,.14,.1,0xfff0c0,sx*.9,1.75,2.52)),SB(.82,.05,.6,plate,sx*1.6,1.36,2.1,{rx:-.08}),SB(.82,.05,.6,plate,sx*1.6,1.36,-2.2),
   SB(.03,.3,.62,white,sx*2.33,1.2,-.6),DD(SB(.03,.3,.07,col,sx*2.33,1.2,-.1)),DD(SB(.03,.3,.07,col,sx*2.33,1.2,.05)),DD(SB(.03,.3,.07,col,sx*2.33,1.2,.2)),
   DD(SB(.5,.5,.14,0x2c2e2a,sx*.7,1.3,-2.5)),DD(SB(.5,.06,.4,steel,sx*1.0,1.77,1.75)));
  for(let i=0;i<4;i++)H.push(DD(SB(.46,.06,.2,0x2a2a27,sx*.4,1.9+i*.06,-1.0)));}
 H.push(SB(2.0,.1,1.0,plate,0,1.94,2.15,{rx:-.38,k:1}),SB(2.5,.12,.4,plate,0,1.25,2.55),SB(1.4,.1,.5,plate,0,1.8,-1.8,{k:1}),SB(.9,.3,.5,tan,0,1.98,-2.35,{k:1}));
 for(let x=-.9;x<=.91;x+=.45)H.push(DD(SB(.34,.05,.14,dk,x,1.9,-.55)));
 // turret frame detail (origin = turret pivot)
 for(const sx of[-1,1]){for(let i=0;i<3;i++)U.push(SB(.14,.34,.42,plate,sx*1.28,.55,.9-i*.55,HK));
  for(let i=0;i<3;i++)U.push(DD(SC(.07,.07,.28,dk,sx*1.05,.95,.8-i*.18,6,{rx:.3,rz:-sx*.5})));
  U.push(SB(.04,.3,.5,white,sx*1.33,.55,-.9),SB(.18,.16,.5,plate,sx*.9,.95,-1.2,{k:1}));}
 for(let i=0;i<4;i++)U.push(SB(.4,.3,.16,plate,-.6+i*.4,.5,2.05,HK));
 U.push(SB(1.8,.5,.5,plate,0,.55,-1.55,HK),DD(SB(.5,.3,.34,tan,.5,.9,-1.6,HK)),DD(SB(.5,.3,.34,0x4a5a30,-.5,.9,-1.6)),DD(SB(1.5,.05,.2,0x2a2a27,0,.84,-1.5)),
  SC(.27,.27,.18,plate,0,.52,2.2,10,{rx:HP}),SC(.27,.27,.18,plate,0,.52,3.2,10,{rx:HP}),SC(.3,.3,.4,steel,0,.52,3.9,10,{rx:HP}),
  DD(SB(.1,.12,.7,dk,-.5,1.62,-.1)),DD(SB(.22,.2,.3,dk,-.5,1.5,-.45)),DD(SB(.3,.06,.3,col,.7,1.04,-.7)),SB(.04,.5,.5,col,0,.5,-1.82));
 if(RB){const rust=0x6a4a30,sheet=0x8a6a44;
  for(let i=0;i<4;i++)H.push(SB(1.1,.06,.7,i%2?rust:sheet,-1.0+i*.65,1.4+i*.015,2.2-i*.05,{rx:-.2+i*.07,rz:(i-1.5)*.05,k:1}));
  for(const sx of[-1,1]){H.push(SB(.08,.8,1.6,sheet,sx*2.4,1.45,.7,{rz:sx*.08,k:1}),SB(.08,.7,1.1,rust,sx*2.4,1.5,-1.1,{k:1}),DD(SC(.03,.03,.1,steel,sx*2.46,1.7,.2,6,{rz:HP})),DD(SC(.03,.03,.1,steel,sx*2.46,1.3,1.1,6,{rz:HP})),
   SC(.14,.14,2.2,dk,sx*.7,2.3,-2.5,8,{rx:HP*.2}),DD(SC(.2,.2,.1,rust,sx*.7,3.35,-3.0,8)),DD(SB(.4,.34,.4,0x4a5a30,sx*1.35,2.1,-2.55)));
   for(let i=0;i<4;i++)H.push(DD(SN(.1,.5,steel,sx*(.2+i*.5),1.35,3.0,4,{rx:HP})));}
  H.push(SB(2.4,.3,.5,rust,0,1.3,2.85,{rx:-.1,k:1}),DD(SB(1.2,.3,.6,0x5a5a40,.3,2.15,-2.1,{ry:.1})),DD(SC(.28,.28,.3,dk,-.6,2.2,-1.5,10,{rx:HP,rz:HP})),DD(SC(.28,.28,.3,dk,-.2,2.2,-1.5,10,{rx:HP,rz:HP})));
  for(let i=0;i<3;i++)U.push(SB(1.9-i*.2,.08,.12,steel,0,.95+i*.0,1.55+i*.0,{k:1}));
  for(const sx of[-1,1])for(let i=0;i<4;i++)U.push(SB(.08,.5,.08,dk,sx*(1.0-i*.0),.55,.9+i*.3));
  U.push(SB(2.0,.12,.9,rust,0,.88,-.1,{rx:-.05,k:1}),DD(SB(.5,.3,.3,0xd9702a,-.7,.95,-1.5)),DD(SC(.2,.2,.6,0x3d5a2a,.7,.98,-1.5,10,{rz:HP})));}
 const vm=g.userData.vcm=g.userData.vcm||vcMetal.clone(),mk=(sp,parent,mode)=>{const m=new T.Mesh(mergeHi(sp,0,0,0,mode),vm);parent.add(m);return m;};
 mk(H,g,'lite');mk(U,tg,'lite');(g.userData.detail=g.userData.detail||[]).push(mk(H,g,'only'),mk(U,tg,'only'));kPal=0;}

function trackSide(g,c,sx,len,n){const x=sx*1.6;
 mBox(g,.85,.8,len,c.rubber,x,.62,0);mTpr(g,.85,.85,.8,len*.6,len,c.rubber,x,.62,0);
 mTpr(g,.9,.95,.3,len,len+.4,c.paint,x,1.2,0);mTpr(g,.5,.9,.45,len-.8,len+.2,c.paint,sx*1.95,.95,0,0,0,sx*.12);
 mBox(g,.12,.1,len,c.accent,x+sx*.4,1.38,0);
 const k=n,step=(len-1.4)/(k-1);for(let i=0;i<k;i++)wheelAt(g,c,i===0||i===k-1?.46:.4,.35,sx*1.98,.52,-len/2+.7+i*step);
 for(let i=0;i<3;i++)mCyl(g,.14,.14,.3,c.steel,sx*1.9,1.1,-len/2+1.2+i*(len-2.4)/2,8,0,0,HP);}

/* ---- Vaelith Crawler (tank): quality-standard six-legged siege walker ---- */
function crawlerTank(g0,c,o){o=o||{R:1.7,legs:6,n:1};const u=g0.userData,Rr=1.7,k=o.R/1.7,g=new T.Group();g.scale.setScalar(k);g0.add(g);g.userData=u;const H0=Rr*.95+.4,plate=0x3a1c5a,chit=0x7a4cb0,dk=0x24143a,gl=0x33f0ff,gr=0x6dffb0,bone=0xcfc3dc,col=FAC.e.col;
 const seg=(p,x0,y0,x1,y1,w,mat)=>{const L=Math.hypot(x1-x0,y1-y0);mBox(p,w,L,w*1.1,mat,(x0+x1)/2,(y0+y1)/2,0,0,0,Math.atan2(-(x1-x0),y1-y0));};
 const H=[],U=[],LG=[];
 // hull
 mSph(g,Rr,c.paint,0,2.45,0,1.2,.6,1.4);mBox(g,2.6,.34,3.4,c.dark,0,1.6,0);mBox(g,Rr*1.2,.2,Rr*1.6,c.trim,0,3.1,-.4);
 for(let i=0;i<5;i++){const z=-1.8+i*.85,y=2.45+1.02*Math.sqrt(Math.max(0,1-(z/2.38)**2));H.push(SB(1.5-Math.abs(z)*.18,.13,.66,plate,0,y+.03,z,{rx:z*.07,k:2}),DD(SB(.1,.05,.6,gl,0,y+.12,z,{rx:z*.07})));}
 for(const sx of[-1,1]){H.push(SB(.1,.8,2.6,col,sx*2.0,2.55,-.1,{rz:sx*.3}),SB(.1,.5,1.4,plate,sx*1.85,2.1,-.1,{rz:sx*.3}),
  DD(SB(.05,.1,2.0,gr,sx*2.08,2.62,-.1,{rz:sx*.3})),SB(.2,.2,1.2,bone,sx*.6,2.2,2.5,{ry:-sx*.3}),DD(SN(.14,.9,bone,sx*.78,2.2,3.15,4,{rx:HP,ry:-sx*.3})),
  DD(SS(.12,gl,sx*.3,2.75,2.55)),DD(SS(.09,gl,sx*.62,2.65,2.45)),DD(SS(.35,gr,sx*.7,2.7,-2.2)),DD(SC(.1,.14,.5,dk,sx*.7,2.45,-2.6,6,{rx:HP})));}
 H.push(SB(2.2,.3,.5,plate,0,2.1,2.45,{rx:-.4}),SB(1.8,.5,.4,dk,0,2.7,-2.6));
 // legs: hip -> knee -> foot, built to connect
 for(let i=0;i<o.legs;i++){const sd=i%2?1:-1,row=(i>>1)-((o.legs/2-1)/2),p=new T.Group();p.position.set(sd*Rr*.9,H0,row*Rr*.9);g.add(p);p.userData.ph=i*1.1;u.legs.push(p);
  const kx=sd*2.1,ky=1.0,fx=sd*3.0,fy=-H0;
  seg(p,sd*.2,.1,kx,ky,.46,c.paint);seg(p,kx,ky,fx,fy+.15,.3,c.trim);mSph(p,.36,c.dark,sd*.2,.1,0);mSph(p,.3,c.steel,kx,ky,0);mCyl(p,.4,.52,.14,c.dark,fx,fy+.07,0,8);
  const LS=[SB(.5,.4,.5,plate,(sd*.2+kx)/2,(.1+ky)/2+.2,0,{rz:Math.atan2(-(kx-sd*.2),ky-.1),k:2}),DD(SN(.12,.55,bone,kx,ky+.45,0,4)),DD(SN(.07,.4,bone,fx,fy+.1,.3,4,{rx:3.3})),DD(SN(.07,.4,bone,fx,fy+.1,-.3,4,{rx:3.0})),DD(SB(.06,.08,.9,gl,(sd*.2+kx)/2,(.1+ky)/2+.3,0,{rz:Math.atan2(-(kx-sd*.2),ky-.1)}))];
  LG.push([p,LS]);}
 // turret
 const tg=new T.Group();tg.position.set(0,Rr*1.55+.55,.3);g.add(tg);u.turret=tg;
 mSph(tg,Rr*.5,c.paint,0,0,0);mBox(tg,Rr*.5,.2,Rr*.5,c.glowM,0,Rr*.4,0);
 for(let i=0;i<o.n;i++){const x=(i-(o.n-1)/2)*.6;mCyl(tg,.12,.2,3.6,c.dark,x,0,2.1,8,HP);mCyl(tg,.22,.22,.5,c.glowM,x,0,3.95,8,HP);muzzleAt(g,c,tg,x,0,4.35,1.3);}
 U.push(SB(1.3,.14,1.0,plate,0,.72,-.05,{k:2}),SS(.32,chit,-.95,.1,-.1,{sy:.8,k:2}),SS(.32,chit,.95,.1,-.1,{sy:.8,k:2}),SC(.55,.55,.12,gl,0,0,.95,14,{rx:HP}),SC(.3,.34,1.3,plate,0,0,1.5,10,{rx:HP}),SS(.42,dk,0,.2,-.95),
  SB(.06,.6,.5,col,0,.5,-.6,{rx:-.3}),DD(SB(.5,.05,.12,gr,0,.78,.2)),DD(SB(.5,.05,.12,gr,0,.78,.45)),DD(SB(.5,.05,.12,gr,0,.78,.7)),DD(SC(.05,.05,1.4,dk,.8,.95,-.4,4)),DD(SS(.1,gl,.8,1.65,-.4)),
  SC(.3,.3,.14,gl,0,0,2.7,10,{rx:HP}),DD(SC(.26,.26,.1,gl,0,0,3.15,10,{rx:HP})));
 exhaustAt(g0,c,g,0,Rr*1.5+.6,-Rr*1.3);
 const vm=u.vcm=u.vcm||vcMetal.clone(),mk=(sp,parent,mode)=>{const m=new T.Mesh(mergeHi(sp,0,0,0,mode),vm);parent.add(m);return m;};
 u.detail=u.detail||[];
 mk(H,g,'lite');mk(U,tg,'lite');u.detail.push(mk(H,g,'only'),mk(U,tg,'only'));
 for(const [p,LS] of LG){mk(LS,p,'lite');u.detail.push(mk(LS,p,'only'));}}
defVeh('tank',(g,c)=>{
 if(!c.H){crawlerTank(g,c,{R:1.7,legs:6,n:1});return;}
 const L=5.0;trackSide(g,c,-1,L,7);trackSide(g,c,1,L,7);
 mTpr(g,2.9,3.2,.55,4.6,5.0,c.paint,0,1.3,0);mTpr(g,2.4,3.0,.5,1.5,2.4,c.paint,0,1.55,1.9,-.38);
 mBox(g,2.4,.28,2.2,c.trim,0,1.72,-1.3);for(let i=0;i<5;i++)mBox(g,2.0,.05,.14,c.dark,0,1.88,-1.9+i*.32);
 mBox(g,.7,.35,.5,c.trim,-.8,1.75,2.15);mBox(g,.14,.2,.16,c.lamp,.8,1.75,2.4);
 mBox(g,.35,.5,.9,c.accent,-1.55,1.65,-1.6);mBox(g,.35,.5,.9,c.accent,1.55,1.65,-1.7);mBox(g,.9,.45,.7,c.trim,1.1,1.8,-2.0);
 const tg=new T.Group();tg.position.set(0,1.85,-.25);g.add(tg);g.userData.turret=tg;
 mTpr(tg,1.6,2.5,.8,2.2,3.0,c.paint,0,.4,0);mTpr(tg,1.2,1.8,.35,1.3,1.8,c.paint,0,.9,-.2);
 mBox(tg,1.6,.7,.55,c.paint,0,.5,1.55);mCyl(tg,.52,.58,.14,c.steel,0,.4,2.0,8,HP);
 mCyl(tg,.2,.23,3.8,c.steel,0,.52,3.35,10,HP);mCyl(tg,.34,.34,.55,c.dark,0,.52,4.8,10,HP);mCyl(tg,.34,.34,.08,c.steel,0,.52,4.55,10,HP);
 muzzleAt(g,c,tg,0,.52,5.1,1.3);mCyl(tg,.07,.07,1.2,c.dark,.55,.52,1.9,6,HP);
 mCyl(tg,.34,.38,.28,c.steel,-.5,1.15,-.45,10);mBox(tg,.4,.2,.4,c.glass,-.5,1.34,-.45);mCyl(tg,.04,.04,2.2,c.dark,.8,1.7,-.9,4);
 for(let i=0;i<3;i++)mCyl(tg,.1,.1,.34,c.dark,-1.1,.5,.2+i*.3,6,0,0,HP);
 tankDetail(g,c,tg);exhaustAt(g,c,g,-.9,1.7,-2.55);exhaustAt(g,c,g,.9,1.7,-2.55);});
/* ---- 3 rocket truck (type rtruck) ---- */
defVeh('rtruck',(g,c)=>{
 if(!c.H){alienSkiff(g,c,{L:4.6,W:2.4,n:3,len:1.6});return;}
 mBox(g,2.0,.5,5.4,c.trim,0,.85,0);
 mTpr(g,1.9,2.2,.7,1.5,1.9,c.paint,0,1.45,2.05);mTpr(g,1.7,1.95,.75,1.1,1.5,c.paint,0,2.1,2.0);mBox(g,1.5,.06,.6,c.glass,0,2.25,2.6,-.85);
 for(const sx of[-1,1]){mBox(g,.06,.4,.9,c.glass,sx*.82,2.2,1.9);mBox(g,.3,.2,.14,c.lamp,sx*.7,1.4,2.8);}
 mBox(g,2.2,.3,.3,c.accent,0,.95,2.82);
 mBox(g,2.1,.22,3.3,c.paint,0,1.2,-1.05);mBox(g,.16,.5,3.3,c.trim,-1.0,1.42,-1.05);mBox(g,.16,.5,3.3,c.trim,1.0,1.42,-1.05);
 for(const sx of[-1,1])for(const z of[-2,0,2]){mBox(g,.55,.12,1.15,c.paint,sx*1.28,1.25,z);wheelAt(g,c,.62,.55,sx*1.28,.62,z);}
 for(const sx of[-1,1])mBox(g,.3,.5,.3,c.steel,sx*.9,.6,-2.9,0,0,0);
 const tg=new T.Group();tg.position.set(0,1.5,-1.0);g.add(tg);g.userData.turret=tg;mCyl(tg,.95,1.05,.3,c.steel,0,0,0,12);
 const rack=pivot(tg,'rack',0,.7,0);rack.rotation.x=-.55;
 mBox(rack,2.0,1.25,2.5,c.paint,0,0,0);mBox(rack,2.1,.12,2.6,c.trim,0,.68,0);
 for(let r=0;r<2;r++)for(let k=0;k<3;k++){const x=(k-1)*.62,y=(r-.5)*.58;mCyl(rack,.24,.24,.3,c.dark,x,y,1.3,10,HP);mCyl(rack,.17,.17,.1,c.warn,x,y,1.3,8,HP);muzzleAt(g,c,rack,x,y,1.42,.9);}
 mBox(rack,.5,.5,.1,c.accent,.7,.1,-1.28);
 mBox(g,.8,.9,.9,c.trim,0,1.9,-2.3,0,0,0);
 exhaustAt(g,c,g,-.85,1.55,1.5);exhaustAt(g,c,g,.85,1.55,1.5);if(c.f!=='e')ironVeh('rtruck',g,c,tg,rack);});
/* ---- 4 tank hunter (type hunter): 8-wheel tank destroyer ---- */
defVeh('hunter',(g,c)=>{
 if(!c.H){alienSkiff(g,c,{L:4.4,W:2.3,n:1,len:3.4});return;}
 mBox(g,2.4,.5,4.8,c.trim,0,.8,0);mTpr(g,2.1,2.8,.7,3.4,4.6,c.paint,0,1.3,0);mTpr(g,1.6,2.4,.45,1.0,1.9,c.paint,0,1.6,1.9,-.3);
 mBox(g,2.4,.2,.3,c.accent,0,.85,2.4);for(const sx of[-1,1])mBox(g,.3,.15,.14,c.lamp,sx*.9,1.4,2.2);
 for(const sx of[-1,1]){mBox(g,.3,.7,4.4,c.paint,sx*1.45,1.15,0);for(const z of[-1.8,-.6,.6,1.8]){wheelAt(g,c,.52,.5,sx*1.5,.52,z);}}
 mBox(g,1.8,.25,1.5,c.trim,0,1.75,-1.5);for(let i=0;i<4;i++)mBox(g,1.4,.05,.12,c.dark,0,1.9,-1.9+i*.28);
 const tg=new T.Group();tg.position.set(0,1.75,-.2);g.add(tg);g.userData.turret=tg;
 mTpr(tg,1.3,1.9,.65,1.9,2.4,c.paint,0,.35,0);mBox(tg,1.2,.4,.5,c.paint,0,.4,1.3);mBox(tg,.5,.25,.5,c.glass,.4,.75,.5);mBox(tg,.18,.18,.12,c.glowM,.4,.75,.78);
 mCyl(tg,.17,.2,4.2,c.steel,0,.42,3.0,10,HP);mBox(tg,.5,.5,.9,c.dark,0,.42,5.0);mBox(tg,.7,.1,.9,c.steel,0,.42,5.0);mBox(tg,.1,.5,.9,c.steel,0,.42,5.0);
 muzzleAt(g,c,tg,0,.42,5.5,1.4);mCyl(tg,.04,.04,1.6,c.dark,-.55,1.0,-.6,4);
 exhaustAt(g,c,g,-.95,1.55,-2.3);exhaustAt(g,c,g,.95,1.55,-2.3);if(c.f!=='e')ironVeh('hunter',g,c,tg);});
/* ---- 5 heavy tank (type heavy): twin gun + independent mg turrets ---- */
defVeh('heavy',(g,c)=>{
 if(!c.H){crawlerTank(g,c,{R:2.3,legs:8,n:2});return;}
 const L=5.8;trackSide(g,c,-1,L,8);trackSide(g,c,1,L,8);
 mTpr(g,3.5,3.8,.65,5.4,5.8,c.paint,0,1.35,0);mTpr(g,3.0,3.6,.6,1.7,2.7,c.paint,0,1.7,2.2,-.4);
 mBox(g,3.0,.3,2.6,c.trim,0,1.9,-1.6);for(let i=0;i<6;i++)mBox(g,2.6,.05,.15,c.dark,0,2.06,-2.5+i*.35);
 for(const sx of[-1,1]){mBox(g,.4,.6,1.2,c.accent,sx*1.9,1.85,-1.9);mBox(g,.7,.5,1.4,c.trim,sx*1.25,1.95,1.1);}
 const tg=new T.Group();tg.position.set(0,2.0,-.3);g.add(tg);g.userData.turret=tg;
 mTpr(tg,2.0,3.1,.95,2.7,3.5,c.paint,0,.5,0);mTpr(tg,1.5,2.2,.4,1.6,2.4,c.paint,0,1.1,-.2);mBox(tg,2.4,.8,.6,c.paint,0,.55,1.9);
 for(const sx of[-1,1]){mCyl(tg,.18,.22,4.0,c.steel,sx*.5,.6,3.6,10,HP);mCyl(tg,.3,.3,.5,c.dark,sx*.5,.6,5.4,10,HP);mCyl(tg,.46,.46,.35,c.steel,sx*.5,.6,2.0,8,HP);muzzleAt(g,c,tg,sx*.5,.6,5.7,1.3);}
 mCyl(tg,.36,.4,.3,c.steel,-.75,1.35,-.8,10);mBox(tg,.5,.2,.5,c.glass,-.75,1.55,-.8);mBox(tg,.5,.5,.9,c.accent,1.0,.9,-1.5);
 subTurret(g,c,g,-1.0,2.35,1.3,1.1);subTurret(g,c,g,1.0,2.35,1.3,1.1);
 for(const sx of[-1,1])exhaustAt(g,c,g,sx*1.2,1.95,-2.95);if(c.f!=='e')ironVeh('heavy',g,c,tg);});

