const T=THREE,$=id=>document.getElementById(id);
const MAP=140,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const nrm=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a;};
const turn=(c,t,m)=>{const d=nrm(t-c);return Math.abs(d)<=m?t:c+Math.sign(d)*m;};

/* ---------- data ---------- */
const FAC={
 p:{name:'Ironguard',col:0x3d7be0,dark:0x24467f,n:{hero:'Warden',heli:'Hawk',bomber:'Condor',rtruck:'Rocket Truck',hunter:'Tank Hunter',heavy:'Heavy Tank',marine:'Marine Squad',rocket:'Rocket Squad',sniper:'Sniper Squad',hog:'Warhog',tank:'Scorpion',mortar:'Mortar',gunship:'Gunship'}},
 r:{name:'Rebels',col:0xf08a2c,dark:0x8a4a14,n:{hero:'Warlord',heli:'Gyro',bomber:'Hauler',rtruck:'Rocket Wagon',hunter:'Hunter Wagon',heavy:'War Rig',marine:'Militia',rocket:'Rocket Raiders',sniper:'Marksmen',hog:'Technical',tank:'Battle Wagon',mortar:'Scrap Mortar',gunship:'Raider Copter'}},
 e:{name:'Vaelith',col:0xa24be0,dark:0x4b2370,n:{hero:'Champion',heli:'Wisp',bomber:'Manta',rtruck:'Rocket Strider',hunter:'Seeker Skiff',heavy:'Dread Crawler',marine:'Drone Squad',rocket:'Lancer Squad',sniper:'Seeker Squad',hog:'Strider',tank:'Crawler',mortar:'Lobber',gunship:'Skimmer'}}};
const UD={
 marine:{cls:'inf',hp:60,spd:6,rng:12,dmg:6,cd:.6,m:{inf:1,veh:.4,bld:.3,air:.5},cost:160,pw:0,pop:4,t:10,r:2.4,h:2.6},
 rocket:{cls:'inf',hp:70,spd:5.5,rng:14,dmg:22,cd:1.6,m:{inf:.5,veh:1.8,bld:1,air:1.6},cost:240,pw:30,pop:6,t:14,r:2.4,h:2.8},
 hog:{cls:'veh',hp:140,spd:12,rng:11,dmg:7,cd:.35,m:{inf:1.4,veh:.5,bld:.3,air:.5},cost:90,pw:20,pop:3,t:8,r:1.8,h:3},
 tank:{cls:'veh',hp:380,spd:5,rng:16,dmg:40,cd:2.2,m:{inf:.6,veh:1.5,bld:1.6,air:0},cost:160,pw:50,pop:5,t:12,r:2.2,h:3.8}};
const NEWU={
 sniper:{cls:'inf',n:3,hp:45,spd:5.5,rng:24,dmg:30,cd:2.4,ex:false,m:{inf:1.6,veh:.25,bld:.15,air:0},cost:200,pw:20,pop:5,t:14,r:2.2,h:2.6},
 mortar:{cls:'veh',hp:120,spd:4,rng:34,min:12,arty:true,sp:4.5,dmg:45,cd:3.5,m:{inf:1,veh:.6,bld:.8,air:0},cost:220,pw:60,pop:4,t:14,r:1.9,h:3},
 gunship:{cls:'air',hp:220,spd:11,rng:15,dmg:14,cd:.45,ex:false,m:{inf:1.2,veh:.8,bld:.5,air:1},cost:220,pw:60,pop:5,t:15,r:2.3,h:8}};
Object.assign(UD,NEWU);
const BD={
 base:{hp:1500,r:7,cost:0,t:0,h:10,name:'Command Base'},
 reactor:{hp:500,r:3.5,cost:100,t:8,h:6,name:'Reactor',d:'+10 pop, +power'},
 supply:{hp:400,r:3.5,cost:100,t:7,h:4,name:'Supply Pad',d:'+4 supplies/s'},
 barracks:{hp:600,r:4.5,cost:150,t:10,h:5,name:'Barracks',d:'Infantry'},
 depot:{hp:700,r:5,cost:200,t:12,h:6,name:'Vehicle Depot',d:'Vehicles'},
 airpad:{hp:650,r:5,cost:250,t:12,h:5,name:'Air Pad',d:'Air units'}};
