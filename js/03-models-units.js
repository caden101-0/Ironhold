/* ---- aircraft: light helicopter + heavy bomber (human) / hover craft + manta (alien) ---- */
function bladeRotor(g,c,x,y,z,len,n,sp,tilt){const r=new T.Group();r.position.set(x,y,z);g.add(r);
 for(let i=0;i<n;i++){const a=i*Math.PI*2/n,b=new T.Group();b.rotation.y=a;r.add(b);mBox(b,len,.05,.32,c.dark,len/2+.15,0,0);mBox(b,.5,.07,.34,c.accent,len*.9,0,0);}
 mCyl(r,.22,.28,.2,c.steel,0,0,0,8);r.userData.sp=sp;g.userData.rotors.push(r);return r;}
defVeh('heli',(g,c)=>{
 if(c.H){
  mTpr(g,1.6,2.0,1.7,2.4,3.2,c.paint,0,0,.2);mTpr(g,.8,1.7,1.0,1.0,2.2,c.paint,0,-.15,2.3);
  mSph(g,.75,c.glass,0,.35,2.0,.9,.7,1.25);mBox(g,1.3,.1,1.2,c.trim,0,.9,.2);mBox(g,.8,.35,1.0,c.trim,0,.95,-.6);
  mTpr(g,.3,.7,3.6,.5,.9,c.paint,0,.25,-3.2,HP);mBox(g,.12,1.2,.9,c.paint,0,.85,-4.9);mBox(g,.12,.35,.9,c.accent,0,1.5,-4.9);mBox(g,1.8,.1,.7,c.trim,0,.5,-4.7);
  mCyl(g,.14,.18,.7,c.steel,0,1.2,-.5,8);
  bladeRotor(g,c,0,1.6,-.5,3.7,4,36);
  const tp=new T.Group();tp.position.set(.22,.85,-5.0);tp.rotation.z=HP;g.add(tp);{const r=new T.Group();tp.add(r);for(let i=0;i<2;i++){const b=new T.Group();b.rotation.y=i*HP;r.add(b);mBox(b,.9,.04,.18,c.dark,.45,0,0);}r.userData.sp=44;g.userData.rotors.push(r);}
  for(const sx of[-1,1]){mBox(g,.12,.12,3.0,c.steel,sx*1.0,-1.05,.2);mBox(g,.1,.9,.1,c.steel,sx*1.0,-.6,.9);mBox(g,.1,.9,.1,c.steel,sx*1.0,-.6,-.6);
   mBox(g,.9,.14,1.3,c.trim,sx*1.15,-.2,.3);mCyl(g,.3,.3,1.6,c.paint,sx*1.55,-.3,.6,10,HP,0,0);mCyl(g,.28,.1,.3,c.dark,sx*1.55,-.3,1.5,10,HP,0,0);mBox(g,.12,.3,.5,c.accent,sx*1.55,-.05,.1);
   muzzleAt(g,c,g,sx*1.55,-.3,1.75,.7);exhaustAt(g,c,g,sx*.5,.7,-1.0);}
  const tg=new T.Group();tg.position.set(0,-.7,2.3);g.add(tg);g.userData.turret=tg;mSph(tg,.32,c.steel,0,0,0);mCyl(tg,.06,.08,1.1,c.dark,0,-.05,.7,8,HP);muzzleAt(g,c,tg,0,-.05,1.3,.6);if(c.f!=='e')ironAir('heli',g,tg,c.f);
 }else{
  mSph(g,1.5,c.paint,0,0,0,1,.55,1.5);mSph(g,.8,c.glowM,0,.1,1.5,1,.6,1.2);mBox(g,.3,.12,2.4,c.trim,0,.78,-.2);
  for(const sx of[-1,1]){mTpr(g,.1,.9,1.8,.5,1.5,c.paint,sx*1.7,.1,-.3,0,0,-sx*.5);mBox(g,.12,.12,2.4,c.glowM,sx*1.4,.2,-.4);mTpr(g,.1,.7,1.4,.4,.9,c.paint,sx*.7,-.3,-1.8,HP,0,0);
   mCyl(g,.1,.16,1.4,c.dark,sx*.6,-.45,1.9,8,HP);muzzleAt(g,c,g,sx*.6,-.45,2.65,.7);}
  const rg=new T.Group();rg.position.set(0,1.0,-.2);g.add(rg);for(let i=0;i<3;i++){const b=new T.Group();b.rotation.y=i*Math.PI/3;rg.add(b);mBox(b,3.3,.07,.12,c.steel,0,0,0);mBox(b,.3,.1,.3,c.glowM,1.6,0,0);mBox(b,.3,.1,.3,c.glowM,-1.6,0,0);}
  mCyl(rg,.18,.25,.5,c.trim,0,-.3,0,8);rg.userData.sp=14;g.userData.rotors.push(rg);g.userData.hover=false;
  {const V=VP,H=[SB(.6,.1,1.8,V.plate,0,.84,-.2,{k:2}),DD(SS(.14,V.gl,.4,.2,2.2)),DD(SS(.14,V.gl,-.4,.2,2.2)),DD(SN(.12,.9,V.gl,0,.1,-2.7,4,{rx:-HP}))];for(const sx of[-1,1])H.push(SB(.08,.4,1.6,V.col,sx*1.0,.5,-.4,{rz:sx*.5}),DD(SB(.05,.05,2.0,V.gr,sx*.9,.35,-.3)),DD(SN(.1,.8,V.bone,sx*.4,-.2,2.9,4,{rx:HP})));for(let i=0;i<3;i++)H.push(DD(SN(.08,.4,V.bone,0,.95,-1+i*.6,4)));hiDetail(g,H,g);}
  const tg=new T.Group();tg.position.set(0,-.7,1.0);g.add(tg);g.userData.turret=tg;mSph(tg,.3,c.glowM,0,0,0);
  exhaustAt(g,c,g,0,.2,-2.2);}});
defVeh('bomber',(g,c)=>{
 if(c.H){
  mTpr(g,1.8,2.4,1.8,3.6,6.6,c.paint,0,0,-.3);mTpr(g,.9,1.8,1.3,1.6,3.2,c.paint,0,-.1,3.5);mTpr(g,.4,1.1,.5,2.3,5.0,c.paint,0,.75,-.2);
  mSph(g,.9,c.glass,0,.45,3.2,1,.65,1.5);mBox(g,3.6,.18,1.5,c.trim,0,.55,-1.0);
  for(const sx of[-1,1]){mTpr(g,.35,1.2,.22,1.2,2.4,c.paint,sx*3.0,.15,-.8,0,0,-sx*.06);mBox(g,3.4,.2,2.0,c.paint,sx*3.4,.1,-1.1,0,sx*.14,0);mBox(g,.6,.24,1.4,c.accent,sx*4.7,.1,-.5);
   mBox(g,.16,1.5,1.2,c.paint,sx*.9,1.0,-3.4,0,0,-sx*.2);
   for(const z of[1.3,-2.6]){const nx=sx*(z>0?2.2:3.4);mCyl(g,.55,.62,1.9,c.trim,nx,.5,z,12,HP);mCyl(g,.5,.5,.1,c.dark,nx,.78,z,12);bladeRotor(g,c,nx,1.0,z,1.5,3,30);exhaustAt(g,c,g,nx,.45,z-1.0);}}
  mBox(g,1.8,.5,2.6,c.dark,0,-.95,.2);mBox(g,1.7,.1,2.5,c.accent,0,-1.22,.2);
  for(const sx of[-1,1]){mCyl(g,.3,.3,2.0,c.steel,sx*.5,-.95,0,10,HP);mCone2(g,c);mCyl(g,.3,.05,.5,c.steel,sx*.5,-.95,1.2,10,HP);muzzleAt(g,c,g,sx*.5,-1.3,.4,.6);}
  const tg=new T.Group();tg.position.set(0,1.1,.8);g.add(tg);g.userData.turret=tg;mSph(tg,.55,c.paint,0,0,0,1,.7,1);mCyl(tg,.07,.09,1.4,c.dark,0,.05,.9,8,HP);muzzleAt(g,c,tg,0,.05,1.65,.7);if(c.f!=='e')ironAir('bomber',g,tg,c.f);
 }else{
  mSph(g,2.0,c.paint,0,0,0,2.1,.4,1.7);mSph(g,.9,c.glowM,0,.35,.8,1,.5,1.5);mBox(g,.4,.14,3.2,c.trim,0,.7,-.5);
  for(const sx of[-1,1]){mTpr(g,.1,1.0,2.2,.4,1.6,c.paint,sx*4.5,0,-.6,0,0,-sx*HP*.9);mTpr(g,.1,.7,1.6,.3,1.0,c.paint,sx*1.6,-.1,-2.6,HP,0,0);mBox(g,.14,.14,3.0,c.glowM,sx*2.6,.25,-.4);
   mCyl(g,.14,.22,1.8,c.dark,sx*.8,-.55,2.3,8,HP);mCyl(g,.14,.22,1.8,c.dark,sx*1.6,-.45,1.8,8,HP);muzzleAt(g,c,g,sx*.8,-.55,3.2,.8);muzzleAt(g,c,g,sx*1.6,-.45,2.7,.8);
   const rg=new T.Group();rg.position.set(sx*2.9,.8,-.6);g.add(rg);for(let i=0;i<3;i++){const b=new T.Group();b.rotation.y=i*Math.PI/3;rg.add(b);mBox(b,2.4,.07,.12,c.steel,0,0,0);mBox(b,.26,.1,.26,c.glowM,1.15,0,0);mBox(b,.26,.1,.26,c.glowM,-1.15,0,0);}rg.userData.sp=12*sx;g.userData.rotors.push(rg);}
  {const V=VP,H=[SB(.5,.12,2.8,V.plate,0,.86,-.3,{k:2}),SB(1.2,.25,2.4,V.dk,0,-.35,.3),DD(SS(.2,V.gl,.5,.5,1.7)),DD(SS(.2,V.gl,-.5,.5,1.7))];for(let i=0;i<4;i++)H.push(DD(SB(.3,.1,.5,V.plate,0,.94,-1.4+i*.7)));for(const sx of[-1,1])for(let i=0;i<3;i++)H.push(DD(SN(.12,.7,V.bone,sx*(1.8+i*.9),.1,1.9-i*.3,4,{rx:HP})),DD(SB(.05,.05,1.6,V.gl,sx*(2.2+i*.8),.14,-.6,{ry:sx*.3})));hiDetail(g,H,g);}
  const tg=new T.Group();tg.position.set(0,-.6,-1.0);g.add(tg);g.userData.turret=tg;mSph(tg,.4,c.glowM,0,0,0);
  exhaustAt(g,c,g,0,.1,-3.0);}});

