/* ---------- state ---------- */
let uid=0,time=0,state='play',units=[],buildings=[],fx=[];
const res={p:{s:400,w:30},e:{s:400,w:30},r:{s:400,w:30}};
let sel=[],selB=null,selSlot=null,placing=null,boxMode=false,panelSig='',lastTap={t:0,type:''},lastAlert=-99,lastAlertPos=null;
const orb={cd:20,hcd:30,mode:false};
const slots={p:[],e:[],r:[]},tech={p:1,e:1,r:1},SL=[3,5,6,7],TC=[null,[300,50,30],[550,110,45],[850,170,60]];
const TECH={marine:1,hog:1,rocket:2,tank:2,sniper:3,mortar:3,gunship:3,reactor:1,supply:1,barracks:1,depot:1,airpad:2};
UD.heli={cls:'air',hp:150,spd:14,rng:16,dmg:11,cd:.35,ex:false,m:{inf:1.3,veh:.7,bld:.4,air:1.3},cost:200,pw:50,pop:4,t:13,r:2.1,h:8};
UD.bomber={cls:'air',hp:430,spd:7,rng:11,dmg:46,cd:1.7,ex:true,m:{inf:.7,veh:1.5,bld:2.3,air:0},cost:380,pw:100,pop:7,t:22,r:3.2,h:8};
TECH.heli=2;TECH.bomber=3;
UD.rtruck={cls:'veh',hp:150,spd:7,rng:22,dmg:14,cd:.7,ex:true,m:{inf:1.2,veh:.8,bld:.6,air:1.0},cost:200,pw:40,pop:4,t:12,r:2.1,h:3.4};
UD.hunter={cls:'veh',hp:210,spd:8,rng:24,dmg:55,cd:2.6,ex:true,m:{inf:.3,veh:2.2,bld:.7,air:0},cost:240,pw:50,pop:5,t:13,r:2.1,h:3.2};
UD.heavy={cls:'veh',hp:720,spd:3.8,rng:17,dmg:34,cd:1.6,ex:true,m:{inf:.8,veh:1.5,bld:1.7,air:0},cost:380,pw:90,pop:8,t:20,r:2.9,h:4.4};
TECH.rtruck=2;TECH.hunter=2;TECH.heavy=3;
UD.hero={cls:'inf',n:1,hero:true,hp:420,spd:7,rng:15,dmg:18,cd:.4,ex:false,m:{inf:1.3,veh:1,bld:.5,air:.9},cost:300,pw:80,pop:8,t:25,r:2.4,h:3.8};
TECH.hero=2;
for(const k in TECH){(UD[k]||BD[k]).tech=TECH[k];}
const mkAI=(order,wave,t0)=>({t:0,bo:0,order,wave,w0:wave,t0,attacking:false,alertT:-99,alertPos:null});
const AIS={e:mkAI(['supply','barracks','reactor','tech2','supply','depot','tech3','reactor','airpad','tech4','supply'],10,240),r:mkAI(['barracks','supply','reactor','tech2','depot','supply','tech3','reactor','airpad','tech4','supply'],9,290)};
const ai=AIS.e,RAL={e:{x:56,z:-56},r:{x:-56,z:-56}};
const rally={x:56,z:-56};
const SOFF=[0,1,-1,2,-2,3,-3];
for(const k of['p','e','r'])for(let i=0;i<7;i++){const a=Math.atan2(-BP[k].z,-BP[k].x)+SOFF[i]*2*Math.PI/7;
 const s={i,x:BP[k].x+Math.cos(a)*16,z:BP[k].z+Math.sin(a)*16,taken:null};
 const r=new T.Mesh(new T.RingGeometry(3.4,4.3,24),new T.MeshBasicMaterial({color:0x7dffe8,transparent:true,opacity:.2,side:T.DoubleSide}));
 r.rotation.x=-HP;r.position.set(s.x,.1,s.z);r.visible=k==='p';scene.add(r);s.ring=r;slots[k].push(s);}