const BP={p:{x:-84,z:84},e:{x:84,z:-84},r:{x:-84,z:-84}},NP=[[0,0],[-60,-60],[60,60],[-50,50],[50,-50],[0,100],[0,-100],[-105,0],[105,0],[100,45],[-100,-45]],NK=['beacon','relay','relay','depot','depot','salvage','salvage','radar','radar','camp','camp'],NKN={depot:'Supply Depot',relay:'Power Relay',salvage:'Salvage Cache',radar:'Radar Tower',beacon:'Orbital Beacon',camp:'Rebel Camp'};
const UP={dmg:{n:'Weapons',d:'+20% damage'},arm:{n:'Armor',d:'-15% damage taken'},spd:{n:'Speed',d:'+10% speed'},c:[[150,20],[300,50]],t:[15,25]};
const ups={p:{},e:{},r:{}},pend={p:{},e:{},r:{}};
const lvl=(team,cls,k)=>ups[team][cls+'_'+k]||0;
const upName=key=>(key.startsWith('inf')?'Infantry ':key.startsWith('veh')?'Vehicle ':'Air ')+UP[key.slice(4)].n;

/* ---------- scene ---------- */
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
$('game').appendChild(renderer.domElement);
const cv=renderer.domElement;
const scene=new T.Scene();scene.background=new T.Color(0x1a1f23);scene.fog=new T.Fog(0x232a2f,100,320);
const camera=new T.PerspectiveCamera(45,1,1,800);
scene.add(new T.HemisphereLight(0x9aa7b2,0x2a2c25,.9));
const sun=new T.DirectionalLight(0xd2d6d8,.8);sun.position.set(-50,38,25);scene.add(sun);
const cam={x:BP.p.x+4,z:BP.p.z-4,zoom:1,yaw:0};
function setCam(){const y=cam.yaw||0;camera.position.set(cam.x+Math.sin(y)*45*cam.zoom,55*cam.zoom,cam.z+Math.cos(y)*45*cam.zoom);camera.lookAt(cam.x,0,cam.z);camera.updateMatrixWorld();}
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();try{vCam.aspect=innerWidth/innerHeight;vCam.updateProjectionMatrix();}catch(_){}}
addEventListener('resize',resize);resize();