function ironAir(kind,g,tg,f){const RB=f==='r',plate=RB?0x5b4632:0x3b4046,dk=RB?0x2a211a:0x1f2224,olive=RB?0x6a4a30:0x4a5a30,steel=RB?0x7a6a58:0x6a7076,tan=RB?0x7a6a48:0x8a7d5a,col=FAC[f||'p'].col,warn=0xd9a82a,H=[],U=[],gl2=0x2a3a40;
 if(kind==='heli'){
  for(const sx of[-1,1]){H.push(SB(.06,.9,1.8,plate,sx*.95,0,.4,HK),SB(.07,.12,1.6,col,sx*.97,-.38,.4),DD(SB(.04,.8,.04,dk,sx*.96,0,.4)),DD(SB(.5,.2,.05,dk,sx*.4,1.05,.4)),DD(SC(.2,.2,.2,dk,sx*.4,.95,.55,8,{rx:HP})),
    SC(.32,.32,.08,steel,sx*1.55,-.3,.2,10,{rx:HP}),SC(.32,.32,.08,steel,sx*1.55,-.3,1.0,10,{rx:HP}),DD(SB(.1,.35,.5,dk,sx*1.55,.0,.5)),
    DD(SC(.08,.08,1.4,steel,sx*1.15,-.6,.4,6,{rx:HP})),SN(.08,.25,col,sx*1.15,-.6,1.22,6,{rx:HP}),SB(.12,.12,.5,steel,sx*1.0,-.95,1.8,{rx:.5}),DD(SB(.05,.05,.7,dk,sx*.95,.55,-.4)));}
  H.push(SB(1.6,.06,.5,plate,0,.45,-4.5),SB(.14,.04,2.8,col,0,.58,-3.2),DD(SS(.06,0xff4030,0,2.15,-4.95)),DD(SC(.02,.02,.9,dk,.3,1.2,-1.6,4,{rx:-.4})),
   DD(SC(.12,.12,.2,dk,0,1.0,2.4,8)),DD(SS(.14,gl2,0,1.12,2.4)),DD(SC(.05,.05,2.0,steel,0,-1.0,.9,6,{rz:HP})),DD(SC(.05,.05,2.0,steel,0,-1.0,-.6,6,{rz:HP})),
   SC(.3,.3,.14,steel,0,1.5,-.5,8),DD(SB(1.0,.3,1.4,plate,0,1.02,-.3)));
  U.push(SC(.38,.38,.1,dk,0,.15,0,10),DD(SC(.1,.1,.5,plate,0,-.05,.4,8,{rx:HP})),SB(.5,.2,.5,plate,0,.2,.05,HK));}
 if(kind==='bomber'){
  for(const sx of[-1,1]){H.push(SB(.05,.9,4.0,plate,sx*1.1,.1,-.3,HK),SB(.06,.12,3.6,col,sx*1.12,-.4,-.3),DD(SB(3.0,.05,.4,dk,sx*3.4,.23,-1.9)),SB(1.0,.04,.6,col,sx*3.6,.23,-.9),
    DD(SS(.07,0xff3030,sx*4.9,.12,-.4)),DD(SB(.15,.4,.5,dk,sx*2.2,-.1,-.3)),DD(SC(.09,.09,1.4,steel,sx*2.2,-.4,-.1,6,{rx:HP})),DD(SN(.09,.3,col,sx*2.2,-.4,.75,6,{rx:HP})),DD(SB(.5,.04,1.0,dk,sx*.9,-.5,1.8)));
   for(const z of[1.3,-2.6]){const nx=sx*(z>0?2.2:3.4);H.push(SC(.64,.64,.12,steel,nx,.5,z+.95,12,{rx:HP}),DD(SC(.5,.5,.05,dk,nx,.5,z+1.0,10,{rx:HP})));}}
  H.push(SB(1.2,.1,1.5,plate,0,.6,2.2,{rx:-.2,k:1}),SB(1.8,.1,.9,plate,0,1.7,-3.4),DD(SB(1.6,.04,.05,dk,0,-1.24,.6)),DD(SB(1.6,.04,.05,dk,0,-1.24,-.2)),DD(SB(.05,.04,2.4,dk,0,-1.24,.2)),DD(SC(.02,.02,.9,dk,0,1.3,-2.0,4)));
  U.push(SC(.6,.6,.08,dk,0,-.2,0,12),SC(.14,.14,.5,plate,0,.05,.4,8,{rx:HP}),DD(SB(.4,.2,.3,olive,.3,.1,-.5)));}
 if(kind==='gunship'){
  for(const sx of[-1,1]){H.push(SB(.06,.9,3.0,plate,sx*.93,0,-.3,HK),SB(.07,.12,3.0,col,sx*.95,-.35,-.3),DD(SB(.5,.3,.8,dk,sx*.5,.8,-1.2)),DD(SB(2.2,.04,.1,dk,sx*1.9,.2,-1.1)),
    DD(SB(.15,.4,.5,dk,sx*2.2,-.2,.0)),DD(SC(.1,.1,1.6,steel,sx*2.2,-.5,.4,6,{rx:HP})),SN(.1,.3,col,sx*2.2,-.5,1.35,6,{rx:HP}),SC(.5,.5,.1,dk,sx*3.1,.15,.55,10,{rx:HP}),
    DD(SC(.14,.14,.2,dk,sx*3.1,.72,-.4,8)),DD(SC(.3,.3,.4,dk,sx*.5,0,-2.4,8,{rx:HP})),DD(SS(.06,0xff4030,sx*3.1,.1,-1.15)));}
  H.push(SC(.18,.18,.8,plate,0,-.8,2.2,8,{rx:HP}),SS(.3,plate,0,-.5,3.0),DD(SS(.12,gl2,0,-.5,3.25)),SB(2.2,.1,.5,plate,0,.7,1.0,{rx:-.1,k:1}));}
 if(RB){const sheet=0x8a6a44,rust=0x6a4a30,T={heli:[[-.3,1.02,.2,1.0,.8,.05]],bomber:[[-.6,.8,-1.8,1.6,1.0,0],[1.0,.78,.8,1.0,.8,.05]],gunship:[[-.4,.78,-1.0,1.3,.9,0],[.8,.7,1.5,.9,.7,-.05]]};for(const q of T[kind]||[])H.push(SB(q[3],.07,q[4],(q[0]>0)?sheet:rust,q[0],q[1],q[2],{rx:q[5],k:1}),DD(SC(.42,.42,.22,dk,q[0]+.3,q[1]+.22,q[2]-.2,10,{rx:HP})));}
 if(H.length)hiDetail(g,H,g);if(U.length&&tg)hiDetail(g,U,tg);kPal=0;}

function ironBld(kind,g,C){const plate=0x3b4046,dk=0x1f2224,olive=0x4a5a30,steel=0x6a7076,tan=0x8a7d5a,col=C.col,warn=0xd9a82a,gl2=0x8fe3ff,H=[];
 if(kind==='base'){
  H.push(SB(3.2,2.8,.3,dk,0,2.0,3.6),SB(3.6,.3,.4,steel,0,3.55,3.6),DD(SB(3.2,.2,.05,warn,0,.8,3.78)),DD(SB(.06,2.4,.05,steel,0,2.0,3.78)),
   SB(7.4,.3,7.4,steel,0,5.65,0),SB(5.4,.25,5.4,plate,0,8.05,0),DD(SC(.9,.9,.12,steel,-1.5,8.35,1.5,12,{rx:-.6})),DD(SC(.08,.08,.8,dk,-1.5,8.15,1.5,6)),
   SB(7.05,.35,.05,col,0,1.4,3.52),SB(.05,.35,7.05,col,3.52,1.4,0),SB(.05,.35,7.05,col,-3.52,1.4,0));
  for(const sx of[-1,1]){H.push(SB(2.2,2.2,.15,plate,sx*2.5,2.4,3.57,HK),SB(.15,2.2,2.4,plate,sx*3.57,2.4,1.8,HK),SB(.15,2.2,2.4,plate,sx*3.57,2.4,-1.8,HK),DD(SB(.9,.22,.05,gl2,sx*2.5,4.6,3.53)),DD(SB(.05,.22,.9,gl2,sx*3.53,4.6,1.8)),DD(SB(.05,.22,.9,gl2,sx*3.53,4.6,-1.8)),
    DD(SB(.5,.3,.3,0xfff0c0,sx*3.6,6.1,3.6)),DD(SC(.08,.08,.6,dk,sx*3.6,5.8,3.6,6)),DD(SB(.6,.35,.6,dk,sx*1.6,8.25,-1.9)));}
  for(let i=0;i<5;i++)H.push(DD(SB(1.4,.7,.5,plate,-4+i*2,.95,6.3,HK)),DD(SB(1.0,.06,.06,warn,-4+i*2,1.2,6.56)));}
 if(kind==='reactor'){
  H.push(SC(3.1,3.1,.06,warn,0,.53,0,12),SC(1.2,1.0,.5,plate,0,4.65,0,10),SC(1.75,1.75,.12,steel,0,1.0,0,10),SC(1.75,1.75,.12,steel,0,3.4,0,10),DD(SS(.2,0xff6a20,0,5.0,0)),DD(SB(1.2,1.0,.8,olive,0,.9,2.6)),DD(SB(1.0,.06,.05,warn,0,1.3,3.02)));
  for(let i=0;i<4;i++){const a=i*HP,b=a+Math.PI/4;H.push(DD(SC(.12,.12,3.2,steel,Math.cos(b)*2.6,1.9,Math.sin(b)*2.6,6)),SB(.14,2.6,1.1,plate,Math.cos(b)*2.0,1.9,Math.sin(b)*2.0,{ry:-b,k:1}),DD(SB(.3,.3,1.4,steel,Math.cos(b)*2.8,.5,Math.sin(b)*2.8,{ry:-b})));}}
 if(kind==='supply'){
  for(const[x,z,w,d]of[[-1.8,-1.5,2,2],[1.6,-1.2,2,2],[-.4,1.7,2.2,1.8]]){H.push(DD(SB(w+.05,1.5,.05,dk,x,1.2,z+d/2+.03)),SB(w+.1,.1,d+.1,steel,x,.45,z),SB(w+.1,.1,d+.1,steel,x,1.98,z));
   for(let i=-2;i<=2;i++)H.push(DD(SB(.05,1.4,.05,dk,x+i*.38,1.2,z-d/2-.03)),DD(SB(.05,1.4,.05,dk,x+i*.38,1.2,z+d/2+.03)));}
  H.push(SB(.2,.03,6.6,warn,3.2,.42,0),SB(.2,.03,6.6,warn,-3.2,.42,0),SC(.12,.12,2.2,steel,-3.0,1.5,-2.6,6),SC(.12,.12,2.2,steel,-.6,1.5,-2.6,6),SB(2.8,.2,.3,col,-1.8,2.7,-2.6),DD(SB(.2,.5,.2,dk,-1.8,2.3,-2.6)),
   DD(SB(1.2,.15,1.2,tan,2.6,.5,.2)),DD(SB(1.0,.5,1.0,olive,2.6,.82,.2)));
  for(let i=0;i<3;i++)H.push(DD(SC(.35,.35,.7,olive,-2.9+i*.7,.75,2.8,8)));}
 if(kind==='barracks'){
  H.push(SB(3.0,.25,.3,steel,0,2.75,3.1),SB(2.6,.2,.05,warn,0,.5,3.17),DD(SB(.05,2.2,.05,steel,0,1.4,3.17)),DD(SB(1.2,.5,1.2,dk,2,4.05,0)),DD(SB(1.2,.5,1.2,dk,-2,4.05,0)),DD(SC(.04,.04,2.2,dk,3.2,4.7,-1.8,4)));
  for(const sx of[-1,1]){H.push(DD(SB(.7,.5,.05,gl2,sx*2.5,2.0,3.03)),DD(SB(.7,.5,.05,gl2,sx*3.4,2.0,3.03)),SB(.3,3.4,.3,plate,sx*3.9,1.9,2.9),SB(.3,3.4,.3,plate,sx*3.9,1.9,-2.9),DD(SB(.3,.25,.3,0xfff0c0,sx*3.9,3.5,3.1)));
   for(let i=0;i<3;i++)H.push(SB(.9,.45,.5,tan,sx*(1.8+i*.9),.22,4.2,HK));}}
 if(kind==='depot'){
  H.push(SB(6.0,.4,.3,steel,0,3.6,4.15),SB(.4,3.6,.35,steel,-2.95,1.9,4.15),SB(.4,3.6,.35,steel,2.95,1.9,4.15),SB(5.5,.25,.06,warn,0,.45,4.15),SB(.2,.3,7.6,steel,-1,4.8,0),SB(.2,.3,7.6,steel,1,4.8,0),SB(2.4,.3,.5,col,0,5.05,.5),
   DD(SC(.5,.5,.2,dk,3.6,7.0,-2.5,8)),DD(SC(.5,.5,.2,dk,2.6,6.6,-2.5,8)));
  for(let i=0;i<5;i++)H.push(DD(SB(5.3,.05,.06,steel,0,.9+i*.55,4.17)));
  for(const sx of[-1,1])H.push(DD(SB(1.6,.15,1.2,gl2,sx*2.5,4.72,0)),DD(SB(.05,.6,2.0,dk,sx*5.03,2.6,0)),DD(SB(.05,.6,2.0,dk,sx*5.03,2.6,-2.4)));
  for(let i=0;i<3;i++)H.push(DD(SC(.55,.55,.3,dk,4.5,.35+i*.3,4.8,10)));
  H.push(DD(SC(.35,.35,.8,olive,-4.4,.6,4.6,8)),DD(SC(.35,.35,.8,olive,-3.7,.6,4.7,8)));}
 if(kind==='airpad'){
  H.push(SC(3.8,3.8,.03,0xdddddd,0,.515,0,24),SC(3.5,3.5,.03,dk,0,.53,0,24),SB(10,.04,.3,warn,0,.52,4.8),SB(10,.04,.3,warn,0,.52,-4.8),SB(.3,.04,10,warn,4.8,.52,0),SB(.3,.04,10,warn,-4.8,.52,0),
   SB(2.6,.5,.05,gl2,-3.6,6.1,-2.07),SB(.05,.5,2.6,gl2,-2.07,6.1,-3.6),SC(.8,.8,.1,steel,-3.6,7.4,-3.6,12,{rx:-.7}),SC(.06,.06,.8,dk,-3.6,7.05,-3.6,6),
   DD(SC(.5,.5,1.0,olive,4.4,.9,-.5,8)),DD(SC(.5,.5,1.0,olive,4.4,.9,.7,8)),DD(SC(.03,.03,2,steel,4.5,1.5,-4.5,5)),DD(SB(.3,.05,.7,warn,4.5,2.5,-4.2)));
  for(let i=0;i<6;i++)H.push(DD(SS(.1,0xffd36b,-4.5+i*1.8,.6,5.05)),DD(SS(.1,0xffd36b,-4.5+i*1.8,.6,-5.05)));}
 hiDetail(g,H,g);kPal=0;}

