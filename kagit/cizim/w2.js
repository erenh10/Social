// "Photocopied 30 times": sheets of paper as places, the copier, the shredder, the school.
const SWD=1700,SHT=2000,TX0=-850,TY0=-1480,GR='#b9b9b7',LK='#8fb0ea';
const on=(ctx,f)=>{const a=g;g=ctx;try{f()}finally{g=a}};
const C2=(x,y,z)=>{VW={x,n:-y/LH,z};g.setTransform(z,0,0,z,W/2-x*z,H/2-y*z)};
const Cm=(a,b,k)=>C2(mx(a[0],b[0],k),mx(a[1],b[1],k),a[2]*(b[2]/a[2])**k);
const scr2=(P,col,ang=.7,gap=30,lw=30,seed=1,a=.9)=>{const o=mk(SWD,SHT,x=>{x.translate(-TX0,-TY0);x.beginPath();P.forEach((q_,i)=>i?x.lineTo(...q_):x.moveTo(...q_));x.clip();x.save();const cx=P.reduce((s,q_)=>s+q_[0],0)/P.length,cy=P.reduce((s,q_)=>s+q_[1],0)/P.length;x.translate(cx,cy);x.rotate(ang);x.strokeStyle=col;x.lineWidth=lw;x.lineCap=x.lineJoin='round';const R=Math.max(...P.map(q_=>Math.hypot(q_[0]-cx,q_[1]-cy)))+40;x.beginPath();let i=0;for(let y=-R;y<R;y+=gap){x.lineTo(i%2?-R:R,y+(rnd(i+seed)-.5)*gap*.8);i++;x.lineTo(i%2?-R:R,y+gap*.4+(rnd(i+seed+7)-.5)*gap*.6)}x.stroke();x.restore();x.globalCompositeOperation='destination-out';const X=P.map(q_=>q_[0]),Y=P.map(q_=>q_[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),N=Math.min(9000,(x1-x0)*(y1-y0)/260);for(let k=0;k<N;k++){x.fillStyle=`rgba(0,0,0,${.3+rnd(k)*.6})`;x.fillRect(mx(x0,x1,rnd(k+1.3+seed)),mx(y0,y1,rnd(k+2.7+seed)),2+rnd(k+4)*6,2+rnd(k+6)*3)}});fade(a,()=>g.drawImage(o,TX0,TY0))};
const BX=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],ALL=BX(TX0,TY0,SWD,SHT);
// ---- house on a sheet, at hx, hs scale
const HX=250,HS=1.2,hp=([x,y])=>[HX+x*HS,y*HS],WALL=BX(-340,-310,680,310).map(hp),ROOF=[[-400,-300],[0,-480],[400,-300]].map(hp),DOOR=BX(-235,-230,140,230).map(hp),WIN=BX(70,-225,170,130).map(hp),CHI=[[190,-392],[190,-500],[260,-500],[260,-360]].map(hp);
const hline=(w=11,col=INK)=>{ln([...CHI],w*.8,1,col);ln([...ROOF,ROOF[0]],w,1,col);ln([...WALL,WALL[0]],w,1,col);ln([...DOOR,DOOR[0]],w*.8,1,col);ln([...WIN,WIN[0]],w*.8,1,col);const a=hp([155,-225]),b=hp([155,-95]),d=hp([70,-160]),e=hp([240,-160]);ln([a,b],w*.6,1,col);ln([d,e],w*.6,1,col);fill(arc(...hp([-118,-112]),7),col)};
const foldl=(a=.5)=>{g.save();g.globalAlpha*=a;for(const P of[[[-340,-310],[340,0]],[[340,-310],[-340,0]],[[0,-480],[0,0]]]){const Q=P.map(hp);ln(Q,6,1,'#777');ln(Q.map(([u,v])=>[u+5,v+5]),4,1,'#fff')}g.restore()};
const pageLines=(col,mcol)=>{g.lineWidth=5;g.strokeStyle=col;for(let y=-1300;y<=500;y+=200){g.beginPath();for(let x=TX0;x<=TX0+SWD;x+=34)g.lineTo(x,y+(y==-100?0:1)*(y>-50||y<-150?Math.sin(x/260+y/500)*22*(y==0?0:1):0));g.stroke()}g.strokeStyle=mcol;g.beginPath();g.moveTo(-730,TY0);g.lineTo(-730,TY0+SHT);g.stroke()};
const graySun=mk(900,900,x=>{x.filter='grayscale(1) brightness(1.06)';x.drawImage(crayC,0,0)});
const wordsOn=(k)=>{hand('HELP',-650,-1000,230,k?'#3a3a3c':'#3a4256',-.04);hand('sorry about the window',-660,-830,98,k?'#77777a':PEN,.012)};
const sky=(col,s,a=.75)=>scr2(BX(TX0,TY0,SWD,1480),col,.6,34,34,s,a),grd=(col,s)=>scr2(BX(TX0,0,SWD,520),col,-.15,30,32,s,.8);
const COLR={
1:()=>{scr2(ALL,'#8f55c9',.7,30,36,1,.92);scr2(ALL,'#6f35ad',-.5,90,26,5,.5)},
2:()=>{scr2(ALL,'#3f8fe0',.1,30,36,2,.9);scr2(ALL,'#1f62b8',-.25,110,24,6,.5)},
3:()=>{sky('#ffd98a',3);grd('#b06a3a',4);scr2(ROOF,'#d8322d',.4,20,22,2)},
4:()=>{grd('#5fb84a',4);scr2(WALL,'#bfe3a0',.5,24,26,2)},
5:()=>{['#e8453c','#f59a23','#ffd93b','#4bb84f','#3f7fe0','#8a4fc0'].forEach((q_,i)=>scr2(BX(TX0,TY0+i*250,SWD,250),q_,.08,30,34,i,.75))},
6:()=>{},7:()=>{scr2(WALL,'#f59a23',.5,24,26,2);scr2(ROOF,'#c8322d',.3,20,22,3);sky('#bfe3ff',8,.6)},8:()=>{sky('#ffb3cf',8);grd('#e87aa5',2);scr2(WALL,'#fff',.4)},
9:()=>{scr2(WALL,'#c98a4a',.5,24,26,2);scr2(ROOF,'#7a4a24',.3,20,22,3);grd('#c7a36a',2)},
10:()=>{for(let i=0;i<60;i++)fill(arc(TX0+60+rnd(i)*1580,TY0+60+rnd(i+80)*1880,26+rnd(i+9)*26),['#e8453c','#3f7fe0','#ffd93b','#4bb84f'][i%4],.75)},
11:()=>{sky('#2b3f86',3,.9);grd('#27305c',4);scr2(WALL,'#ffd93b',.5,24,26,2);scr2(ROOF,'#e8453c',.3,20,22,3);for(let i=0;i<26;i++){const x=TX0+80+rnd(i)*1500,y=TY0+60+rnd(i+30)*1000;for(let j=0;j<3;j++){const a=j*PI/3;g.strokeStyle='#ffe27a';g.lineWidth=9;g.beginPath();g.moveTo(x-22*Math.cos(a),y-22*Math.sin(a));g.lineTo(x+22*Math.cos(a),y+22*Math.sin(a));g.stroke()}}},
17:()=>{},22:()=>{},
29:()=>{sky('#ff9a5a',3,.8);grd('#8a4f7a',2);scr2(ROOF,'#5a3a86',.3,20,22,3);scr2(WALL,'#ffe0a0',.4,24,26,3);hand('by BEN',430,430,110,'#c8322d',-.05)}};
const PALS=['#8fd0f5','#ffe08a','#b9e39a','#f7b0c4','#c7b2ee','#ffc48a','#9fe0d4'],PAL2=['#e8453c','#3f7fe0','#4bb84f','#f59a23','#8a4fc0','#c98a4a','#e0569a'];
const autoCol=n=>()=>{sky(PALS[n%7],n,.7);grd(PAL2[(n*3+2)%7],n+1);scr2(WALL,PALS[(n*2+1)%7],.5,24,26,n);scr2(ROOF,PAL2[(n+1)%7],.3,20,22,n+2)};
const PGC={};
// kind: o = the original, c = plain copy, k = coloured copy, b = blank
let pageImg=(n,kind,small)=>{const id=(kind=='k'?n:'')+kind+(small?'s':'');return PGC[id]||(PGC[id]=small?mk(425,500,x=>{x.imageSmoothingQuality='high';const b=mk(SWD,SHT,y=>{y.drawImage(pageImg(n,kind),0,0);on(y,()=>{y.translate(-TX0,-TY0);if(kind!='b')hline(13,'#2b2b2e')})});x.drawImage(b,0,0,425,500)}):mk(SWD,SHT,x=>on(x,()=>{x.translate(-TX0,-TY0);const o=kind=='o';const G=x.createLinearGradient(TX0,TY0,TX0+SWD,TY0+SHT);G.addColorStop(0,o?'#fdf9ec':'#fcfcfb');G.addColorStop(1,o?'#efe3c4':'#ededeb');x.fillStyle=G;x.fillRect(TX0,TY0,SWD,SHT);if(kind=='b')return;
 pageLines(o?'rgba(74,128,205,.5)':'rgba(120,122,126,.42)',o?'rgba(225,80,85,.5)':'rgba(120,122,126,.4)');
 if(kind=='l')return;
 if(kind=='k'){if(n!=17&&n!=6&&n!=22){fill(WALL,'#fbfbfa');fill(ROOF,'#d9d9d7')}(COLR[n]||autoCol(n))()}
 if(o||kind=='c'||[6,17,22].includes(n)){fill(CHI,o?'#e0b030':'#c4c4c2');fill(WALL,o?'#ffe06a':'#e3e3e1');fill(ROOF,o?'#ffcb28':'#c9c9c7');fill(DOOR,o?'#d9a01c':'#a9a9a7');fill(WIN,o?'#cfe6f4':'#f0f0ee');if(o)scr2(WALL,WAX,1.2,34,14,3,.6)}
 else{fill(DOOR,'#a9724a',.8);fill(WIN,'#d9f0ff',.9)}foldl(o?.55:.35);
 g.save();g.translate(480,-1110);g.scale(.62,.62);g.drawImage(o?crayC:graySun,-450,-450);g.restore();if(kind=='k'&&![6,17,22].includes(n))scr2(arc(480,-1110,120,0,6.28,20),'#ffd21c',.5,20,22,n,.85);
 wordsOn(!o);if(!o){for(let i=0;i<240;i++){x.fillStyle=`rgba(30,30,32,${.1+rnd(i)*.3})`;x.fillRect(TX0+rnd(i+2)*SWD,TY0+rnd(i+5)*SHT,2+rnd(i+7)*3,2+rnd(i+8)*3)}}
 })))};
