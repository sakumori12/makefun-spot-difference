// Mirror Harbor — three hand-drawn vector scenes. Each scene is drawn twice;
// variant 1 flips the listed differences. Coordinates live in a 560x400 space.
'use strict';
const W = 560, H = 400;
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
function ell(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();}
function tri(c,x1,y1,x2,y2,x3,y3,col){c.fillStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.closePath();c.fill();}
function line(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||2;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function cloud(c,x,y,s,col){ell(c,x,y,34*s,15*s,col);ell(c,x-24*s,y+5*s,24*s,11*s,col);ell(c,x+26*s,y+5*s,26*s,12*s,col);}
function bird(c,x,y,s,col){c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();c.arc(x-8*s,y,8*s,3.4,5.9);c.stroke();c.beginPath();c.arc(x+8*s,y,8*s,3.5,6.1);c.stroke();}
function lantern(c,x,y,col,glow){if(glow){const g=c.createRadialGradient(x,y,2,x,y,30);g.addColorStop(0,'rgba(255,210,110,.55)');g.addColorStop(1,'rgba(255,210,110,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,30,0,7);c.fill();}
  ell(c,x,y,11,14,col);c.fillStyle='#7a4b12';c.fillRect(x-6,y-17,12,4);c.fillRect(x-6,y+13,12,4);line(c,x,y+17,x,y+26,'#c47b3a',2);}
function house(c,x,y,w,h,wall,roof,winCol,doorCol){c.fillStyle=wall;c.fillRect(x,y,w,h);tri(c,x-8,y,x+w/2,y-30,x+w+8,y,roof);
  c.fillStyle=winCol;c.fillRect(x+10,y+16,18,20);c.fillRect(x+w-28,y+16,18,20);
  c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;c.strokeRect(x+10,y+16,18,20);c.strokeRect(x+w-28,y+16,18,20);
  line(c,x+19,y+16,x+19,y+36,'rgba(0,0,0,.35)');line(c,x+w-19,y+16,x+w-19,y+36,'rgba(0,0,0,.35)');
  c.fillStyle=doorCol;rr(c,x+w/2-12,y+h-42,24,42,10);c.fill();circ(c,x+w/2+6,y+h-20,2.5,'#ffd98a');}
function tree(c,x,y,s,leaf,trunk){c.fillStyle=trunk||'#6b4423';c.fillRect(x-4*s,y-34*s,8*s,34*s);
  circ(c,x,y-52*s,26*s,leaf);circ(c,x-20*s,y-38*s,18*s,leaf);circ(c,x+20*s,y-38*s,18*s,leaf);}
function boat(c,x,y,s,hull,sail,flag){tri(c,x-42*s,y,x+42*s,y,x+26*s,y+20*s,hull);c.fillStyle=hull;c.fillRect(x-42*s,y-4*s,84*s,6*s);
  line(c,x,y-4*s,x,y-72*s,'#5a3a1a',4*s);tri(c,x+3*s,y-70*s,x+3*s,y-10*s,x+36*s,y-10*s,sail);
  tri(c,x-3*s,y-62*s,x-3*s,y-10*s,x-28*s,y-10*s,sail);
  if(flag)tri(c,x,y-72*s,x+18*s,y-66*s,x,y-60*s,flag);}
function cat(c,x,y,s,col){ell(c,x,y,16*s,10*s,col);circ(c,x+15*s,y-8*s,9*s,col);
  tri(c,x+8*s,y-14*s,x+11*s,y-23*s,x+15*s,y-15*s,col);tri(c,x+16*s,y-15*s,x+21*s,y-23*s,x+23*s,y-13*s,col);
  c.strokeStyle=col;c.lineWidth=4*s;c.beginPath();c.arc(x-16*s,y-4*s,10*s,2.6,5.2);c.stroke();
  circ(c,x+18*s,y-9*s,1.6*s,'#222');}
function flower(c,x,y,petal,center){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;ell(c,x+Math.cos(a)*6,y+Math.sin(a)*6,5,5,petal);}circ(c,x,y,4,center||'#ffd23e');}

// ---------- Level 1: Harbor Dawn ----------
function drawHarbor(c,v){
  const sky=c.createLinearGradient(0,0,0,260);sky.addColorStop(0,'#2e5f8a');sky.addColorStop(.55,'#e8906a');sky.addColorStop(1,'#ffd9a0');
  c.fillStyle=sky;c.fillRect(0,0,W,262);
  circ(c,468,74,v?34:44,'#fff3c4');circ(c,468,74,v?26:35,'#ffe08a'); // diff: sun size
  cloud(c,110,58,1,'rgba(255,240,225,.92)');cloud(c,300,40,.75,'rgba(255,240,225,.85)');
  if(!v)cloud(c,205,92,.6,'rgba(255,240,225,.8)'); // diff: cloud gone
  bird(c,150,110,1,'#274b63');bird(c,195,128,.8,'#274b63');if(v)bird(c,250,100,.9,'#274b63'); // diff: extra bird
  // distant hills + lighthouse
  c.fillStyle='#4a6b7d';c.beginPath();c.moveTo(0,262);c.quadraticCurveTo(90,196,190,248);c.quadraticCurveTo(300,290,420,240);c.quadraticCurveTo(500,212,560,244);c.lineTo(560,262);c.closePath();c.fill();
  c.fillStyle='#f4ead8';c.fillRect(36,150,26,86);c.fillStyle=v?'#3a7ca5':'#c0392b'; // diff: lighthouse stripes
  c.fillRect(36,166,26,14);c.fillRect(36,196,26,14);tri(c,30,150,49,124,68,150,'#37474f');
  circ(c,49,142,7,'#ffe9a8');
  // sea
  const sea=c.createLinearGradient(0,262,0,400);sea.addColorStop(0,'#2f7ea6');sea.addColorStop(1,'#17506e');
  c.fillStyle=sea;c.fillRect(0,262,W,138);
  c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2;
  for(let i=0;i<26;i++){const x=(i*67)%540+8,y=276+(i*29)%108;c.beginPath();c.arc(x,y,12,3.3,5.9);c.stroke();}
  ell(c,468,292,44,7,'rgba(255,224,138,.55)');ell(c,468,318,30,5,'rgba(255,224,138,.4)');
  // pier + houses
  c.fillStyle='#7a5a38';c.fillRect(0,318,250,14);for(let x=14;x<250;x+=36)c.fillRect(x,332,9,40);
  house(c,84,222,96,96,'#f6e3c2','#b5523c','#ffe9a8',v?'#2e7d6b':'#8a4b2a'); // diff: door color
  house(c,196,238,82,80,'#f2d7b8','#7a4b8a','#ffe9a8','#5a3a6b');
  tree(c,66,322,1,'#3e7d4e');
  if(!v)cat(c,150,310,1,'#3b3b46'); // diff: cat gone
  lantern(c,262,286,'#e2543e',true);lantern(c,306,272,v?'#3ec6e2':'#f2b13e',true); // diff: lantern color
  line(c,240,262,330,250,'#5a3a1a',2);
  boat(c,400,322,1,'#8a4b2a','#fff6e0',v?null:'#e2543e'); // diff: flag gone
  boat(c,505,352,.62,'#5a6e8a','#ffe9c9','#3ec6e2');
  if(v){circ(c,120,368,10,'#e2543e');c.fillStyle='#fff';c.fillRect(110,364,20,7);} // diff: buoy appears
  flower(c,30,382,'#f28bb4');flower(c,52,390,'#fff');flower(c,226,386,'#f2b13e');
}
const HARBOR_DIFFS=[
 {x:468,y:74,r:48,label:'The sun shrank'},
 {x:205,y:92,r:42,label:'A cloud vanished'},
 {x:250,y:100,r:30,label:'An extra bird'},
 {x:49,y:180,r:36,label:'Lighthouse stripes changed color'},
 {x:132,y:296,r:30,label:'The door turned teal'},
 {x:150,y:306,r:32,label:'The cat slipped away'},
 {x:306,y:272,r:30,label:'A lantern turned blue'},
 {x:409,y:256,r:28,label:'The boat lost its flag'},
 {x:120,y:368,r:26,label:'A buoy appeared'}];

// ---------- Level 2: Market Noon ----------
function stall(c,x,y,awning,goods){c.fillStyle='#8a5a38';c.fillRect(x,y,120,64);
  for(let i=0;i<6;i++){c.fillStyle=i%2?awning:'#fff6e0';c.beginPath();c.moveTo(x-8+i*23,y-34);c.lineTo(x+15+i*23,y-34);c.lineTo(x+10+i*23,y-6);c.lineTo(x-13+i*23,y-6);c.closePath();c.fill();}
  line(c,x+4,y-6,x+4,y+64,'#6b4423',5);line(c,x+116,y-6,x+116,y+64,'#6b4423',5);
  goods(c,x,y);}
function crates(c,x,y,cols){cols.forEach((col,i)=>{const cx=x+14+(i%3)*36,cy=y+16+Math.floor(i/3)*26;
  c.fillStyle='#a9743f';c.fillRect(cx-14,cy-6,28,20);for(let j=0;j<4;j++)circ(c,cx-8+j*6,cy-8,5,col);});}
function drawMarket(c,v){
  const sky=c.createLinearGradient(0,0,0,240);sky.addColorStop(0,'#7ec8e8');sky.addColorStop(1,'#dff4fb');
  c.fillStyle=sky;c.fillRect(0,0,W,240);
  circ(c,70,62,32,'#fff3c4');circ(c,70,62,24,'#ffd23e');
  cloud(c,220,52,1,'rgba(255,255,255,.95)');cloud(c,440,76,.85,'rgba(255,255,255,.9)');
  house(c,16,128,110,112,'#f6e3c2','#b5523c',v?'#37474f':'#ffe9a8','#8a4b2a'); // diff: windows dark
  house(c,428,118,112,122,'#e8f0dc','#3e7d4e','#ffe9a8','#2e5f43');
  // clock tower
  c.fillStyle='#e8dcc4';c.fillRect(252,84,56,156);tri(c,244,84,280,44,316,84,'#7a4b8a');
  circ(c,280,116,20,'#fffdf4');c.strokeStyle='#37474f';c.lineWidth=3;c.beginPath();c.arc(280,116,20,0,7);c.stroke();
  line(c,280,116,280,102,'#37474f',3);line(c,280,116,v?268:294,v?124:122,'#37474f',3); // diff: clock time
  c.fillStyle='#d9c8a8';c.fillRect(0,240,W,160);
  c.strokeStyle='rgba(150,120,80,.5)';for(let i=0;i<8;i++)line(c,0,258+i*18,W,258+i*18,'rgba(150,120,80,.45)',2);
  stall(c,36,292,'#e2543e',(c,x,y)=>crates(c,x,y,['#e2543e','#f28c28','#ffd23e','#e2543e','#f28c28',v?'#7ec850':'#ffd23e'])); // diff: fruit color
  stall(c,220,292,'#3a7ca5',(c,x,y)=>{for(let i=0;i<5;i++){ell(c,x+22+i*20,y+22,9,13,['#f28bb4','#e2543e','#f2b13e','#b48ae0','#fff'][i]);
    line(c,x+22+i*20,y+34,x+22+i*20,y+52,'#3e7d4e',3);}if(!v)flower(c,x+60,y+8,'#e2543e');}); // diff: flower gone
  stall(c,404,292,'#3e9d6b',(c,x,y)=>{for(let i=0;i<4;i++){c.fillStyle=['#c47b3a','#a9743f','#c47b3a','#a9743f'][i];
    rr(c,x+14+i*27,y+18,22,34,6);c.fill();}circ(c,x+60,y+10,10,v?'#ffd23e':'#e2543e');}); // diff: sign ball color
  // bunting
  for(let i=0;i<9;i++){const x=150+i*34,y=168+Math.sin(i/8*Math.PI)*16;
    tri(c,x,y,x+16,y+2,x+8,y+20,['#e2543e','#f2b13e','#3ec6e2','#7ec850'][i%4]);}
  if(v)tri(c,150+4*34,184,150+4*34+16,186,150+4*34+8,204,'#b48ae0'); // diff: bunting flag color (overdraw)
  tree(c,186,262,.85,'#4e9d5e');tree(c,382,262,.85,'#4e9d5e');
  cat(c,352,378,1.1,'#e8913a');
  if(!v){c.fillStyle='#7a4b8a';rr(c,470,352,34,26,5);c.fill();line(c,478,352,487,338,'#7a4b8a',4);line(c,496,352,487,338,'#7a4b8a',4);} // diff: bag gone
  flower(c,120,384,'#f28bb4');flower(c,146,390,'#fff');flower(c,420,388,'#f2b13e');
  bird(c,350,60,.9,'#3a6b8a');if(v)bird(c,395,84,.75,'#3a6b8a'); // diff: extra bird
}
const MARKET_DIFFS=[
 {x:71,y:152,r:44,label:'The windows went dark'},
 {x:284,y:114,r:30,label:'The clock shows a new time'},
 {x:128,y:330,r:30,label:'Oranges became green apples'},
 {x:280,y:300,r:28,label:'A flower vanished'},
 {x:464,y:302,r:26,label:'The sign ball turned gold'},
 {x:294,y:192,r:26,label:'A bunting flag turned purple'},
 {x:487,y:362,r:30,label:'The shopping bag is gone'},
 {x:395,y:84,r:28,label:'An extra bird'}];

// ---------- Level 3: Firefly Garden Night ----------
function drawGarden(c,v){
  const sky=c.createLinearGradient(0,0,0,280);sky.addColorStop(0,'#101c3a');sky.addColorStop(1,'#2c4470');
  c.fillStyle=sky;c.fillRect(0,0,W,280);
  const stars=[[40,40],[120,70],[210,34],[330,58],[430,36],[520,80],[90,120],[260,96],[480,130],[170,140],[380,110],[30,180]];
  stars.forEach((s,i)=>{if(v&&i===4)return;circ(c,s[0],s[1],2.2,'#fff8dc');}); // diff: star gone
  circ(c,486,66,30,'#f6efce');circ(c,v?472:474,58,26,'#16264a'); // diff: moon phase
  cloud(c,150,66,.9,'rgba(70,90,130,.8)');cloud(c,330,44,.7,'rgba(70,90,130,.7)');
  house(c,60,168,120,104,'#4a3b5e','#2c2440','#ffd98a',v?'#e2543e':'#6b4b8a'); // diff: door color
  if(!v){c.fillStyle='#8a93a8';c.fillRect(140,128,18,34);ell(c,149,118,10,7,'rgba(220,225,240,.75)');ell(c,156,104,13,9,'rgba(220,225,240,.55)');} // diff: chimney smoke gone
  tree(c,470,286,1.35,'#1e4d3a','#3a2a1c');tree(c,392,272,.95,'#256048','#3a2a1c');
  if(v){circ(c,452,196,7,'#ffd23e');circ(c,488,214,7,'#ffd23e');} // diff: fruit appears
  // fence + garden
  c.fillStyle='#1d3a2a';c.fillRect(0,272,W,128);
  c.fillStyle='#6b5238';for(let x=8;x<W;x+=44){c.fillRect(x,262,8,44);tri(c,x-2,262,x+4,250,x+10,262,'#6b5238');}
  c.fillRect(0,276,W,6);c.fillRect(0,294,W,6);
  const beds=[[40,336],[150,352],[270,338],[400,356],[490,340]];
  beds.forEach((b,i)=>{ell(c,b[0],b[1]+16,44,14,'#3a2c1e');
    flower(c,b[0]-22,b[1],['#f28bb4','#e2543e','#b48ae0','#fff','#f2b13e'][i]);
    flower(c,b[0]+2,b[1]-8,['#fff','#f2b13e','#f28bb4','#e2543e','#b48ae0'][i]);
    flower(c,b[0]+24,b[1]+2,['#b48ae0','#fff','#f2b13e','#f28bb4','#e2543e'][i]);});
  if(v)flower(c,272,330,'#3ec6e2'); // diff: blue flower appears
  // pond + frog
  ell(c,300,382,86,16,'#274b73');ell(c,278,378,40,6,'rgba(200,225,255,.35)');
  if(!v){ell(c,352,374,13,9,'#5ec46b');circ(c,346,366,4,'#5ec46b');circ(c,358,366,4,'#5ec46b');circ(c,346,366,1.8,'#14202e');circ(c,358,366,1.8,'#14202e');} // diff: frog gone
  lantern(c,216,300,'#f2b13e',true);lantern(c,246,288,v?'#e2543e':'#f28bb4',true); // diff: lantern color
  line(c,196,272,268,262,'#3a2a1c',2);
  cat(c,120,300,.95,'#22222e');
  const flies=[[90,220],[200,200],[320,226],[430,238],[510,210],[260,160],[150,250]];
  flies.forEach((f,i)=>{if(v&&i===2)return;circ(c,f[0],f[1],3,'#ffe97a');
    const g=c.createRadialGradient(f[0],f[1],1,f[0],f[1],13);g.addColorStop(0,'rgba(255,233,122,.6)');g.addColorStop(1,'rgba(255,233,122,0)');
    c.fillStyle=g;c.beginPath();c.arc(f[0],f[1],13,0,7);c.fill();}); // diff: firefly gone
  if(v)bird(c,90,84,.8,'#aebfe0'); // diff: owl-ish bird appears
}
const GARDEN_DIFFS=[
 {x:430,y:36,r:24,label:'A star went out'},
 {x:486,y:66,r:38,label:'The moon changed phase'},
 {x:120,y:250,r:28,label:'The door turned red'},
 {x:149,y:120,r:34,label:'The chimney smoke cleared'},
 {x:470,y:205,r:34,label:'Golden fruit appeared'},
 {x:272,y:330,r:26,label:'A blue flower bloomed'},
 {x:352,y:372,r:26,label:'The frog hopped away'},
 {x:246,y:288,r:28,label:'A lantern turned red'},
 {x:320,y:226,r:24,label:'A firefly went dark'},
 {x:90,y:84,r:26,label:'A night bird appeared'}];

const LEVELS=[
 {name:'Harbor Dawn',draw:drawHarbor,diffs:HARBOR_DIFFS,time:180},
 {name:'Market Noon',draw:drawMarket,diffs:MARKET_DIFFS,time:170},
 {name:'Firefly Garden',draw:drawGarden,diffs:GARDEN_DIFFS,time:160}];