function vaeUnit(kind,g,tg){const V=VP,H=[],U=[];
 if(kind==='mortar'){
  for(let i=0;i<5;i++)H.push(DD(SN(.14,.7,V.bone,0,2.9,-1.6+i*.5,4)));
  for(const sx of[-1,1]){H.push(SB(.9,.12,1.2,V.plate,sx*.8,2.62,-.2,{rz:sx*.25,k:2}),DD(SB(.06,.06,1.6,V.gr,sx*1.85,2.1,.2,{rz:sx*.3})),SB(.7,.1,.7,V.plate,sx*2.2,.08,-1.2,{k:2}),SB(.7,.1,.7,V.plate,sx*2.2,.08,1.2,{k:2}),
    DD(SN(.1,.5,V.bone,sx*1.4,1.5,-1.2,4,{rz:-sx*.9})),DD(SN(.1,.5,V.bone,sx*1.4,1.5,1.2,4,{rz:-sx*.9})),SS(.28,V.chit,sx*1.7,1.65,-1.2),SS(.28,V.chit,sx*1.7,1.65,1.2));}
  for(const t of[-.6,.4,1.2]){const r=.41-.088*t+.09;U.push(SC(r,r,.14,V.chit,0,1.3+.76*t,.9+.64*t,10,{rx:.7}));}
  for(const sx of[-1,1])U.push(DD(SN(.07,.45,V.bone,sx*.3,2.59+.15,1.99+.12,4,{rx:.7})));
  U.push(DD(SN(.07,.45,V.bone,0,2.93,1.88,4,{rx:.7})),DD(SN(.07,.45,V.bone,0,2.63,2.35,4,{rx:.7})),SB(.9,.14,.8,V.plate,0,.7,-.2,{k:2}),DD(SS(.12,V.gl,0,.3,.6)));}
 if(kind==='gunship'){
  for(let i=0;i<4;i++)H.push(SB(1.0-i*.1,.1,.8,V.plate,0,[.66,.74,.7,.58][i],[2.2,-.5,-1.6,-2.7][i],{k:2}),DD(SN(.12,.6,V.bone,0,.95-i*.05,-2.4+i*.5,4)));
  for(const sx of[-1,1]){for(let i=0;i<3;i++)H.push(DD(SN(.1,.5,V.bone,sx*(2.0+i*.8),.55-.15*i,-.5,4)),SB(.7,.08,.5,V.plate,sx*(1.9+i*.8),.5-.15*i,-.5,{k:2}));
   H.push(DD(SB(2.4,.05,.05,V.gr,sx*2.4,.1,-.3)),SC(.3,.3,.1,V.chit,sx*.8,-.1,2.0,6,{rx:HP}),DD(SS(.1,V.gl,sx*.8,-.1,4.05)),SB(.1,.7,1.0,V.plate,sx*.5,.3,-3.7,{rz:sx*.3,k:2}),DD(SS(.14,V.gl,sx*.35,.35,2.7)));}
  H.push(SB(1.4,.12,2.4,V.plate,0,-.62,.3,{k:2}));}
 if(H.length)hiDetail(g,H,g);if(U.length&&tg)hiDetail(g,U,tg);kPal=0;}

function infModel(type,f){
 const g=new T.Group(),P=f!=='e',C=FAC[f],R=type==='rocket';
 const arm=P?(R?0x6b6f55:0x56604a):(R?0x5a2f8a:0x7a4cb0),dk=P?0x2b2f2a:0x24143a;
 if(P){
  bx(g,.34,.95,.42,dk,-.24,.48,0);bx(g,.34,.95,.42,dk,.24,.48,0);
  bx(g,.4,.3,.58,dk,-.24,.12,.08);bx(g,.4,.3,.58,dk,.24,.12,.08);
  bx(g,1,1.15,.62,arm,0,1.55,0);bx(g,.8,.5,.2,dk,0,1.7,.34);bx(g,1.04,.2,.66,dk,0,1,0);
  bx(g,.44,.34,.58,C.col,-.72,2.02,0);bx(g,.44,.34,.58,C.col,.72,2.02,0);
  bx(g,.3,.9,.3,arm,-.7,1.4,.1);bx(g,.3,.9,.3,arm,.7,1.4,.1);
  sp(g,.42,arm,0,2.42,0);bx(g,.62,.2,.12,0xffc23d,0,2.44,.36);
  if(R){cy(g,.26,.26,1.9,0x3a3d33,.5,2.25,-.1,10,HP);bx(g,.4,.4,.3,0x222222,.5,2.25,.9);}
  else{bx(g,.18,.22,1.2,0x1c1c1c,.55,1.5,.7);bx(g,.1,.1,.4,0x777777,.55,1.5,1.4);}
 }else{
  bx(g,.3,1.1,.34,dk,-.3,.55,0);bx(g,.3,1.1,.34,dk,.3,.55,0);
  bx(g,.9,1,.6,arm,0,1.6,0);bx(g,1,.25,.7,dk,0,1.05,0);
  cn(g,.34,.7,C.col,-.7,2.1,0,5);cn(g,.34,.7,C.col,.7,2.1,0,5);
  bx(g,.26,.9,.26,arm,-.62,1.45,.15);bx(g,.26,.9,.26,arm,.62,1.45,.15);
  cn(g,.46,1,arm,0,2.55,.1,5,-.35);
  gl(g,new T.SphereGeometry(.09,6,6),0x33f0ff,-.17,2.5,.45);gl(g,new T.SphereGeometry(.09,6,6),0x33f0ff,.17,2.5,.45);
  bx(g,.2,.2,1.2,0x2a1a40,.5,1.5,.7);gl(g,new T.SphereGeometry(.16,6,6),0x6dffb0,.5,1.5,1.35);
  if(R)cn(g,.22,1.5,0x33f0ff,.62,2.3,-.3,6,-HP);
 }
 if(R)g.scale.setScalar(1.12);
 return g;}

function hogModel(f){
 const g=new T.Group(),P=f!=='e',C=FAC[f];g.userData.wheels=[];
 if(P){
  const body=0x56604a;
  bx(g,2.2,.6,3.8,body,0,.95,0);bx(g,1.9,.5,1.3,body,0,1.35,1.2);bx(g,1.5,.1,3.6,C.col,0,1.3,0);
  bx(g,1.7,.5,1.2,0x2b2f2a,0,1.45,-.9);
  for(const sx of[-1,1]){bx(g,.14,1,.14,0x222222,sx*.9,1.6,-.2);for(const sz of[-1.3,1.3])g.userData.wheels.push(cy(g,.58,.58,.5,0x1a1a1a,sx*1.2,.58,sz,12,0,0,HP));}
  bx(g,2,.14,.14,0x222222,0,2.1,-.2);
  const tg=new T.Group();tg.position.set(0,1.75,-1.15);cy(tg,.18,.22,.6,0x333333,0,0,0);bx(tg,.3,.3,1.8,0x222222,0,.45,.8);bx(tg,.8,.5,.3,0x3a3d33,0,.35,0);g.add(tg);g.userData.turret=tg;
 }else{
  bx(g,1.6,.5,3.4,0x4b2370,0,1.2,0);cn(g,.9,1.8,0x6a3aa0,0,1.2,2.5,4,HP);
  bx(g,3.6,.12,1.3,0x3a1c5a,0,1.3,-.4,0,0,.0);bx(g,.12,1,.9,C.col,-.9,1.7,-1.1);bx(g,.12,1,.9,C.col,.9,1.7,-1.1);
  gl(g,new T.CylinderGeometry(.9,1.1,.2,12),0x33f0ff,0,.75,0);
  const tg=new T.Group();tg.position.set(0,1.7,.2);sp(tg,.45,0x7a4cb0,0,0,0);bx(tg,.16,.16,1.4,0x2a1a40,0,0,.9);gl(tg,new T.SphereGeometry(.15,6,6),0x6dffb0,0,0,1.6);g.add(tg);g.userData.turret=tg;
 }
 g.scale.setScalar(1.05);return g;}