let sheet=(n,X=0,Y=0,o={})=>{const v=vis();if(X+TX0>v.x1+80||X-TX0<v.x0-80||Y+TY0>v.y1+80||Y+TY0+SHT<v.y0-80)return false;const k=o.kind||'c',small=VW.z<.34;if(o.sh!==0){g.fillStyle='rgba(20,14,8,.28)';g.fillRect(X+TX0+22,Y+TY0+26,SWD,SHT)}g.drawImage(pageImg(n,k,small),X+TX0,Y+TY0,SWD,SHT);if(!small&&k=='l')ln([[X+TX0+8,Y],[X-TX0-8,Y]],7,1,'rgba(90,92,98,.6)');if(!small&&k!='b'&&k!='l'){at(X,Y,1,()=>{ln([[TX0+8,0],[-TX0-8,0]],7,1,k=='o'?'rgba(74,128,205,.7)':'rgba(90,92,98,.6)');hline(11,INK)})}return true};
// ---- Stan with extras. y = feet
const ST=(x,y,o={},s=.86)=>{const r=man(x,y,s,o),f=o.flip?-1:1,lx=q_=>x+q_*s*f,X=lx(r.C[0]),Y=y+(r.C[1]-50)*s;for(let i=-1;i<2;i++)ln(curve([X+i*15*s,Y+4*s],[X+i*20*s,Y-22*s],[X+i*34*s,Y-34*s]),(o.hcol?13:7)*s,1,o.hcol||INK);
 if(o.mus)for(const e of[-1,1])ln(sp([[X+(o.lk?o.lk[0]*16:0)*s*f,Y+60*s],[X+(o.lk?o.lk[0]*16:0)*s*f+e*22*s,Y+57*s],[X+(o.lk?o.lk[0]*16:0)*s*f+e*40*s,Y+76*s]],false),15*s,1,'#6b3f1f');
 if(o.shoe!=null){const q_=o.f[o.shoe||0],P=[[q_[0]-16,q_[1]-22],[q_[0]+10,q_[1]-22],[q_[0]+38,q_[1]-6],[q_[0]+38,q_[1]+5],[q_[0]-16,q_[1]+5]].map(([a,b])=>[lx(a),y+b*s]);shape(P,'#2f6fe0',7*s)}
 return{X,Y,r}};