// ground
const rocks=[];
{const gc=document.createElement('canvas');gc.width=gc.height=256;const c=gc.getContext('2d');c.fillStyle='#d0d0d0';c.fillRect(0,0,256,256);
 for(let i=0;i<2200;i++){c.fillStyle='hsl(0,0%,'+(68+Math.random()*26)+'%)';c.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*4,2+Math.random()*4);}
 const gt=new T.CanvasTexture(gc);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(32,32);
 let s0=11;const rn0=()=>(s0=(s0*16807)%2147483647)/2147483647;
 const nz=(x,z)=>{const f=(a,b,k)=>Math.sin(a*k+Math.sin(b*k*1.3)*1.7)*Math.cos(b*k*.9+Math.sin(a*k*.7)*1.3);return f(x,z,.045)*.55+f(x+40,z-17,.11)*.3+f(x-9,z+31,.27)*.15;};
 const sm=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
 const flatD=(x,z)=>{let d=1e9;for(const k of['p','e','r'])d=Math.min(d,Math.hypot(x-BP[k].x,z-BP[k].z)-30);for(const n of NP)d=Math.min(d,Math.hypot(x-n[0],z-n[1])-13);return d;};
 const hgt=(x,z)=>{const m=Math.max(Math.abs(x),Math.abs(z)),e=Math.min(1.5,Math.max(0,(m-128)/16)),edge=Math.pow(e,2.2)*7*(1+.4*nz(x*2.1,z*2.1));return edge+nz(x,z)*.16*sm(0,10,flatD(x,z));};
 const pg=new T.PlaneGeometry(320,320,128,128);pg.rotateX(-Math.PI/2);{const P=pg.attributes.position,cols=new Float32Array(P.count*3),cg=new T.Color(0x3a4a2e),cg2=new T.Color(0x56603a),cd=new T.Color(0x5c5040),cr=new T.Color(0x555a5e),cm=new T.Color(0x2e3a2a),c=new T.Color();
  for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),h=hgt(x,z);P.setY(i,h);const n=nz(x*1.7+5,z*1.7-3),dp=Math.min(Math.abs(x+z),Math.abs(x-z))/1.414,path=1-sm(2.5,6.5,dp),inB=Math.max(Math.abs(x),Math.abs(z))<136?1:0;
   c.copy(cg).lerp(cg2,sm(-.2,.7,n));c.lerp(cm,sm(.35,.8,-n)*.7);c.lerp(cd,Math.max(path*.8*inB,sm(.55,.75,nz(x*.8-20,z*.8+9))*.6));c.lerp(cr,sm(1.5,5,h));cols[i*3]=c.r;cols[i*3+1]=c.g;cols[i*3+2]=c.b;}
  pg.setAttribute('color',new T.BufferAttribute(cols,3));pg.computeVertexNormals();}
 const g=new T.Mesh(pg,new T.MeshLambertMaterial({map:gt,vertexColors:true}));scene.add(g);
 for(const k of['p','e','r']){const d=new T.Mesh(new T.CircleGeometry(25,32),new T.MeshLambertMaterial({color:0x5c5040}));d.rotation.x=-Math.PI/2;d.position.set(BP[k].x,.03,BP[k].z);scene.add(d);}
 let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const rm=new T.MeshPhongMaterial({color:0x555a5e,flatShading:true,shininess:4});
 for(let i=0;i<110;i++){const x=(rnd()-.5)*270,z=(rnd()-.5)*270;if(Math.abs(x+z)<46||NP.some(n=>Math.hypot(n[0]-x,n[1]-z)<12))continue;const r=new T.Mesh(new T.DodecahedronGeometry(1.2+rnd()*2.2),rm);r.position.set(x,.8,z);r.rotation.set(rnd()*3,rnd()*3,0);scene.add(r);rocks.push(r);}
 const mm=new T.MeshPhongMaterial({color:0x353b40,flatShading:true,shininess:4});
 for(let i=0;i<76;i++){const t=i/76*4,sd=Math.floor(t),f=((t%1)*2-1)*(MAP+14),c=MAP+14+rnd()*6;const m=new T.Mesh(new T.ConeGeometry(9+rnd()*7,18+rnd()*18,6),mm);m.position.set(sd===0?f:sd===1?c:sd===2?-f:-c,8,sd===0?-c:sd===1?f:sd===2?c:-f);scene.add(m);}
 /* ---- props: trees, craters, wrecks, bushes ---- */
 const ok=(x,z,pad)=>!NP.some(n=>Math.hypot(n[0]-x,n[1]-z)<14)&&!['p','e','r'].some(k=>Math.hypot(BP[k].x-x,BP[k].z-z)<32)&&Math.abs(x+z)>(pad||30)&&Math.abs(x-z)>(pad||30);
 const trees=[];for(let i=0;i<520&&trees.length<170;i++){const edge=i%3!==0,x=(rn0()-.5)*(edge?300:250),z=(rn0()-.5)*(edge?300:250),m=Math.max(Math.abs(x),Math.abs(z));
  if(edge?(m<103):(nz(x*.9,z*.9)<.15||m>118))continue;if(!ok(x,z,edge?0:30))continue;trees.push([x,z,.8+rn0()*.9,rn0()]);}
 const tm=new T.MeshLambertMaterial({flatShading:true}),N=trees.length,tr=new T.InstancedMesh(new T.CylinderGeometry(.25,.4,2.4,5),tm,N),c1=new T.InstancedMesh(new T.ConeGeometry(1.7,3.6,6),tm,N),c2=new T.InstancedMesh(new T.ConeGeometry(1.2,3,6),tm,N),M4=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),S=new T.Vector3(),cc=new T.Color();
 trees.forEach((t,i)=>{const y=hgt(t[0],t[1]),sc=t[2];const put=(im,dy,col)=>{V.set(t[0],y+dy*sc,t[1]);S.set(sc,sc,sc);Q.setFromAxisAngle(new T.Vector3(0,1,0),t[3]*6);M4.compose(V,Q,S);im.setMatrixAt(i,M4);im.setColorAt(i,cc.set(col));};
  put(tr,1.2,0x3d2f22);const g1=.9+t[3]*.25;put(c1,3.6,new T.Color().setHSL(.27+t[3]*.04,.28,.12*g1+.04));put(c2,5.7,new T.Color().setHSL(.28+t[3]*.04,.3,.14*g1+.04));});
 for(const im of[tr,c1,c2]){im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;scene.add(im);}
 const cm2=new T.MeshBasicMaterial({color:0x14110e,transparent:true,opacity:.55}),rim=new T.MeshLambertMaterial({color:0x4a4036});
 for(let i=0;i<46;i++){const x=(rn0()-.5)*200,z=(rn0()-.5)*200;if(!ok(x,z,0)||Math.abs(x+z)>62)continue;const r=1.4+rn0()*2.6,cr=new T.Mesh(new T.CircleGeometry(r,14),cm2);cr.rotation.x=-Math.PI/2;cr.position.set(x,.05,z);scene.add(cr);
  const rm2=new T.Mesh(new T.RingGeometry(r*.95,r*1.35,14),rim);rm2.rotation.x=-Math.PI/2;rm2.position.set(x,.045,z);scene.add(rm2);}
 const wm=new T.MeshPhongMaterial({color:0x2c2a27,flatShading:true,shininess:3}),wm2=new T.MeshPhongMaterial({color:0x4a2e22,flatShading:true,shininess:3});
 for(let i=0;i<16;i++){const x=(rn0()-.5)*180,z=(rn0()-.5)*180;if(!ok(x,z,0)||Math.abs(x+z)>70)continue;const gp=new T.Group(),ry=rn0()*6;
  const h=new T.Mesh(new T.BoxGeometry(2.6,.8,4.4),wm);h.position.y=.55;h.rotation.z=(rn0()-.5)*.3;gp.add(h);const tu=new T.Mesh(new T.BoxGeometry(1.5,.5,1.7),wm2);tu.position.set(.2,1.1,-.2);tu.rotation.y=rn0()*2;gp.add(tu);
  if(i%2){const bar=new T.Mesh(new T.CylinderGeometry(.12,.12,2.6,5),wm);bar.rotation.set(Math.PI/2*.9,tu.rotation.y,0);bar.position.set(.2,1.2,1.2);gp.add(bar);}
  gp.position.set(x,0,z);gp.rotation.y=ry;scene.add(gp);}
 const bm=new T.MeshLambertMaterial({color:0x2f3d26,flatShading:true});
 for(let i=0;i<70;i++){const x=(rn0()-.5)*250,z=(rn0()-.5)*250;if(!ok(x,z,20)||Math.max(Math.abs(x),Math.abs(z))>128)continue;const b=new T.Mesh(new T.IcosahedronGeometry(.5+rn0()*.5,0),bm);b.scale.y=.6;b.position.set(x,.3,z);scene.add(b);}
 /* ---- drifting dust ---- */
 const DN=260,dp=new Float32Array(DN*3);for(let i=0;i<DN;i++){dp[i*3]=(rn0()-.5)*300;dp[i*3+1]=1+rn0()*14;dp[i*3+2]=(rn0()-.5)*300;}
 const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dp,3));const dust=new T.Points(dg,new T.PointsMaterial({color:0xb9ae98,size:1.1,transparent:true,opacity:.3,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);
 window.updAtmos=dt=>{const P=dg.attributes.position.array;for(let i=0;i<DN;i++){P[i*3]+=dt*(2.2+(i%5)*.3);P[i*3+1]+=Math.sin(i+performance.now()*.0005)*dt*.4;if(P[i*3]>150)P[i*3]=-150;}dg.attributes.position.needsUpdate=true;};
}