function tankModel(f){
 const g=new T.Group(),P=f!=='e',C=FAC[f];g.userData.wheels=[];
 if(P){
  const body=0x56604a;
  bx(g,.9,1.1,5,0x2a2a2a,-1.6,.65,0);bx(g,.9,1.1,5,0x2a2a2a,1.6,.65,0);
  for(const sx of[-1.6,1.6])for(const z of[-2,-.7,.7,2])g.userData.wheels.push(cy(g,.4,.4,1,0x444444,sx,.55,z,10,0,0,HP));
  bx(g,2.8,.9,4.4,body,0,1.35,0);bx(g,2.2,.4,2.6,0x3f4736,0,1.95,-.6);bx(g,2.4,.3,.9,C.col,0,1.7,2.2);
  const tg=new T.Group();tg.position.set(0,2.4,-.2);cy(tg,1.2,1.4,.8,body,0,0,0,12);cy(tg,.5,.5,.3,0x333333,0,.55,-.3);
  cy(tg,.22,.22,3.6,0x2b2f2a,0,.1,2.4,10,HP);cy(tg,.32,.32,.5,0x1c1c1c,0,.1,4.2,10,HP);bx(tg,.2,.2,.2,C.col,.9,.45,-.5);g.add(tg);g.userData.turret=tg;
 }else{
  sp(g,1.6,0x6a3aa0,0,1.8,0,1.4,.7,1.7);
  for(const sx of[-1,1])for(const z of[-1.3,0,1.3]){bx(g,.3,2,.3,0x3a1c5a,sx*1.9,1.1,z,0,0,-sx*.45);bx(g,.3,.9,.3,0x24143a,sx*2.7,.4,z);}
  cn(g,.5,1,C.col,0,2.8,-1.2,5);cn(g,.3,.8,C.col,-.8,2.6,-.5,5);cn(g,.3,.8,C.col,.8,2.6,-.5,5);
  const tg=new T.Group();tg.position.set(0,2.5,.4);sp(tg,.8,0x7a4cb0,0,0,0);cy(tg,.28,.4,3,0x2a1a40,0,0,1.8,8,HP);gl(tg,new T.SphereGeometry(.35,8,6),0x6dffb0,0,0,3.4);g.add(tg);g.userData.turret=tg;
 }
 return g;}

/* ---- squad soldiers: merged vertex-colour limbs (cheap to draw, ready to animate) ---- */
const SQ=[[-1.1,-.9],[1.1,-.9],[-1.1,.9],[1.1,.9]],SQ3=[[-1.1,-.9],[1.1,-.9],[0,.9]];
const vcMat=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,metalness:.25,roughness:.7,envMapIntensity:.5});
const SB=(w,h,d,c,x,y,z,o)=>Object.assign({g:new T.BoxGeometry(w,h,d),c,x,y,z},o);
const SC=(rt,rb,h,c,x,y,z,seg,o)=>Object.assign({g:new T.CylinderGeometry(rt,rb,h,seg||10),c,x,y,z},o);
const SN=(r,h,c,x,y,z,seg,o)=>Object.assign({g:new T.ConeGeometry(r,h,seg||6),c,x,y,z},o);
const SS=(r,c,x,y,z,o)=>Object.assign({g:new T.SphereGeometry(r,10,8),c,x,y,z},o);
function mergeSpecs(specs,px,py,pz){const P=[],N=[],C=[],col=new T.Color();
 for(const s of specs){const g=s.g.index?s.g.toNonIndexed():s.g.clone();
  g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(s.x-px,s.y-py,s.z-pz),new T.Quaternion().setFromEuler(new T.Euler(s.rx||0,s.ry||0,s.rz||0)),new T.Vector3(s.sx||1,s.sy||1,s.sz||1)));
  const p=g.attributes.position.array,n=g.attributes.normal.array;col.set(s.c);
  for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i]);}for(let i=0;i<p.length/3;i++)C.push(col.r,col.g,col.b);g.dispose();s.g.dispose();}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));o.userData.shared=true;return o;}
const sgeo={};
function soldierGeo(type,f){const key=type+f;if(sgeo[key])return sgeo[key];
 const P=f!=='e',C=FAC[f],R=type==='rocket',S=type==='sniper';
 const arm=f==='r'?(R?0x7a5638:S?0x4a3a2a:0x8a6840):P?(R?0x6b6f55:S?0x3d4638:0x56604a):(R?0x5a2f8a:S?0x4a2a70:0x7a4cb0),dk=f==='r'?0x3a2c22:P?0x2b2f2a:0x24143a;let d;
 if(P){d={
  body:mergeSpecs([SB(1,1.15,.62,arm,0,1.55,0),SB(.8,.5,.2,dk,0,1.7,.34),SB(1.04,.2,.66,dk,0,1,0),SS(.42,arm,0,2.42,0),SB(.62,.2,.12,0xffc23d,0,2.44,.36)].concat(R?[SC(.26,.26,1.9,0x3a3d33,.5,2.25,-.1,10,{rx:HP}),SB(.4,.4,.3,0x222222,.5,2.25,.9)]:(S?[SB(.14,.18,2.1,0x1c1c1c,.55,1.5,1),SB(.1,.12,.5,0x333333,.55,1.68,.7),SB(.08,.08,.5,0x777777,.55,1.5,2.1)]:[SB(.18,.22,1.2,0x1c1c1c,.55,1.5,.7),SB(.1,.1,.4,0x777777,.55,1.5,1.4)])),0,0,0),
  legL:mergeSpecs([SB(.34,.95,.42,dk,-.24,.48,0),SB(.4,.3,.58,dk,-.24,.12,.08)],-.24,.95,0),
  legR:mergeSpecs([SB(.34,.95,.42,dk,.24,.48,0),SB(.4,.3,.58,dk,.24,.12,.08)],.24,.95,0),
  armL:mergeSpecs([SB(.44,.34,.58,C.col,-.72,2.02,0),SB(.3,.9,.3,arm,-.7,1.4,.1)],-.7,1.95,0),
  armR:mergeSpecs([SB(.44,.34,.58,C.col,.72,2.02,0),SB(.3,.9,.3,arm,.7,1.4,.1)].concat([]),.7,1.95,0)};
  d.pv={legL:[-.24,.95,0],legR:[.24,.95,0],armL:[-.7,1.95,0],armR:[.7,1.95,0]};
 }else{d={
  body:mergeSpecs([SB(.9,1,.6,arm,0,1.6,0),SB(1,.25,.7,dk,0,1.05,0),SN(.46,1,arm,0,2.55,.1,5,{rx:-.35}),SS(.09,0x33f0ff,-.17,2.5,.45),SS(.09,0x33f0ff,.17,2.5,.45)].concat(R?[SN(.22,1.5,0x33f0ff,.62,2.3,-.3,6,{rx:-HP})]:[]).concat(S?[SB(.16,.16,2.1,0x2a1a40,.5,1.5,1),SS(.14,0x6dffb0,.5,1.5,2.1)]:[SB(.2,.2,1.2,0x2a1a40,.5,1.5,.7),SS(.16,0x6dffb0,.5,1.5,1.35)]),0,0,0),
  legL:mergeSpecs([SB(.3,1.1,.34,dk,-.3,.55,0)],-.3,1.1,0),
  legR:mergeSpecs([SB(.3,1.1,.34,dk,.3,.55,0)],.3,1.1,0),
  armL:mergeSpecs([SN(.34,.7,C.col,-.7,2.1,0,5),SB(.26,.9,.26,arm,-.62,1.45,.15)],-.62,1.9,0),
  armR:mergeSpecs([SN(.34,.7,C.col,.7,2.1,0,5),SB(.26,.9,.26,arm,.62,1.45,.15)],.62,1.9,0)};
  d.pv={legL:[-.3,1.1,0],legR:[.3,1.1,0],armL:[-.62,1.9,0],armR:[.62,1.9,0]};}
 return sgeo[key]=d;}
/* ===== QUALITY STANDARD: HSA hi-detail kit (merged vertex-colour PBR, camo, baked underside AO, LOD) ===== */
const vcMetal=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,metalness:.5,roughness:.45,envMapIntensity:.9});
const hh=(x,y,z)=>{const s=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return s-Math.floor(s);};
let kPal=0;
function mergeHi(specs,px,py,pz,mode){const P=[],N=[],C=[],col=new T.Color(),cA=new T.Color(0x333e2a),cB=new T.Color(0x77704c),cA2=new T.Color(0x1e0f36),cB2=new T.Color(0x9a6cd0),cA3=new T.Color(0x3a2416),cB3=new T.Color(0xa07040);
 for(const s of specs){if(mode==='lite'&&s.d)continue;if(mode==='only'&&!s.d)continue;const g=s.g.index?s.g.toNonIndexed():s.g.clone();
  g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(s.x-px,s.y-py,s.z-pz),new T.Quaternion().setFromEuler(new T.Euler(s.rx||0,s.ry||0,s.rz||0)),new T.Vector3(s.sx||1,s.sy||1,s.sz||1)));
  const p=g.attributes.position.array,n=g.attributes.normal.array;
  for(let i=0;i<p.length;i+=9){col.set(s.c);
   if(s.k){const cx=(p[i]+p[i+3]+p[i+6])/3+px,cy=(p[i+1]+p[i+4]+p[i+7])/3+py,cz=(p[i+2]+p[i+5]+p[i+8])/3+pz,h=hh(Math.floor(cx*2.2),Math.floor(cy*2.2),Math.floor(cz*2.2));
    if(h<.3)col.lerp(s.k===2?cA2:kPal===3?cA3:cA,.75);else if(h>.76)col.lerp(s.k===2?cB2:kPal===3?cB3:cB,.65);}
   for(let v=0;v<3;v++){const ny=n[i+v*3+1],sh=1-.3*Math.max(0,-ny)+.07*Math.max(0,ny);C.push(col.r*sh,col.g*sh,col.b*sh);P.push(p[i+v*3],p[i+v*3+1],p[i+v*3+2]);N.push(n[i+v*3],ny,n[i+v*3+2]);}}
  g.dispose();}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));o.userData.shared=true;return o;}