const cape=(x,y,s,t,f=1)=>at(x,y,[s*f,s],()=>{const w=Math.sin(t*9)*14;shape(sp([[6,-272],[-40,-270],[-150,-170+w],[-210,-60-w],[-90,-70+w],[-20,-120]]),'#d8322d',9)});
const sword=(x,y,s,r=0)=>at(x,y,s,()=>{shape([[-9,0],[9,0],[8,-170],[0,-200],[-8,-170]],'#c9d2da',7);ln([[-34,0],[34,0]],14,1,'#a87a1c');ln([[0,0],[0,40]],14,1,'#6b3f1f')},r);
const DG=(x,y,o={},s=.86)=>dog(x,0,{y0:y,...o},s),GD={col:GR,paw:'#fafafa'},RD={paw:'#fffdf4'};
const eyes2=(x,y,s,t,ph=0)=>{const b=((t*.4+ph)%1)>.94?.1:1;for(const e of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(x+e*24*s,y,17*s,22*s*b,0,0,7);g.fill();g.fillStyle='#0a0f16';g.beginPath();g.arc(x+e*24*s+4*s,y-3*s,8*s*b,0,7);g.fill()}};
const say=(x,y,s,k,z=70,tail=[-60,110],col=INK)=>{const w=Math.max(120,s.length*z*.36+60);bubble(x,y,w,z*1.15,k,tail,()=>txt(s,0,4,z,col,9,0,1e9,{bare:1}))};
const crease=(k=1,seed=3)=>{g.save();g.beginPath();g.rect(TX0,TY0,SWD,SHT);g.clip();for(let i=0;i<20;i++){const x=TX0+i*90+(rnd(i+seed)-.5)*30,d=(rnd(i+seed+4)-.5)*70,G=g.createLinearGradient(x-45,0,x+50,0);G.addColorStop(0,'rgba(60,55,50,0)');G.addColorStop(.48,`rgba(60,55,50,${.24*k})`);G.addColorStop(.52,`rgba(255,255,255,${.75*k})`);G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.beginPath();g.moveTo(x-50,TY0);g.lineTo(x+50,TY0);g.lineTo(x+50+d,520);g.lineTo(x-50+d,520);g.fill()}for(let i=0;i<9;i++){const a=[TX0+rnd(i+seed*2)*SWD,TY0+rnd(i+11)*SHT],b=[a[0]+(rnd(i+5)-.5)*900,a[1]+(rnd(i+6)-.5)*500];g.strokeStyle=`rgba(90,85,80,${.35*k})`;g.lineWidth=5;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.strokeStyle=`rgba(255,255,255,${.8*k})`;g.beginPath();g.moveTo(a[0]+4,a[1]+5);g.lineTo(b[0]+4,b[1]+5);g.stroke()}g.restore()};
// ---- backgrounds
let bgWood=()=>{g.save();reset();g.drawImage(wood,0,0);g.restore()};
const grad=(a,b,y0=0,y1=H)=>{g.save();reset();const G=g.createLinearGradient(0,y0,0,y1);G.addColorStop(0,a);G.addColorStop(1,b);g.fillStyle=G;g.fillRect(0,0,W,H);g.restore()};
const tint=(col,a,op='multiply')=>{g.save();reset();g.globalCompositeOperation=op;g.globalAlpha=cl(a);g.fillStyle=col;g.fillRect(0,0,W,H);g.restore()};
let copyRoom=(o={})=>{const G=g.createLinearGradient(0,0,0,860);G.addColorStop(0,'#7fa3a6');G.addColorStop(1,'#a9c4c2');g.fillStyle=G;g.fillRect(-600,-500,3200,1360);g.fillStyle='#8a7a68';g.fillRect(-600,860,3200,700);g.fillStyle='#6f6152';g.fillRect(-600,860,3200,14);g.fillStyle='#e8e2d2';g.fillRect(-600,836,3200,26);
 at(960,150,1,()=>{rr(-250,-92,500,176,8,'#fffbe8');g.strokeStyle='#d8322d';g.lineWidth=9;g.strokeRect(-238,-80,476,152);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#d8322d';g.font='44px Lil';g.fillText('DID YOU TAKE',0,-34);g.fillText('YOUR ORIGINAL?',0,26)});};
// copier, origin = middle of the foot, 820 wide, bed at y -520
let copier=(x,y,s,o={})=>at(x,y,s,()=>{const{lid=0,beam,num,red,ajar=0,t=0,out=0,side=0,front=0,page}=o;g.fillStyle='rgba(20,20,20,.25)';g.beginPath();g.ellipse(0,4,470,26,0,0,7);g.fill();
 // lid (behind when open)
 const h=lid*330;if(lid>.02){flat([[-380,-540],[380,-540],[400,-548-h],[-400,-548-h]],'#d5dade');flat([[-340,-560],[340,-560],[356,-560-h*.88],[-356,-560-h*.88]],'#f6f7f8');rr(-300,-600-h,600,60,14,'#b9c0c6')}
 // body
 rr(-410,-520,820,510,22,'#dfe3e6');rr(-410,-520,820,60,18,'#c6ccd2');rr(-380,-340,760,8,3,'#aeb5bc');
 rr(-370,-300,740,120,12,'#cfd5da');rr(-370,-165,740,120,12,'#cfd5da');for(const Y of[-250,-115])rr(-90,Y,180,26,12,'#9aa2aa');
 if(ajar){rr(-370,-300,740,120,12,'#30343a');rr(-370,-282+ajar*4,740,110,12,'#cfd5da');rr(-90,-236+ajar*4,180,26,12,'#9aa2aa');flat([[-400-60*ajar,-296],[-200,-296],[-200,-284],[-400-60*ajar,-284]],'#fff')}
 if(front){rr(-370,-450,740,140,12,'#24282e');for(let i=0;i<3;i++){g.fillStyle='#59616b';g.beginPath();g.arc(-220+i*220,-380,46,0,7);g.fill();g.fillStyle='#aab2bc';g.beginPath();g.arc(-220+i*220,-380,17,0,7);g.fill()}}
 // glass top, foreshortened
 if(lid>.02){flat([[-390,-520],[390,-520],[380,-548],[-380,-548]],'#22323a');if(page){flat([[-190,-523],[190,-523],[184,-545],[-184,-545]],'#fff3cf');}}
 else{rr(-405,-590,810,66,20,'#d5dade');rr(-300,-648,600,64,20,'#c0c7cd');flat([[-250,-648],[130,-648],[190,-716],[-210,-716]],'#aab2ba');rr(-190,-640,330,9,4,'#3a4046');if(o.feed!=null&&o.feed<1)flat([[-190,-646+o.feed*30],[110,-646+o.feed*30],[166,-760+o.feed*110],[-150,-760+o.feed*110]],'#ffffff')}
 if(beam!=null){const X=mx(-380,380,beam);g.save();g.globalCompositeOperation='lighter';glow(X,-522,330,'190,255,210',.95);g.fillStyle='rgba(235,255,240,.95)';g.fillRect(-396,-528,792,9);g.fillRect(X-50,-532,100,16);g.restore()}
 // panel
 flat([[250,-512],[404,-512],[404,-440],[250,-440]],'#3a4048',8);rr(262,-504,82,56,6,red?'#4a1210':'#123a2a');g.font='46px Lil';g.textAlign='center';g.textBaseline='middle';g.fillStyle=red?'#ff5a4a':'#7dffb0';g.fillText(red?'!!':String(num??0),303,-474);g.fillStyle=o.press?'#1f8a3a':'#39c55c';g.beginPath();g.arc(378,-476,17,0,7);g.fill();if(red){const b=.5+.5*Math.sin(t*9);g.fillStyle='#ff3a2a';g.beginPath();g.arc(330,-560,20,0,7);g.fill();glow(330,-560,300,'255,60,40',.8*b)}
 // output tray
 flat([[-410,-440],[-600,-400],[-600,-380],[-410,-410]],'#b9c0c6',4);for(let i=0;i<Math.min(30,out);i++)flat([[-424,-446-i*2.4],[-590,-406-i*2.4],[-590,-402-i*2.4],[-424,-442-i*2.4]],i%2?'#fff':'#dcdcda')});
let shredder=(x,y,s,o={})=>at(x,y,s,()=>{const{on_=0,t=0,lev=.5}=o;g.fillStyle='rgba(20,20,20,.25)';g.beginPath();g.ellipse(0,4,190,20,0,0,7);g.fill();rr(-170,-330,340,330,18,'#4a525c');rr(-130,-270,260,230,10,'#1f242a');g.save();g.beginPath();g.rect(-126,-266,252,222);g.clip();for(let i=0;i<70*lev;i++){const X=-120+rnd(i)*240,Y=-44-rnd(i+9)*190*lev;g.strokeStyle=['#fff','#e8e8e6','#d5d5d2','#cfe0f5'][i%4];g.lineWidth=7;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+(rnd(i+3)-.5)*90,Y-30,X+(rnd(i+4)-.5)*110,Y+30);g.stroke()}g.restore();rr(-190,-410,380,92,20,'#5d6671');rr(-140,-404,280,18,6,'#111');for(let i=0;i<16;i++){const k=on_?Math.sin(t*40+i*2)*4:0;flat([[-134+i*17,-404],[-122+i*17,-404],[-128+i*17,-391+k]],'#c3cbd4')}rr(108,-372,56,34,8,'#22262c');rr(on_?136:112,-368,24,26,6,on_?'#39c55c':'#d8322d');g.font='34px Lil';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('SHREDDER',-28,-354)});
const TE={bun:1,HR:'#8a8f98',PJ:'#7a4f8f',SK:'#d9a27a'},MI={PJ:'#e8a23c'};
let board=(o={})=>{g.fillStyle='#d9cfb8';g.fillRect(-300,-300,2600,1700);rr(190,60,1540,520,10,'#8a5f38');rr(214,84,1492,472,6,'#2f5a48');g.globalAlpha=.8;hand('MONDAY',260,170,64,'#e9f2ea');hand(o.txt||'7 x 8 = 56',1280,180,70,'#e9f2ea');g.globalAlpha=1};
let table2=(y=820)=>{g.fillStyle='#b97b45';g.fillRect(-300,y,2600,900);g.fillStyle='#d29a62';g.fillRect(-300,y,2600,16)};
// a sheet held in the real world: w = width on screen
let mini=(kind,n,x,y,w,r=0,o={})=>at(x,y,w/SWD,()=>{if(!REAL){g.fillStyle='rgba(20,14,8,.3)';g.fillRect(TX0+30,TY0+40+480,SWD,SHT)}g.translate(0,480);g.drawImage(pageImg(n,kind,w<430),TX0,TY0,SWD,SHT);const z=VW;if(w>=430)hline(13,'#2b2b2e');if(o.who!==0){const f=INK;INK='#2b2b2e';if(kind=='o'){ST(-430,0,stand(0),1.15);DG(-150,0,{...RD,t:o.t||0},.95)}else if(kind!='b'){ST(-430,0,stand(0),1.15);DG(-150,0,{...GD,t:o.t||0},.95)}INK=f}o.f&&o.f();VW=z},r);
// giant eraser and crayon, seen from the page
let eraser=(x,y,s,r=0)=>at(x,y,s,()=>{g.fillStyle='rgba(20,14,8,.25)';g.fillRect(-380,-300,800,330);shape([[-400,-330],[300,-330],[400,-230],[400,0],[-400,0]],'#f08aa0',13);fill([[-392,-322],[296,-322],[380,-240],[-392,-240]],'#ffb3c2');fill(BX(-394,-40,788,34),'#cf6a82');shape(BX(-240,-333,330,336),'#4a78c8',11);txt('ERASER',-75,-165,84,'#fff',9,0,1e9,{bare:1})},r);
const crumb2=(x,y,t,n=12)=>{for(let i=0;i<n;i++){const e=(t*1.6+rnd(i))%1;at(x+(rnd(i+3)-.5)*260+(rnd(i+5)-.5)*e*120,y-20+e*70-Math.sin(e*PI)*60,1,()=>fill([[-10,-4],[8,-7],[10,5],[-7,6]],'#e88aa0'),i+t*4)}};
let crayon=(x,y,s,col,r=.6)=>at(x,y,s,()=>{shape([[0,0],[-34,-90],[34,-90]],col,9);shape(BX(-52,-560,104,470),col,11);fill(BX(-52,-470,104,320),'rgba(255,255,255,.28)');ln([[-52,-470],[52,-470]],9);ln([[-52,-150],[52,-150]],9)},r);
const CLK=(h,m,left)=>{g.save();reset();g.translate(W-200,150);g.rotate(.04);const hot=left!=null&&left<=10;g.fillStyle='rgba(0,0,0,.22)';g.fillRect(-148,-108,310,232);g.fillStyle=hot?'#ff8f7a':'#ffe27a';g.fillRect(-156,-118,310,232);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-50,-138,100,36);g.textAlign='center';g.textBaseline='middle';g.fillStyle=hot?'#7a1512':RED;g.font='104px Lil';g.fillText(h+':'+String(m).padStart(2,'0'),0,-26);g.fillStyle=DARK;g.font='32px Lil';g.fillText('SHREDDER',0,50);g.fillText('AT 4:00',0,86);g.restore()};
const dragon=(x,y,s,t)=>at(x,y,s,()=>{const w=Math.sin(t*5)*30;const G='#4bb84f';shape(sp([[60,-330],[260,-560+w],[420,-480+w],[330,-300]]),'#8adf7a',11);shape(sp([[-380,-420],[-250,-470],[-150,-380],[0,-350],[200,-340],[380,-240],[620,-110],[360,-90],[120,-60],[-120,-120],[-200,-260],[-300,-330],[-390,-350]]),G,13);for(let i=0;i<6;i++)fill([[-60+i*70,-352+i*14],[-25+i*70,-410+i*16],[5+i*70,-346+i*18]],'#e8453c');for(const X of[-40,200])shape([[X-30,-90],[X+30,-90],[X+34,0],[X-44,0]],G,11);fill(arc(-290,-420,15),'#fff');fill(arc(-294,-418,7),DARK);const P=[];for(let i=0;i<=8;i++)P.push([-390-i*46,-385+(i%2?-1:1)*(10+i*12)+Math.sin(t*18+i)*14]);fill([[-388,-388],...P.filter((_,i)=>i%2),[-800-Math.sin(t*16)*30,-370],...P.filter((_,i)=>!(i%2)).reverse()],'#f26a1b');fill([[-392,-385],[-560,-420],[-650-Math.sin(t*19)*30,-376],[-560,-346]],'#ffd93b')});
const fishy=(x,y,s,col,f=1)=>at(x,y,[s*f,s],()=>{shape(sp([[-60,0],[0,-34],[60,0],[0,34]]),col,8);shape([[-54,0],[-96,-30],[-96,30]],col,8);fill(arc(30,-8,6),DARK)});
// fold what is on the canvas (a box of it) into a fan. k 1 = flat, 0 = tight
const TMP=mk(W,H,()=>{});const fan=(X,Y,w,h,k,bg,n=14,j=0)=>{const T=TMP.getContext('2d');T.setTransform(1,0,0,1,0,0);T.drawImage(c,0,0);g.save();reset();bg();const sw=w/n,dw=sw*k,x0=X+w/2-dw*n/2,am=(1-k)*70;for(let i=0;i<n;i++){const u=i%2?1:-1;g.save();g.setTransform(dw/sw,u*am/sw*1,0,1,x0+i*dw,Y+(u>0?-am/2:am/2)+(rnd(i)-.5)*j);g.drawImage(TMP,X+i*sw,Y,sw,h,0,0,sw+.6,h);g.fillStyle=i%2?`rgba(30,25,20,${.34*(1-k)})`:`rgba(255,255,255,${.25*(1-k)})`;g.fillRect(0,0,sw+.6,h);g.restore()}g.restore()};