/* ---------- base platforms + build pads (grow with base upgrades) ---------- */
const PADC={p:{a:0xaab2b8,b:0xd2d7db,t:0x2a2f35},e:{a:0xc9bfe4,b:0xe6e0f5,t:0x1a0f2a},r:{a:0x4a3826,b:0x7a5a38,t:0x241a10}};
const padLockM=new T.MeshStandardMaterial({color:0x20262c,roughness:.95,transparent:true,opacity:.5,flatShading:true});
const padMat={};for(const k in PADC){padMat[k]={a:new T.MeshStandardMaterial({color:PADC[k].a,roughness:.8,metalness:.3,flatShading:true}),b:new T.MeshStandardMaterial({color:PADC[k].b,roughness:.7,metalness:.35,flatShading:true})};}
const padG={};
for(const k of['p','e','r']){const bp=BP[k],G=new T.Group();G.position.set(bp.x,0,bp.z);scene.add(G);
 const pf=k==='p'?new T.Mesh(new T.BoxGeometry(19,.34,19),padMat[k].a):new T.Mesh(new T.CylinderGeometry(k==='e'?10.5:10,k==='e'?11:10.6,.34,k==='e'?10:8),padMat[k].a);pf.position.y=.17;G.add(pf);
 const pf2=k==='p'?new T.Mesh(new T.BoxGeometry(16,.4,16),padMat[k].b):new T.Mesh(new T.CylinderGeometry(8.6,9,.4,k==='e'?10:8),padMat[k].b);pf2.position.y=.2;G.add(pf2);
 if(k==='p'){const M=(c,m)=>new T.MeshStandardMaterial({color:c,roughness:m||.7,metalness:.3,flatShading:true}),ol=M(0x56663a),dk=M(0x7d858b),mid=M(0x9aa2a8);
  const c1=new T.Mesh(new T.BoxGeometry(12.6,.46,12.6),dk);c1.position.y=.21;G.add(c1);const c2=new T.Mesh(new T.BoxGeometry(10.6,.5,10.6),mid);c2.position.y=.22;G.add(c2);
  for(const sx of[-1,1])for(const sz of[-1,1]){const cb=new T.Mesh(new T.BoxGeometry(1.8,.5,1.8),ol);cb.position.set(sx*8.5,.24,sz*8.5);G.add(cb);}
  for(let i=0;i<4;i++){const st=new T.Mesh(new T.BoxGeometry(i%2?.5:6,.44,i%2?6:.5),ol);st.position.set(i%2?(i-2)*7.2+(i===1?-0:0):0,.23,i%2?0:(i?7.2:-7.2));st.position.set(i===1?-7.4:i===3?7.4:0,.23,i===0?-7.4:i===2?7.4:0);G.add(st);}}
 if(k==='e'){pf.geometry=new T.CylinderGeometry(9.3,9.8,.34,28);pf2.geometry=new T.CylinderGeometry(7.4,7.8,.42,28);pf2.material=new T.MeshStandardMaterial({color:0x3a2468,roughness:.6,metalness:.4,flatShading:true});
  const gr=new T.Mesh(new T.RingGeometry(7.7,8.3,40),new T.MeshBasicMaterial({color:0x8fd8ff,transparent:true,opacity:.8,side:T.DoubleSide}));gr.rotation.x=-HP;gr.position.y=.44;G.add(gr);
  for(let i=0;i<8;i++){const a=i*Math.PI/4,t=new T.Mesh(new T.CylinderGeometry(.28,.28,.3,10),padMat.e.a);t.position.set(Math.cos(a)*9.5,.3,Math.sin(a)*9.5);G.add(t);}}
 if(k==='r'){const M=(c,m)=>new T.MeshStandardMaterial({color:c,roughness:.9,metalness:m||.4,flatShading:true}),pl=[M(0x6b4a2c),M(0x5a3d26),M(0x7a5a38),M(0x4a4038)],yl=M(0xc88a2a),tr=M(0x1c1814);
  for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,pm=new T.Mesh(new T.BoxGeometry(5.2,.5,3.4),pl[i%4]);pm.position.set(Math.cos(a)*5.6,.22,Math.sin(a)*5.6);pm.rotation.y=-a+(i%3-1)*.18;G.add(pm);
   const bl=new T.Mesh(new T.CylinderGeometry(.22,.22,.2,6),M(0x2a2420));bl.position.set(Math.cos(a)*6.6,.5,Math.sin(a)*6.6);G.add(bl);}
  for(let i=0;i<6;i++){const a=i*Math.PI/3+.5,t=new T.Mesh(new T.TorusGeometry(.8,.35,6,10),tr);t.rotation.x=HP;t.position.set(Math.cos(a)*9.8,.5,Math.sin(a)*9.8);G.add(t);}
  for(let i=0;i<4;i++){const a=i*HP+.78,b=new T.Mesh(new T.CylinderGeometry(.6,.6,1.3,8),i%2?yl:M(0x7a2e1e));b.position.set(Math.cos(a)*9.2,.8,Math.sin(a)*9.2);G.add(b);}}
 padG[k]={G,pf:[pf,pf2],slots:[]};
 for(const sl of slots[k]){const g=new T.Group(),dx=sl.x-bp.x,dz=sl.z-bp.z,L=Math.hypot(dx,dz),ang=Math.atan2(dx,dz);g.position.set(dx,0,dz);G.add(g);
  const o=k==='p'?new T.Mesh(new T.BoxGeometry(9.4,.4,9.4),padMat[k].a):new T.Mesh(new T.CylinderGeometry(4.9,5.2,.4,k==='e'?6:7),padMat[k].a);o.position.y=.2;g.add(o);
  const n=k==='p'?new T.Mesh(new T.BoxGeometry(7.8,.46,7.8),padMat[k].b):new T.Mesh(new T.CylinderGeometry(3.9,4.2,.46,k==='e'?6:7),padMat[k].b);n.position.y=.23;g.add(n);
  const cn=new T.Mesh(new T.BoxGeometry(2.2,.3,3.8),padMat[k].a);cn.rotation.y=ang;cn.position.set(-dx/L*(L-10.3),.16,-dz/L*(L-10.3));g.add(cn);
  if(k==='p'){o.rotation.y=ang;n.rotation.y=ang;const M=(c)=>new T.MeshStandardMaterial({color:c,roughness:.7,metalness:.3,flatShading:true}),ol=M(0x56663a),re=M(0x8d959b),hi=M(0xe0e5e8),tn=M(0x8a7d5a);
   const a1=new T.Mesh(new T.BoxGeometry(6.4,.5,6.4),re);a1.position.y=.01;n.add(a1);const a2=new T.Mesh(new T.BoxGeometry(5.4,.54,5.4),hi);a2.position.y=.02;n.add(a2);
   for(const sx of[-1,1])for(const sz of[-1,1]){const cb=new T.Mesh(new T.BoxGeometry(1.0,.58,1.0),ol);cb.position.set(sx*3.5,.03,sz*3.5);n.add(cb);}
   const sp=new T.Mesh(new T.BoxGeometry(2.4,.58,.5),tn);sp.position.set(0,.04,0);n.add(sp);
   for(const sx of[-1,1]){const nt=new T.Mesh(new T.BoxGeometry(1.1,.5,.7),ol);nt.position.set(sx*4.9,.2,0);o.add(nt);}}
  if(k==='r'){const M=(c)=>new T.MeshStandardMaterial({color:c,roughness:.9,metalness:.4,flatShading:true}),bd=[M(0x6b4a2c),M(0x5a3d26),M(0x7a5a38)],yl=M(0xc88a2a),bk=M(0x2a2420);
   o.rotation.y=ang;n.rotation.y=ang;
   for(let i=0;i<4;i++){const b=new T.Mesh(new T.BoxGeometry(1.7,.5,6.6),bd[i%3]);b.position.set(-2.6+i*1.75,.03+(i%2)*.02,(i%2?.25:-.2));b.rotation.y=(i-1.5)*.04;n.add(b);}
   for(const sx of[-1,1]){const st=new T.Mesh(new T.BoxGeometry(.6,.54,6.8),yl);st.position.set(sx*3.95,.04,0);n.add(st);}
   for(const sx of[-1,1])for(const sz of[-1,1]){const bt=new T.Mesh(new T.CylinderGeometry(.3,.3,.2,6),bk);bt.position.set(sx*3.2,.3,sz*3.1);n.add(bt);}}
  if(k==='e'){o.geometry=new T.CylinderGeometry(5,5.3,.4,28);n.geometry=new T.CylinderGeometry(4.3,4.5,.46,28);cn.geometry=new T.BoxGeometry(.9,.3,3.8);
   const gm=new T.MeshBasicMaterial({color:0x8fd8ff,transparent:true,opacity:.85,side:T.DoubleSide}),rg=new T.Mesh(new T.RingGeometry(4.55,4.95,32),gm);rg.rotation.x=-HP;rg.position.y=.25;n.add(rg);
   for(let i=0;i<3;i++){const a=i*Math.PI*2/3+Math.PI/6,c=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.12,18),new T.MeshStandardMaterial({color:0x9a8cc8,roughness:.5,metalness:.3,flatShading:true}));c.position.set(Math.cos(a)*2.1,.26,Math.sin(a)*2.1);n.add(c);
    const ic=new T.Mesh(new T.CylinderGeometry(.9,.9,.14,14),new T.MeshStandardMaterial({color:0xe9e3f7,roughness:.4,metalness:.2,flatShading:true}));ic.position.copy(c.position);ic.position.y=.3;n.add(ic);}
   const hd=new T.Mesh(new T.TorusGeometry(.7,.14,6,14),padMat.e.a);hd.position.set(-dx/L*(L-11.7)-dx/L*0,.35,-dz/L*(L-11.7));hd.rotation.x=HP;g.add(hd);}
  padG[k].slots.push({sl,g,o,n,cn,locked:null});}}
function updPads(){for(const k of['p','e','r']){const P=padG[k],on=k==='p'||visAt(BP[k].x,BP[k].z);P.G.visible=on;if(!on)continue;
  for(const q of P.slots){const lk=!(q.sl.i<SL[tech[k]-1]);if(q.locked===lk)continue;q.locked=lk;q.o.material=lk?padLockM:padMat[k].a;q.n.visible=!lk;q.cn.visible=!lk;}}}