const HK={k:1},HV={k:2};const DD=o=>(o.d=1,o);
const sgeoHi={},XTIP={rocket:2.2,sniper:3.05};
/* Ironguard per-type gear (fresh specs each call): tor=torso/back, head=helmet, gun=replaces rifle, gadd=added to rifle */
function xtraP(type,f){f=f||'p';const RB=f==='r',col=FAC[f].col,dark=FAC[f].dark,plate=RB?0x5b4632:0x3b4046,dk=RB?0x2a211a:0x24272a,tan=RB?0x9a8a62:0x8a7d5a,gold=RB?0xc8a030:0xd9a63a,gl2=RB?0xffb040:0x44b0ff,org=RB?0xc8402a:0xe08020,gh=RB?0x6a5a38:0x4a5a38,X={tor:[],head:[],gun:null,gadd:[]};
 if(type==='rocket'){
  for(const x of[-.2,.2])X.tor.push(SC(.12,.12,1.0,plate,x,2.38,-.78,8),SN(.12,.32,org,x,3.04,-.78,6),SB(.26,.05,.14,0xe0b020,x,2.6,-.78));
  X.tor.push(SB(.7,.12,.34,dk,0,1.86,-.78),SB(.62,.06,.36,0xe0b020,0,1.93,-.78),SB(.3,.3,.2,tan,.5,1.2,-.52),SB(.3,.3,.2,tan,-.5,1.2,-.52));
  X.head.push(SB(.5,.07,.44,org,0,2.78,0));
  X.gun=[SC(.2,.2,2.1,plate,.55,1.62,.95,10,{rx:HP}),SC(.3,.2,.34,dk,.55,1.62,-.18,10,{rx:HP}),SC(.26,.26,.1,col,.55,1.62,.4,10,{rx:HP}),SC(.26,.26,.12,0xe0b020,.55,1.62,1.95,10,{rx:HP}),SN(.17,.5,org,.55,1.62,2.28,8,{rx:HP}),
   SB(.1,.2,.34,dk,.55,1.86,.7),SB(.07,.07,.2,gl2,.55,1.97,.78),SB(.1,.32,.12,dk,.55,1.36,.55),SB(.1,.26,.1,dk,.55,1.4,.8),SB(.12,.14,.5,dk,.55,1.48,.9)];}
 else if(type==='sniper'){
  X.tor.push(SC(.17,.17,.95,tan,0,2.1,-.78,8,{rz:HP}),SB(.9,.1,.5,gh,0,2.2,-.45),SB(.62,.2,.5,gh,0,2.2,.12),SB(.3,.3,.2,tan,.5,1.2,-.52));
  X.head.push(SB(.66,.14,.64,gh,0,2.8,-.02),SB(.5,.5,.12,gh,0,2.5,-.38));
  X.gun=[SB(.14,.2,1.1,dk,.55,1.5,.55),SC(.04,.04,2.0,0x777c80,.55,1.52,2.1,6,{rx:HP}),SC(.075,.075,.4,dk,.55,1.52,3.15,8,{rx:HP}),SC(.075,.075,.6,dk,.55,1.74,.8,8,{rx:HP}),SC(.1,.1,.06,gl2,.55,1.74,1.12,8,{rx:HP}),SC(.1,.1,.06,gl2,.55,1.74,.48,8,{rx:HP}),
   SB(.1,.26,.55,plate,.55,1.46,0),SB(.08,.22,.12,dk,.55,1.28,.7),SB(.03,.42,.03,dk,.48,1.28,1.7,{rx:.35}),SB(.03,.42,.03,dk,.62,1.28,1.7,{rx:.35}),SB(.12,.1,.3,dk,.55,1.62,.55)];}
 else if(type==='hero'){
  X.tor.push(SB(.92,1.5,.07,dark,0,1.6,-.82,{rx:.08}),SB(.7,1.3,.04,col,0,1.6,-.88,{rx:.08}),SB(.9,.08,.1,gold,0,2.33,-.8),
   SB(.5,.26,.56,plate,.8,2.12,0,{rz:-.14}),SB(.5,.26,.56,plate,-.8,2.12,0,{rz:.14}),SB(.52,.05,.58,gold,.8,2.27,0,{rz:-.14}),SB(.52,.05,.58,gold,-.8,2.27,0,{rz:.14}),
   SB(.36,.36,.06,gold,0,1.72,.45,{rz:HP/2}),SB(.2,.2,.07,col,0,1.72,.46,{rz:HP/2}),SB(.3,.12,.1,gold,0,1.0,.34),SS(.15,0x33f0ff,0,1.8,-.66));
  X.head.push(SB(.07,.3,.55,col,0,2.94,-.06,{rx:-.25}),SB(.52,.06,.5,gold,0,2.8,0),SB(.06,.2,.2,gold,.3,2.76,0),SB(.06,.2,.2,gold,-.3,2.76,0));
  X.gadd=[SB(.05,.06,1.0,col,.55,1.6,1.3),SB(.2,.08,.4,gold,.55,1.7,.5)];}
 if(RB){const rag=0xa03a22;
  if(type==='rocket')X.head.push(SB(.5,.1,.5,rag,0,2.66,0),SB(.12,.3,.1,rag,-.22,2.5,-.3,{rz:.2}));
  if(type==='sniper')X.tor.push(SB(.5,.5,.06,rag,.3,1.9,-.42,{rx:.1,k:1}),SB(.3,.4,.06,0x4a3a2a,-.3,1.7,-.5,{rx:.1,k:1}));
  if(type==='hero')X.tor.push(SB(1.0,.2,.7,0x4a3a2a,0,2.2,0,{k:1}),SB(.22,.8,.06,rag,.35,1.3,.4),SB(.22,.7,.06,rag,-.35,1.3,.4),SB(.2,.2,.07,0xe8e0c8,0,1.72,.5));}
 return X;}
function soldierGeoHi(type,f){if(f==='e')return droneGeoHi(type);if(f!=='p'&&f!=='r')return null;const key=f+type;if(sgeoHi[key])return sgeoHi[key];const RB=f==='r';kPal=RB?3:0;
 const arm=RB?0x7a6444:0x56604a,plate=RB?0x5b4632:0x3b4046,dk=RB?0x2a211a:0x24272a,tan=RB?0x9a8a62:0x8a7d5a,col=FAC[f].col,S=[];
 const body=[SB(.98,.9,.58,arm,0,1.55,0,HK),SB(.84,.46,.5,arm,0,1.17,0,HK),SB(1.06,.14,.62,dk,0,.98,0),DD(SB(.2,.14,.08,0x9a9a90,0,.98,.33)),
  SB(.86,.66,.14,plate,0,1.68,.35),SB(.7,.2,.12,plate,0,2.08,.3,{rx:-.2}),SB(.74,.3,.12,plate,0,1.28,.34),SB(.5,.08,.16,col,0,1.98,.4),
  DD(SB(.2,.22,.16,dk,.4,1.04,.34)),DD(SB(.2,.22,.16,dk,-.4,1.04,.34)),DD(SB(.2,.2,.14,dk,0,1.0,-.36)),
  DD(SB(.14,.1,.5,dk,.3,2.04,0)),DD(SB(.14,.1,.5,dk,-.3,2.04,0)),
  DD(SC(.17,.2,.18,dk,0,2.25,0,8)),SB(.46,.12,.34,plate,0,2.2,-.02),
  SS(.42,arm,0,2.55,0,{sy:.85,sz:1.08,k:1}),SC(.43,.46,.1,plate,0,2.4,.02,10),SB(.52,.22,.1,dk,0,2.46,.35),SB(.44,.15,.06,0x123a55,0,2.46,.41),SB(.3,.14,.18,dk,0,2.3,.34),
  SB(.07,.04,.7,col,0,2.79,0),DD(SB(.08,.1,.14,0xd8d0a0,.4,2.55,.1)),DD(SC(.025,.025,.5,dk,-.4,2.78,-.1,4)),
  SB(.74,.86,.34,arm,0,1.62,-.46,HK),SB(.6,.26,.3,plate,0,2.14,-.45),SB(.68,.2,.36,dk,0,1.2,-.47),SC(.15,.15,.8,tan,0,1.0,-.66,10,{rz:HP}),
  DD(SC(.02,.02,1.0,dk,.3,2.55,-.55,4)),DD(SC(.1,.1,.26,0x4a4a3a,-.28,1.4,-.7,8)),SB(.5,.34,.08,arm,0,1.65,-.66,HK),
  SB(.15,.22,.9,plate,.55,1.5,.75),SB(.15,.15,.55,dk,.55,1.5,1.3),SC(.035,.035,.7,0x777c80,.55,1.52,1.85,6,{rx:HP}),SC(.065,.065,.2,dk,.55,1.52,2.2,8,{rx:HP}),
  SB(.13,.22,.5,dk,.55,1.46,.15),SB(.1,.34,.16,dk,.55,1.28,.7,{rx:.18}),SB(.09,.1,.32,dk,.55,1.68,.8),DD(SB(.07,.07,.03,0xff3030,.55,1.68,.97)),DD(SB(.07,.2,.07,dk,.55,1.36,1.35)),DD(SB(.06,.04,.6,0x555555,.55,1.63,1.1))];
 for(const x of[-.26,0,.26]){body.push(DD(SB(.2,.26,.12,dk,x,1.5,.46)),DD(SB(.2,.05,.13,tan,x,1.64,.47)));}
 for(const x of[-.42,.42])body.push(DD(SC(.05,.05,.16,0x3d5a2a,x,1.22,.42,6)));
 if(RB)body.push(SB(.58,.2,.5,col,0,2.27,.04),SB(.5,.05,.3,dk,0,2.66,.38),SB(.12,.5,.1,col,.25,2.0,.37,{rz:.2}),DD(SB(.5,.3,.22,0x4a3a28,0,1.0,-.62)),DD(SC(.1,.1,.5,0x5a5040,-.3,1.95,-.68,8,{rz:HP})));
 if(f!=='e'&&type!=='marine'){const X=xtraP(type,f);body.push(...X.tor,...X.head,...(X.gun||X.gadd));}
 const d={body:mergeHi(body,0,0,0,'all'),lite:{body:mergeHi(body,0,0,0,'lite')},pv:{legL:[-.24,.95,0],legR:[.24,.95,0],armL:[-.7,1.95,0],armR:[.7,1.95,0]}};
 for(const sx of[-1,1]){const x=sx*.24,nm=sx<0?'legL':'legR';
  const L=[SB(.32,.46,.38,arm,x,.72,0,HK),SB(.36,.3,.1,plate,x,.78,.24),SB(.36,.2,.16,plate,x,.46,.25),SB(.28,.38,.3,arm,x,.26,0,HK),SB(.3,.36,.09,plate,x,.26,.19),
   SB(.36,.2,.56,dk,x,.1,.07),SB(.34,.12,.2,plate,x,.1,.38),DD(SB(.34,.1,.14,dk,x,.05,-.2)),DD(SB(.36,.06,.4,dk,x,.84,0))];
  L.push(DD(sx<0?SB(.1,.3,.2,dk,-.43,.72,.05):SB(.1,.22,.22,dk,.43,.7,0)));d[nm]=mergeHi(L,x,.95,0,'all');d.lite[nm]=mergeHi(L,x,.95,0,'lite');
  const x2=sx*.7,A=[SS(.3,arm,x2,2.03,0,{sy:.65,k:1}),SB(.46,.1,.5,plate,sx*.72,1.98,0),SB(.3,.04,.12,col,x2,2.25,.08),SB(.27,.46,.3,arm,x2,1.68,.02,HK),SB(.3,.14,.32,plate,x2,1.42,.05),
   SB(.25,.4,.27,arm,x2,1.17,.09,HK),DD(SB(.28,.16,.3,plate,x2,1.15,.1)),SB(.24,.2,.26,dk,x2,.93,.13)];{const an=sx<0?'armL':'armR';d[an]=mergeHi(A,x2,1.95,0,'all');d.lite[an]=mergeHi(A,x2,1.95,0,'lite');}}
 kPal=0;return sgeoHi[key]=d;}

const sgeoV={};
function droneGeoHi(type){if(sgeoV[type])return sgeoV[type];const R=type==='rocket',Sn=type==='sniper',chit=0x7a4cb0,dk=0x24143a,plate=0x3a1c5a,gl=0x33f0ff,gr=0x6dffb0,col=FAC.e.col,bone=0xcfc3dc;
 const B=[SB(.9,1,.6,chit,0,1.6,0,HV),SB(.8,.7,.12,plate,0,1.76,.34),SS(.14,gl,0,1.78,.4),SB(.7,.36,.5,dk,0,1.12,0),SB(1,.22,.7,dk,0,1.02,0),SB(.42,.4,.08,plate,0,.88,.38),
  SB(.6,.16,.5,plate,0,2.16,.02),SB(.5,.7,.3,dk,0,1.68,-.45),SS(.13,gr,0,1.68,-.62),
  SN(.4,.85,chit,0,2.52,.1,5,{rx:-.35,k:2}),SB(.05,.32,.36,col,0,2.9,-.12,{rx:-.5}),SS(.09,gl,-.17,2.5,.45),SS(.09,gl,.17,2.5,.45),
  DD(SC(.14,.18,.2,dk,0,2.28,0,6)),DD(SB(.3,.1,.3,bone,0,2.28,.42,{rx:.4})),DD(SN(.1,.5,bone,-.3,2.72,-.05,4,{rz:.6})),DD(SN(.1,.5,bone,.3,2.72,-.05,4,{rz:-.6})),
  DD(SB(.2,.2,.16,dk,.42,1.02,.3)),DD(SB(.2,.2,.16,dk,-.42,1.02,.3)),DD(SB(.7,.05,.1,bone,0,1.4,.33)),DD(SB(.7,.05,.1,bone,0,1.26,.33)),DD(SB(.7,.05,.1,bone,0,1.54,.33))];
 for(let i=0;i<3;i++)B.push(SB(.12,.3-i*.05,.1,plate,0,1.5+i*.28,-.64,{rx:.35}),DD(SN(.05,.22,gl,0,1.6+i*.28,-.72,4,{rx:-.6})));
 if(R)B.push(SC(.22,.28,1.7,plate,.62,2.3,.1,8,{rx:HP}),SC(.3,.3,.14,gl,.62,2.3,.95,8,{rx:HP}),SN(.2,.5,gl,.62,2.3,1.05,6,{rx:HP}),DD(SB(.1,.3,.5,dk,.62,2.55,.2)),SB(.2,.2,.9,dk,.5,1.5,.7));
 else if(Sn)B.push(SB(.14,.16,2.1,dk,.5,1.5,1),SB(.2,.24,.6,plate,.5,1.5,.5),SS(.14,gr,.5,1.5,2.1),DD(SC(.07,.07,.5,gl,.5,1.72,.8,6,{rx:HP})),DD(SC(.12,.12,.05,gl,.5,1.5,1.2,8,{rx:HP})),DD(SC(.12,.12,.05,gl,.5,1.5,1.6,8,{rx:HP})),SB(.04,.3,.7,col,.5,1.66,.8));
 else{B.push(SB(.2,.24,1.2,dk,.5,1.5,.7),SS(.16,gr,.5,1.5,1.35),SB(.04,.3,.6,col,.5,1.72,.7));for(let i=0;i<3;i++)B.push(DD(SC(.14,.14,.06,gl,.5,1.5,.45+i*.25,8,{rx:HP})));}
 const d={body:mergeHi(B,0,0,0,'all'),lite:{body:mergeHi(B,0,0,0,'lite')},pv:{legL:[-.3,1.1,0],legR:[.3,1.1,0],armL:[-.62,1.9,0],armR:[.62,1.9,0]}};
 for(const sx of[-1,1]){const x=sx*.3,nm=sx<0?'legL':'legR',L=[SB(.3,.5,.36,chit,x,.86,0,HV),SB(.34,.14,.2,plate,x,.62,.22),SB(.2,.52,.24,dk,x,.38,.05,{rx:.18}),SB(.3,.1,.5,dk,x,.06,.14),DD(SB(.08,.08,.3,bone,x-.1,.05,.42)),DD(SB(.08,.08,.3,bone,x+.1,.05,.42)),DD(SN(.07,.3,bone,x,.12,-.2,4,{rx:2.6}))];
  d[nm]=mergeHi(L,x,1.1,0,'all');d.lite[nm]=mergeHi(L,x,1.1,0,'lite');
  const x2=sx*.62,A=[SN(.26,.5,col,x2,2.1,0,5,{rz:-sx*.35}),SB(.3,.14,.34,plate,x2,2.0,0),SB(.22,.45,.24,chit,x2,1.65,.08,HV),DD(SN(.08,.3,bone,x2+sx*.14,1.48,0,4,{rz:-sx*1.2})),
   SB(.26,.5,.26,dk,x2,1.2,.16,HV),DD(SB(.28,.06,.28,gl,x2,1.34,.17)),SB(.2,.18,.22,dk,x2,.93,.2)];
  const an=sx<0?'armL':'armR';d[an]=mergeHi(A,x2,1.9,0,'all');d.lite[an]=mergeHi(A,x2,1.9,0,'lite');}
 return sgeoV[type]=d;}

const flashGeo=new T.SphereGeometry(.24,8,6);
/*RIG*/flashGeo.scale(1,1,1.8);flashGeo.userData.shared=true;
const flashMatP=new T.MeshBasicMaterial({color:0xffe9a0}),flashMatE=new T.MeshBasicMaterial({color:0x9dffd0});
/* ===== Marine skeleton rig: pelvis, torso, head, thigh/knee, shoulder/elbow, free rifle, 2-bone arm IK ===== */
const RIGLEN={La:.58,Lb:.52},sgeoRig={};
function marineRigGeo(f,type){f=f||'p';type=type||'marine';const key=f+type;if(sgeoRig[key])return sgeoRig[key];const RB=f==='r';kPal=RB?3:0;const X=f!=='e'&&type!=='marine'?xtraP(type,f):{tor:[],head:[],gun:null,gadd:[]};
 const arm=RB?0x7a6444:0x56604a,plate=RB?0x5b4632:0x3b4046,dk=RB?0x2a211a:0x24272a,tan=RB?0x9a8a62:0x8a7d5a,col=FAC[f].col,G={};
 const pel=[SB(.84,.46,.5,arm,0,1.17,0,HK),SB(1.06,.14,.62,dk,0,.98,0),SB(.2,.14,.08,0x9a9a90,0,.98,.33),SB(.2,.22,.16,dk,.4,1.04,.34),SB(.2,.22,.16,dk,-.4,1.04,.34),SB(.2,.2,.14,dk,0,1.0,-.36),SB(.74,.3,.12,plate,0,1.28,.34)];
 G.pelvis=mergeHi(pel,0,1.0,0,'all');
 const tor=[SB(.98,.9,.58,arm,0,1.55,0,HK),SB(.86,.66,.14,plate,0,1.68,.35),SB(.7,.2,.12,plate,0,2.08,.3,{rx:-.2}),SB(.5,.08,.16,col,0,1.98,.4),
  SB(.14,.1,.5,dk,.3,2.04,0),SB(.14,.1,.5,dk,-.3,2.04,0),SC(.17,.2,.18,dk,0,2.25,0,8),SB(.46,.12,.34,plate,0,2.2,-.02),
  SB(.74,.86,.34,arm,0,1.62,-.46,HK),SB(.6,.26,.3,plate,0,2.14,-.45),SB(.68,.2,.36,dk,0,1.2,-.47),SC(.15,.15,.8,tan,0,1.0,-.66,10,{rz:HP}),
  SC(.02,.02,1.0,dk,.3,2.55,-.55,4),SC(.1,.1,.26,0x4a4a3a,-.28,1.4,-.7,8),SB(.5,.34,.08,arm,0,1.65,-.66,HK)];
 for(const x of[-.26,0,.26])tor.push(SB(.2,.26,.12,dk,x,1.5,.46),SB(.2,.05,.13,tan,x,1.64,.47));
 for(const x of[-.42,.42])tor.push(SC(.05,.05,.16,0x3d5a2a,x,1.22,.42,6));
 if(RB)tor.push(SB(.12,.5,.1,col,.25,2.0,.37,{rz:.2}),SB(.5,.3,.22,0x4a3a28,0,1.0,-.62),SB(.3,.14,.32,col,.7,1.75,.05));
 tor.push(...X.tor);G.torso=mergeHi(tor,0,1.0,0,'all');
 G.head=mergeHi([SS(.42,arm,0,2.55,0,{sy:.85,sz:1.08,k:1}),SC(.43,.46,.1,plate,0,2.4,.02,10),SB(.52,.22,.1,dk,0,2.46,.35),SB(.44,.15,.06,0x123a55,0,2.46,.41),SB(.3,.14,.18,dk,0,2.3,.34),
  SB(.07,.04,.7,col,0,2.79,0),SB(.08,.1,.14,0xd8d0a0,.4,2.55,.1),SC(.025,.025,.5,dk,-.4,2.78,-.1,4)].concat(RB?[SB(.58,.2,.5,col,0,2.27,.04),SB(.5,.05,.3,dk,0,2.66,.38)]:[]).concat(X.head),0,2.28,0,'all');
 const gun=[SB(.15,.22,.9,plate,.55,1.5,.75),SB(.15,.15,.55,dk,.55,1.5,1.3),SC(.035,.035,.7,0x777c80,.55,1.52,1.85,6,{rx:HP}),SC(.065,.065,.2,dk,.55,1.52,2.2,8,{rx:HP}),
  SB(.13,.22,.5,dk,.55,1.46,.15),SB(.1,.34,.16,dk,.55,1.28,.7,{rx:.18}),SB(.09,.1,.32,dk,.55,1.68,.8),SB(.07,.07,.03,0xff3030,.55,1.68,.97),SB(.07,.2,.07,dk,.55,1.36,1.15),SB(.06,.04,.6,0x555555,.55,1.63,1.1),SB(.09,.24,.1,dk,.55,1.34,.55)];
 G.gun=mergeHi(X.gun||gun.concat(X.gadd),.55,1.5,.3,'all');
 for(const sx of[-1,1]){const x=sx*.24,n=sx<0?'L':'R';
  G['th'+n]=mergeHi([SB(.32,.46,.38,arm,x,.72,0,HK),SB(.36,.3,.1,plate,x,.78,.24),SB(.36,.06,.4,dk,x,.84,0),sx<0?SB(.1,.3,.2,dk,-.43,.72,.05):SB(.1,.22,.22,dk,.43,.7,0)],x,.95,0,'all');
  G['sh'+n]=mergeHi([SB(.36,.2,.16,plate,x,.46,.25),SB(.28,.38,.3,arm,x,.26,0,HK),SB(.3,.36,.09,plate,x,.26,.19),SB(.36,.2,.56,dk,x,.1,.07),SB(.34,.12,.2,plate,x,.1,.38),SB(.34,.1,.14,dk,x,.05,-.2)],x,.47,0,'all');
  const x2=sx*.7;
  G['up'+n]=mergeHi([SS(.3,arm,x2,2.03,0,{sy:.65,k:1}),SB(.46,.1,.5,plate,sx*.72,1.98,0),SB(.3,.04,.12,col,x2,2.25,.08),SB(.27,.5,.3,arm,x2,1.7,.02,HK),SB(.3,.14,.32,plate,x2,1.43,.05)],x2,1.98,0,'all');
  G['fo'+n]=mergeHi([SB(.25,.4,.27,arm,0,-.22,0,HK),SB(.28,.16,.3,plate,0,-.2,.01),SB(.24,.2,.26,dk,0,-.46,.02)],0,0,0,'all');}
 kPal=0;return sgeoRig[key]=G;}
function buildMarineRig(f,type){const G=marineRigGeo(f,type),tz=(f!=='e'&&XTIP[type])||2.05,R=new T.Group(),M=(geo,par,x,y,z)=>{const m=new T.Mesh(geo,vcMat);m.position.set(x,y,z);par.add(m);return m;};
 const pelvis=new T.Group();pelvis.position.set(0,1.0,0);R.add(pelvis);M(G.pelvis,pelvis,0,0,0);
 const torso=new T.Group();pelvis.add(torso);M(G.torso,torso,0,0,0);
 const head=new T.Group();head.position.set(0,1.28,0);torso.add(head);M(G.head,head,0,0,0);
 const gun=new T.Group();torso.add(gun);M(G.gun,gun,0,0,0);const tip=new T.Object3D();tip.position.set(0,.02,tz);gun.add(tip);
 const flash=new T.Mesh(flashGeo,flashMatP);flash.visible=false;flash.position.set(0,.02,tz+.1);gun.add(flash);
 const o={root:R,pelvis,torso,head,gun,tip,flash,twist:0,hy:0};
 for(const sx of[-1,1]){const n=sx<0?'L':'R',x=sx*.24;
  const th=new T.Group();th.position.set(x,-.05,0);pelvis.add(th);M(G['th'+n],th,0,0,0);const kn=new T.Group();kn.position.set(0,-.48,0);th.add(kn);M(G['sh'+n],kn,0,0,0);o['th'+n]=th;o['kn'+n]=kn;
  const up=new T.Group();up.position.set(sx*.7,.98,0);torso.add(up);M(G['up'+n],up,0,0,0);const fo=new T.Group();fo.position.set(0,-RIGLEN.La,0);up.add(fo);M(G['fo'+n],fo,0,0,0);o['up'+n]=up;o['fo'+n]=fo;}
 return o;}
const _v=[0,1,2,3,4,5].map(()=>new T.Vector3()),_q=[0,1].map(()=>new T.Quaternion()),_dn=new T.Vector3(0,-1,0);
function arm2(up,fo,S,Tg,pole){const{La,Lb}=RIGLEN,u=_v[0].copy(Tg).sub(S),d=Math.max(.25,Math.min(u.length(),La+Lb-.02));u.normalize();
 const a=(La*La-Lb*Lb+d*d)/(2*d),h=Math.sqrt(Math.max(0,La*La-a*a)),p=_v[1].copy(pole);p.addScaledVector(u,-p.dot(u)).normalize();
 const E=_v[2].copy(S).addScaledVector(u,a).addScaledVector(p,h),dU=_v[3].copy(E).sub(S).normalize(),H=_v[4].copy(S).addScaledVector(u,d),dL=_v[5].copy(H).sub(E).normalize();
 _q[0].setFromUnitVectors(_dn,dU);up.quaternion.copy(_q[0]);_q[1].setFromUnitVectors(_dn,dL);fo.quaternion.copy(_q[0]).invert().multiply(_q[1]);}
const wrapPi=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a;};
const _hs=[0,1,2,3,4].map(()=>new T.Vector3());
function rigPose(s,dt){const R=s.mesh.userData.rig,A=s.an,t=A.t,w=A.w,a=A.a,kick=Math.max(0,s.fireT)/.18,hit=Math.max(0,s.hitT)/.3,k=1-Math.exp(-14*dt),ph=A.ph,sw=Math.sin(ph)*w,idle=1-w,calm=1-a;
 let rel=0;if(a>.05&&s.aimYaw!==undefined)rel=Math.max(-1.2,Math.min(1.2,wrapPi(s.aimYaw-(s.face||0))));
 R.twist+=(rel*a-R.twist)*k;
 const P=R.pelvis,TO=R.torso;
 P.position.x=Math.sin(t*.45)*.04*idle;P.position.y=1.0-.03*a-Math.abs(Math.cos(ph))*.06*w+Math.sin(t*1.7)*.008*idle;P.rotation.y=sw*.14;P.rotation.z=Math.sin(t*.45)*.025*idle+Math.cos(ph)*.03*w;
 TO.rotation.y=R.twist-sw*.14+Math.sin(t*.31)*.05*calm*idle;TO.rotation.x=.07*w+.07*a-.07*kick-.32*hit+Math.sin(t*1.7)*.014;TO.rotation.z=-P.rotation.z*.8+hit*.15;
 let hy=Math.sin(t*.7)*Math.sin(t*.23)*.7*calm,hp=Math.sin(t*.5)*.04;
 if(a>.05&&s.aimYaw!==undefined){hy=hy*calm+Math.max(-.6,Math.min(.6,wrapPi(s.aimYaw-(s.face||0))-R.twist))*a;hp=hp*calm+(s.aimPit||0)*.5*a;}
 R.hy+=(hy-R.hy)*k;R.head.rotation.y=R.hy;R.head.rotation.x=hp-TO.rotation.x*.8-hit*.25;
 const G=R.gun,pit=Math.max(-.6,Math.min(.6,s.aimPit||0)),bob=Math.sin(t*1.3)*(.015*calm+.004)+Math.cos(ph*2)*.02*w;
 G.position.set(.1+(.3*calm)+Math.sin(t*.9)*.006,(.5+.5*a)+bob,.15+.1*calm-.13*kick);
 G.rotation.set((.75*calm+pit*a)-.1*kick+Math.sin(t*1.1)*.012,-.15*calm+Math.sin(t*.8)*.01,.0);G.updateMatrix();
 const Rt=_hs[0].set(0,-.16,.25).applyMatrix4(G.matrix),Lt=_hs[1].set(0,-.14,.45).applyMatrix4(G.matrix);
 arm2(R.upR,R.foR,_hs[2].set(.7,.98,0),Rt,_hs[4].set(.5,-1,-.3));arm2(R.upL,R.foL,_hs[3].set(-.7,.98,0),Lt,_hs[4].set(-.5,-1,-.3));
 for(const n of['L','R']){const ph2=ph+(n==='R'?Math.PI:0),sgn=n==='L'?1:-1,th=R['th'+n],kn=R['kn'+n],stand=.04*Math.sin(t*.45+(n==='L'?0:1.5))*idle;
  th.rotation.x=-Math.sin(ph2)*.75*w+stand-.12*a*(n==='L'?1:-1)*0;th.rotation.z=n==='L'?.03*a:-.03*a;
  kn.rotation.x=w*(.12+.9*Math.max(0,Math.cos(ph2)))+.06*a+(.05+.04*Math.sin(t*.45+(n==='L'?0:1.5)))*idle;}
 R.flash.visible=s.fireT>.11;}

function soldierModel(type,f){const d=soldierGeo(type,f),h=soldierGeoHi(type,f),g=new T.Group(),parts={};
 const b=new T.Mesh(h?h.body:d.body,vcMat);g.add(b);parts.body=b;
 for(const k of['legL','legR','armL','armR']){const m=new T.Mesh(h?h[k]:d[k],vcMat);m.position.set(d.pv[k][0],d.pv[k][1],d.pv[k][2]);g.add(m);parts[k]=m;}
 const fm=new T.Mesh(flashGeo,f==='e'?flashMatE:flashMatP);fm.visible=false;
 if(h&&f!=='e'&&type==='rocket'){fm.position.set(.55,1.62,2.6);fm.scale.setScalar(1.8);}else if(h&&f!=='e'&&type==='sniper')fm.position.set(.55,1.52,3.4);else if(type==='rocket'){fm.position.set(.5,2.25,1.25);fm.scale.setScalar(1.8);}else fm.position.set(.55,1.5,type==='sniper'?2.3:h?(f==='e'?1.7:2.3):1.85);
 b.add(fm);parts.flash=fm;
 if(h){const rg=(f==='p'||f==='r')?buildMarineRig(f,type):null;if(rg){g.add(rg.root);rg.root.visible=false;g.userData.rig=rg;}g.userData.lv=-1;
  g.userData.setLod=on=>{const lv=on===true?2:on===false?0:on;if(g.userData.lv===lv)return;g.userData.lv=lv;if(rg)rg.root.visible=lv===2;
   const S=lv===0?h.lite:h;for(const k of['body','legL','legR','armL','armR']){parts[k].visible=rg?lv<2:true;parts[k].geometry=S[k];}};}
 if(type==='rocket')g.scale.setScalar(1.12);g.userData.parts=parts;return g;}
function mortarModel(f){const g=new T.Group(),P=f!=='e',C=FAC[f];g.userData.wheels=[];
 const tg=new T.Group();
 if(P){const body=0x56604a;
  bx(g,.8,.9,4,0x2a2a2a,-1.5,.6,0);bx(g,.8,.9,4,0x2a2a2a,1.5,.6,0);
  for(const sx of[-1.5,1.5])for(const z of[-1.4,0,1.4])g.userData.wheels.push(cy(g,.42,.42,.9,0x444444,sx,.5,z,10,0,0,HP));
  bx(g,2.6,.8,3.6,body,0,1.3,0);bx(g,2.7,.15,3.7,C.col,0,1.0,0);bx(g,1.3,.6,1.3,0x3f4736,0,1.9,-1.3);bx(g,.3,.9,.3,0x888888,-1,2.1,-1.5);
  tg.position.set(0,1.9,.3);cy(tg,1,1.2,.5,body,0,0,0,12);bx(tg,1.2,.3,1.2,0x2b2f2a,0,.4,0);
  cy(tg,.34,.46,3.6,0x2b2f2a,0,1.3,.95,10,.7);cy(tg,.5,.5,.25,0x1c1c1c,0,2.9,1.65,10,.7);cy(tg,.6,.6,.3,C.col,0,.75,.4,10,.7);
 }else{
  sp(g,1.5,0x6a3aa0,0,1.7,0,1.3,.8,1.5);
  for(const sx of[-1,1])for(const z of[-1.2,1.2]){bx(g,.3,1.7,.3,0x3a1c5a,sx*1.7,.85,z,0,0,sx*.4);bx(g,.3,.5,.3,0x24143a,sx*2.2,.2,z);}
  cn(g,.4,1,C.col,0,2.6,-1.3,5);
  tg.position.set(0,2.4,.3);sp(tg,.75,0x7a4cb0,0,0,0);cy(tg,.26,.56,3.4,0x2a1a40,0,1.3,.9,8,.7);gl(tg,new T.SphereGeometry(.42,8,6),0x6dffb0,0,2.8,1.65);}
 g.add(tg);g.userData.turret=tg;
 if(f==='e')vaeUnit('mortar',g,tg);
 if(f!=='e'){const RB=f==='r',plate=RB?0x5b4632:0x3b4046,dk=RB?0x2a211a:0x1f2224,olive=RB?0x6a4a30:0x4a5a30,steel=RB?0x7a6a58:0x6a7076,col=C.col,H=[],U=[];
  for(const sx of[-1,1]){H.push(SB(.12,.6,3.9,plate,sx*2.05,1.0,0,HK),SB(.13,.15,3.9,col,sx*2.06,1.2,0),DD(SB(.2,.2,.9,dk,sx*1.5,.9,-2.2)),SB(.7,.08,.7,steel,sx*1.5,.4,-2.3),
    DD(SC(.16,.16,.9,steel,sx*1.0,1.8,-1.3,8,{rx:HP})),DD(SC(.16,.16,.9,steel,sx*1.0,2.1,-1.3,8,{rx:HP})),DD(SB(.3,.15,.1,0xfff0c0,sx*.9,1.45,1.82)),DD(SB(.5,.3,.05,dk,sx*1.7,.5,1.8)));
   U.push(DD(SC(.09,.09,2.0,steel,sx*.5,1.53-1.9+.0,1.14-.3,6,{rx:.7})),DD(SC(.35,.35,.1,dk,sx*.62,.55,.1,10,{rz:HP})));}
  H.push(SB(2.4,.9,.12,plate,0,.7,-2.2,{rx:.3,k:1}),SB(2.7,.5,.1,plate,0,1.2,1.85,{rx:-.2,k:1}),DD(SB(.7,.12,.06,0x2a3a40,0,2.0,-.62)),DD(SC(.02,.02,2,dk,-1,3.5,-1.5,4)),DD(SB(1.0,.06,1.0,steel,0,2.22,-1.3)));
  U.push(SC(.42,.42,.18,steel,0,1.3+1.37-1.9,.95+1.16-.3,10,{rx:.7}),DD(SB(1.0,.3,.6,olive,0,.55,-.6)),SB(.6,.12,.6,col,0,.45,.9));
  if(RB){const sheet=0x8a6a44;H.push(SB(1.0,.07,.8,sheet,-.7,1.74,-.4,{rx:.1,k:1}),DD(SC(.42,.42,.22,dk,-.3,1.95,-.6,10,{rx:HP})),SB(.9,.07,.9,0x6a4a30,.8,1.74,.6,{rx:-.1,k:1}));}
  hiDetail(g,H,g);hiDetail(g,U,tg);kPal=0;}
 return g;}
function gunshipModel(f){const g=new T.Group(),P=f!=='e',C=FAC[f];g.userData.rotors=[];
 if(P){const body=0x56604a,dk=0x2b2f2a;
  bx(g,1.8,1.3,4.6,body,0,0,0);cn(g,.9,1.8,body,0,-.1,3.1,6,HP);sp(g,.8,0x7fd0ff,0,.55,1.2,1,.6,1.6);
  bx(g,6.4,.18,1.6,0x3f4736,0,.1,-.4);bx(g,1.9,.1,3,C.col,0,.67,-.2);
  for(const sx of[-1,1]){bx(g,.9,.8,1.8,body,sx*3.1,.15,-.4);const r=cy(g,.95,.95,.08,0xb0b0b0,sx*3.1,.65,-.4,12);r.userData.sp=34;g.userData.rotors.push(r);bx(g,.1,.1,1.9,0x444444,sx*3.1,.7,-.4);bx(g,.4,.4,1.2,dk,sx*1.3,-.5,1.1);cy(g,.1,.1,1.6,0x222222,sx*1.3,-.5,2.1,6,HP);}
  bx(g,.15,1.3,1.1,body,0,.9,-2.3);bx(g,2.2,.15,.9,0x3f4736,0,.3,-2.3);bx(g,.4,.4,1,dk,0,-.8,1.6);cy(g,.1,.1,1.8,0x222222,0,-.8,2.6,6,HP);
 }else{
  sp(g,2,0x6a3aa0,0,0,0,1.5,.35,2.1);
  for(const sx of[-1,1]){cn(g,.9,3.2,0x4b2370,sx*2.9,0,-.5,4,0,0,-sx*HP);cn(g,.25,2.2,0x7a4cb0,sx*.8,-.1,2.9,5,HP);bx(g,.3,.15,1,C.col,sx*1.6,.4,-.4);}
  gl(g,new T.SphereGeometry(.55,8,6),0x33f0ff,0,.3,.9);
  const rg=gl(g,new T.TorusGeometry(1.1,.14,6,16),0x6dffb0,0,-.35,0,HP);rg.userData.sp=12;g.userData.rotors.push(rg);}
 if(f!=='e')ironAir('gunship',g,null,f);if(f==='e')vaeUnit('gunship',g);return g;}
function retint(g){g.traverse(o=>{const m=o.material;if(!m||!m.isMeshStandardMaterial||m.userData.paint||m.vertexColors||m.emissiveIntensity>0&&m.emissive.getHex())return;const c=m.color,r=c.r*255,gr=c.g*255,b=c.b*255;
  if(gr>=r&&gr>b+5){o.material=mat(((Math.min(255,r*1.5+10)|0)<<16)|((Math.min(255,gr*1.08)|0)<<8)|(b*.75|0));}});return g;}
const GLBMOD={};
const unitModel0=(t,f)=>GLBMOD[t]?adaptGLB(GLBMOD[t],f):VEHS[t]?VEHS[t](f):t==='hog'?hogModel(f):t==='tank'?tankModel(f):t==='mortar'?mortarModel(f):t==='gunship'?gunshipModel(f):infModel(t,f);
const unitModel=(t,f)=>f==='r'&&!VEHS[t]?retint(unitModel0(t,f)):unitModel0(t,f);

function bldModel(type,f){
 const g=new T.Group(),P=f!=='e',C=FAC[f];
 const arm=P?0x56604a:0x6a3aa0,dk=P?0x2b2f2a:0x24143a,glw=P?0x8fe3ff:0x6dffb0;
 if(type==='base'){
  cy(g,8.2,8.8,.6,dk,0,.3,0,P?12:8);
  if(P){bx(g,7,5,7,arm,0,3.1,0);bx(g,5,2.4,5,0x3f4736,0,6.8,0);cy(g,1.6,2.4,.8,C.col,0,8.4,0,8);
   for(const[x,z]of[[-3.6,-3.6],[3.6,-3.6],[-3.6,3.6],[3.6,3.6]])bx(g,1,5.6,1,dk,x,3.2,z);
   for(const s of[-1,1]){bx(g,5.4,.35,.1,glw,0,3.8,s*3.55);bx(g,.1,.35,5.4,glw,s*3.55,3.8,0);}
   cy(g,.12,.12,3.5,0x888888,2,9.8,2,6);sp(g,.3,C.col,2,11.6,2);bx(g,.2,3,1.8,C.col,-3.7,5.6,0);bx(g,3,.4,.3,0x222222,0,5.8,3.6);}
  else{cn(g,3.4,11,arm,0,6,0,6);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;cn(g,1,5.5,0x7a4cb0,Math.cos(a)*5,3.2,Math.sin(a)*5,5,Math.sin(a)*.25,0,-Math.cos(a)*.25);}
   gl(g,new T.TorusGeometry(4.2,.25,6,20),glw,0,3.6,0,HP);gl(g,new T.OctahedronGeometry(1.2),0x33f0ff,0,11.8,0);}
 }else if(type==='reactor'){
  cy(g,3.2,3.5,.5,dk,0,.25,0,12);
  if(P){cy(g,1.5,1.7,4,arm,0,2.4,0,10);gl(g,new T.CylinderGeometry(.9,.9,4.4,10),glw,0,2.6,0);
   for(let i=0;i<4;i++){const a=i*HP;bx(g,.5,3,.9,C.col,Math.cos(a)*1.9,2,Math.sin(a)*1.9,0,-a,0);}
   gl(g,new T.TorusGeometry(1.9,.14,6,16),glw,0,4.4,0,HP);}
  else{gl(g,new T.OctahedronGeometry(1.7),glw,0,3.4,0);for(let i=0;i<3;i++){const a=i*2.1;cn(g,.5,3,0x7a4cb0,Math.cos(a)*2.3,1.5,Math.sin(a)*2.3,5);}}
 }else if(type==='supply'){
  bx(g,7,.4,7,dk,0,.2,0);
  if(P){bx(g,2,1.6,2,0x6b6f55,-1.8,1.2,-1.5);bx(g,2,1.6,2,0x6b6f55,1.6,1.2,-1.2);bx(g,2.2,1.6,1.8,0x4a5240,-.4,1.2,1.7);
   bx(g,2.05,.3,2.05,C.col,-1.8,2.1,-1.5);bx(g,2.05,.3,2.05,C.col,1.6,2.1,-1.2);
   cy(g,.12,.12,3,0x888888,2.4,2,2.2,6);cn(g,1,.8,0xcccccc,2.4,3.8,2.2,10,Math.PI);}
  else{for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.4;sp(g,.9,0x7a4cb0,Math.cos(a)*2.2,1.4,Math.sin(a)*2.2);}gl(g,new T.SphereGeometry(1.1,10,8),glw,0,2.2,0);cn(g,.7,2,C.col,0,.9,0,5);}
 }else if(type==='barracks'){
  if(P){bx(g,8,3.2,6,arm,0,1.8,0);bx(g,8.5,.4,6.5,dk,0,3.6,0);bx(g,2.6,2.4,.2,dk,0,1.4,3.05);bx(g,8.05,.4,6.05,C.col,0,2.7,0);
   cy(g,.1,.1,3,0x888888,-3.6,5,-2.6,6);bx(g,1.6,1,.1,C.col,-2.8,6,-2.6);}
  else{sp(g,4,arm,0,0,0,1.1,.8,.9);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;cn(g,.5,2.4,0x7a4cb0,Math.cos(a)*3.6,2.6,Math.sin(a)*3,5,Math.sin(a)*.5,0,-Math.cos(a)*.5);}gl(g,new T.SphereGeometry(1,8,6),glw,0,.8,3.2);}
 }else if(type==='airpad'){
  if(P){bx(g,10,.5,10,dk,0,.25,0);bx(g,.6,.06,4.4,0xdddddd,-1.4,.55,0);bx(g,.6,.06,4.4,0xdddddd,1.4,.55,0);bx(g,2.8,.06,.6,0xdddddd,0,.55,0);
   bx(g,2,5,2,arm,-3.6,3,-3.6);bx(g,3,1.3,3,dk,-3.6,6,-3.6);bx(g,3.05,.5,3.05,glw,-3.6,6.1,-3.6);bx(g,3.2,.3,3.2,C.col,-3.6,6.8,-3.6);cy(g,.1,.1,2.5,0x888888,-3.6,8.3,-3.6,6);sp(g,.3,C.col,-3.6,9.6,-3.6);
   for(const[x,z]of[[4.5,4.5],[-4.5,4.5],[4.5,-4.5]]){cy(g,.12,.12,1.2,0x888888,x,1.1,z,6);sp(g,.25,0xffd36b,x,1.8,z);}}
  else{cy(g,5,5.4,.6,dk,0,.3,0,8);gl(g,new T.TorusGeometry(3.6,.2,6,24),glw,0,.8,0,HP);gl(g,new T.CylinderGeometry(2.4,2.4,.1,16),glw,0,.65,0);
   for(const[x,z]of[[3.4,3.4],[-3.4,3.4],[3.4,-3.4],[-3.4,-3.4]])cn(g,.5,4.2,0x7a4cb0,x,2.4,z,5);cn(g,.7,3,C.col,-3.6,1.8,-3.6,5);}
 }else{
  if(P){bx(g,10,4,8,arm,0,2.2,0);bx(g,10.4,.5,8.4,dk,0,4.4,0);bx(g,5.5,3.2,.2,dk,0,1.8,4.05);bx(g,10.05,.5,8.05,C.col,0,3.3,0);
   cy(g,.4,.4,2.4,0x555555,3.6,5.8,-2.5,8);cy(g,.4,.4,2,0x555555,2.6,5.6,-2.5,8);}
  else{cy(g,5,5.6,3.6,arm,0,1.8,0,8);cn(g,5,3,0x7a4cb0,0,5.1,0,8);gl(g,new T.BoxGeometry(3.4,2.4,.2),glw,0,1.4,4.9);for(let i=0;i<4;i++){const a=i*HP+.7;cn(g,.5,3,C.col,Math.cos(a)*5,4,Math.sin(a)*5,5);}}
 }
 if(f==='p')ironBld(type,g,C);
 return g;}

