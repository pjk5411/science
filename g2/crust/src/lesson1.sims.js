/* 지권의 변화 1차시 「지구계와 지권의 층상 구조」 · 장면 그림과 실험 연결
   실험: cr1-core.js 의 CR1.createSort (지구계 나누기) · CR1.createLink (서로 영향을 주고받아요) · CR1.createDive (지구 속으로)
   과학 약속: 표지·도입·예상 화면에는 층 이름·경계·깊이·상태를 그리지 않는다. 맨틀은 고체로(녹은 바다처럼 그리지 않음), 외핵만 흐르는 무늬.
   상호작용은 현상 중심(물질 순환·에너지 이동은 다루지 않음). 지진파의 특성(P파·S파 등)은 다루지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.28 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.28):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
bindLab('sc-sort','#sortCv','#sortLog','#sortRe',function(){return CR1.createSort()});
bindLab('sc-link','#linkCv','#linkLog','#linkRe',function(){return CR1.createLink()});
bindLab('sc-dive','#diveCv','#diveLog','#diveRe',function(){return CR1.createDive()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function concept1(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;frame(0)}});
}
/* 여행지 풍경 (산·바다·하늘) */
function scenery(c,x,y,w,h,t,space){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);var k=w/1120;c.scale(k,h/460);
  CR1.sky(c,0,0,1120,300,t,space);if(space)CR1.moon(c,1030,54,22);CR1.cloud(c,140+(t*6)%900,190,.8);CR1.cloud(c,640+(t*4)%500,236,.6,.8);CR1.sea(c,700,300,420,160,t);CR1.mountain(c,0,70,760,300);
  c.fillStyle='#e6d3a2';c.beginPath();c.moveTo(700,420);c.quadraticCurveTo(820,396,1120,404);c.lineTo(1120,460);c.lineTo(640,460);c.closePath();c.fill();
  c.fillStyle='#5a7f3e';c.fillRect(0,366,700,94);[[540,450,'#f06292'],[570,456,'#ffd54f'],[610,448,'#ba68c8'],[640,455,'#f06292'],[480,452,'#fff'],[420,450,'#ffd54f']].forEach(function(f,i){CR1.flower(c,f[0],f[1],1.05,t,f[2],i)});
  CR1.gull(c,820+Math.sin(t*.5)*30,228,1.2,t);CR1.gull(c,950+Math.sin(t*.4+1)*24,256,.9,t+1);CR1.wind(c,520,160,1,t);c.restore()}
/* 지구본 (대기 두께는 과장) */
function globe(c,x,y,r,t,glow){var g=c.createRadialGradient(x,y,r*.98,x,y,r*1.12);g.addColorStop(0,'rgba(120,190,255,.55)');g.addColorStop(1,'rgba(120,190,255,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*1.12,0,TAU);c.fill();
  c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();var o=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);o.addColorStop(0,'#3d8fd0');o.addColorStop(1,'#123a62');c.fillStyle=o;c.fillRect(x-r,y-r,2*r,2*r);
  var sh=t*6;[[-.35,-.2,.42,.3],[.3,.15,.36,.46],[-.1,.5,.3,.18],[.45,-.45,.22,.2]].forEach(function(b,i){c.fillStyle=i%2?'#6f9a4f':'#8a8a52';c.beginPath();for(var k=0;k<=24;k++){var a=k/24*TAU,rd=1+.22*Math.sin(a*3+i)+.12*Math.sin(a*5+i*2);c.lineTo(x+(b[0]+Math.cos(a)*b[2]*rd)*r+((sh*0)),y+(b[1]+Math.sin(a)*b[3]*rd)*r)}c.fill()});
  for(var i=0;i<7;i++){CR1.cloud(c,x+(((i*.37+t*.01)%1.4)-.7)*r*1.6,y+(CR1.hs(i)-.5)*r*1.5,(.4+.25*CR1.hs(i*3))*r/200,.5)}
  var s=c.createRadialGradient(x+r*.4,y+r*.4,r*.2,x+r*.2,y+r*.2,r*1.2);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=s;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function stars(c,W,H,n,t){for(var i=0;i<n;i++){c.globalAlpha=.3+.5*Math.abs(Math.sin(t*.7+i));dot(c,CR1.hs(i)*W,CR1.hs(i*3.3)*H,1+CR1.hs(i*7)*1.4,'#fff')}c.globalAlpha=1}
function node(c,k,x,y,r,t,on){var s=CR1.SPH.filter(function(q){return q.k===k})[0];c.save();if(on){c.shadowColor=s.col;c.shadowBlur=24}dot(c,x,y,r,s.bg);c.restore();c.strokeStyle=s.col;c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();CR1.icon(c,k,x,y-10,r*.42,t);label(c,s.n,x,y+r*.62,'#fff',22,'center',900)}

/* ---------- 도입 ---------- */
concept1('sc-intro','#introCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s<=2){scenery(c,0,0,W,H,t,false);
    if(s===2){[[250,140],[880,330],[520,160],[590,430],[860,230]].forEach(function(p,i){var r=44+4*Math.sin(t*3+i);c.strokeStyle='#ffd60a';c.lineWidth=4;c.setLineDash([10,8]);c.beginPath();c.arc(p[0]*W/1120,p[1]*H/460,r,0,TAU);c.stroke();c.setLineDash([]);tag(c,'?',p[0]*W/1120+r*.8,p[1]*H/460-r*.6,'#ffd60a',28)});tag(c,'비슷한 것끼리 묶어 볼까요?',W/2,H-40,'#ffd60a',32)}}
  else if(s===3){c.fillStyle='#1a2533';c.fillRect(0,0,W,H);c.fillStyle='#8a6a45';c.fillRect(0,560,W,200);
    var x=560,y=420;c.save();c.translate(x,y);var g=c.createRadialGradient(-80,-80,20,0,0,240);g.addColorStop(0,'#5fa55a');g.addColorStop(1,'#1d4f24');c.fillStyle=g;c.beginPath();c.ellipse(0,0,250,200,0,0,TAU);c.fill();c.save();c.beginPath();c.ellipse(0,0,250,200,0,0,TAU);c.clip();c.strokeStyle='#123a19';c.lineWidth=14;for(var k=-5;k<=5;k++){c.beginPath();for(var j=0;j<=30;j++){var yy=-210+j*14,xx=k*46+Math.sin(j*.9+k)*10;j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}c.restore();c.restore();
    for(var a=0;a<3;a++){var r=60+((t*70+a*50)%150);c.strokeStyle='rgba(255,214,10,'+(.8-r/220)+')';c.lineWidth=5;c.beginPath();c.arc(x+250,y-120,r,-1.1,.3);c.stroke()}
    tag(c,'통통!',x+330,y-210,'#ffd60a',34);tag(c,'자르지 않고 속을 알 수 있을까?',W/2,70,'#fff',32)}
  else{scenery(c,0,0,W,300,t,false);var g2=c.createLinearGradient(0,300,0,H);g2.addColorStop(0,'#6e5233');g2.addColorStop(.25,'#3a2a1c');g2.addColorStop(1,'#07090d');c.fillStyle=g2;c.fillRect(0,300,W,H-300);
    for(var i=0;i<160;i++){var py=300+CR1.hs(i*2.7)*120;dot(c,CR1.hs(i)*W,py,2+2*CR1.hs(i*5),'rgba(150,110,70,.5)')}
    c.strokeStyle='#d0d6de';c.lineWidth=3;var rx=300;c.beginPath();c.moveTo(rx-20,300);c.lineTo(rx,248);c.lineTo(rx+20,300);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(rx,300);c.lineTo(rx,330);c.stroke();
    c.fillStyle='rgba(255,255,255,'+(.25+.15*Math.sin(t*2))+')';c.font='900 200'+'px Pretendard Variable';c.textAlign='center';c.fillText('?',W/2,640);
    tag(c,'땅 아래로 계속 내려가면?',W/2,370,'#ffd60a',32)}
});

/* ---------- 개념 · 지구계 ---------- */
concept1('sc-sys','#sysCv',function(c,W,H,st,t){
  var s=Math.max(1,st);c.fillStyle='#050912';c.fillRect(0,0,W,H);stars(c,W,H,70,t);
  var X=560,Y=390,R=200;globe(c,X,Y,R,t);
  var P={geo:[300,600],hyd:[820,600],atm:[860,180],bio:[220,240],ext:[560,80]};
  var vis={geo:s>=1,hyd:s>=2,atm:s>=2,bio:s>=3,ext:s>=3};
  /* 가리키는 곳 */
  var TG={geo:[X-90,Y+110],hyd:[X+110,Y+90],atm:[X+150,Y-180],bio:[X-130,Y-60],ext:[X,Y-R-60]};
  Object.keys(P).forEach(function(k){if(!vis[k])return;var p=P[k],q=TG[k];c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2.5;c.setLineDash([6,6]);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke();c.setLineDash([]);dot(c,q[0],q[1],6,'#fff')});
  if(s>=4){var ks=Object.keys(P);for(var i=0;i<5;i++)for(var j=i+1;j<5;j++){var A=P[ks[i]],B=P[ks[j]];c.strokeStyle='rgba(124,242,154,'+(.35+.25*Math.sin(t*2+i+j))+')';c.lineWidth=4;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke()}}
  Object.keys(P).forEach(function(k){if(vis[k])node(c,k,P[k][0],P[k][1],66,t,(s===1&&k==='geo')||(s===2&&(k==='hyd'||k==='atm'))||(s===3&&(k==='bio'||k==='ext')))});
  if(s===3){[[X-150,Y-20],[X+60,Y+40],[X+170,Y-170]].forEach(function(p,i){CR1.icon(c,'bio',p[0],p[1],16,t)});tag(c,'땅·물·공기 속 어디에나',X,Y+R+50,'#7ee07a',26)}
  if(s===4)tag(c,'서로 영향을 주고받아요 → 지구계',X,H-36,'#ffd60a',30);
  label(c,'대기 두께는 과장',W-18,H-14,'#6f7b88',18,'right',700);
});

/* ---------- 개념 · 지구 속을 알아내는 방법 ---------- */
function rig(c,x,y,s){c.strokeStyle='#d0d6de';c.lineWidth=3*s;c.beginPath();c.moveTo(x-22*s,y);c.lineTo(x,y-60*s);c.lineTo(x+22*s,y);c.moveTo(x-14*s,y-20*s);c.lineTo(x+14*s,y-20*s);c.moveTo(x-8*s,y-40*s);c.lineTo(x+8*s,y-40*s);c.stroke()}
function volcano(c,x,y,s,t){c.fillStyle='#6b4a36';c.beginPath();c.moveTo(x-170*s,y);c.lineTo(x-40*s,y-150*s);c.lineTo(x+40*s,y-150*s);c.lineTo(x+170*s,y);c.closePath();c.fill();c.fillStyle='#e0592a';c.beginPath();c.moveTo(x-40*s,y-150*s);c.quadraticCurveTo(x-10*s,y-90*s,x-30*s,y-20*s);c.lineTo(x-10*s,y-20*s);c.quadraticCurveTo(x+10*s,y-90*s,x+40*s,y-150*s);c.closePath();c.fill();
  for(var i=0;i<9;i++){var u=((t*.35+i/9)%1),px=x+(CR1.hs(i)-.5)*220*s*u,py=y-160*s-u*170*s;c.globalAlpha=1-u;dot(c,px,py,(18+30*u)*s,'#8d8d92')}c.globalAlpha=1}
function quakeEarth(c,x,y,r,t,sh){c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();var g=c.createRadialGradient(x,y,10,x,y,r);g.addColorStop(0,'#3a3f4a');g.addColorStop(1,'#26303c');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
  var sx=x-r*.5,sy=y-r*.82,u=(t*.45)%1;for(var k=0;k<3;k++){var rr2=((u+k/3)%1)*r*2;c.strokeStyle='rgba(255,214,10,'+(.7*(1-rr2/(r*2)))+')';c.lineWidth=4;c.beginPath();c.arc(sx,sy,rr2,0,TAU);c.stroke()}c.restore();
  c.strokeStyle='#5ba6e6';c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();
  /* 별 모양 = 진원, 네모 = 관측소 */
  c.fillStyle='#ff6b6b';c.beginPath();for(var p=0;p<10;p++){var a=-Math.PI/2+p*TAU/10,rd=p%2?7:16;c.lineTo(sx+Math.cos(a)*rd,sy+Math.sin(a)*rd)}c.fill();
  [.6,1.3,2.1,2.9,3.7,4.6].forEach(function(a,i){var px=x+Math.cos(a)*r,py=y+Math.sin(a)*r,d=Math.hypot(px-sx,py-sy)/(r*2),on=((t*.45)%1)>d;c.fillStyle=on?'#7cf29a':'#5a6574';c.fillRect(px-9,py-9,18,18)});}
concept1('sc-how','#howCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s===1){c.fillStyle='#86b5dc';c.fillRect(0,0,W,110);c.fillStyle='#6b8f4f';c.fillRect(0,100,W,14);var y0=114,k=10.5;
    var g=c.createLinearGradient(0,y0,0,H);g.addColorStop(0,'#8a6a45');g.addColorStop(1,'#4a3424');c.fillStyle=g;c.fillRect(0,y0,W,H-y0);for(var i=0;i<160;i++)dot(c,CR1.hs(i)*W,y0+CR1.hs(i*3)*(H-y0),2+2*CR1.hs(i*5),'rgba(40,25,10,.4)');
    rig(c,360,y0,1.2);c.strokeStyle='#d0d6de';c.lineWidth=6;c.beginPath();c.moveTo(360,y0);c.lineTo(360,y0+12*k*4);c.stroke();
    for(var d=0;d<=14;d+=2){var yy=y0+d*k*4;if(yy>H-20)break;c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(80,yy);c.lineTo(110,yy);c.stroke();label(c,d+' km',70,yy+8,'#fff',20,'right',800)}
    tag(c,'가장 깊은 시추공 약 12 km',600,y0+12*k*4+8,'#ffd60a',28);
    /* 작은 지구에 견주기 */
    var ex=900,ey=330,er=150;dot(c,ex,ey,er,'#2b3442');c.strokeStyle='#5ba6e6';c.lineWidth=3;c.beginPath();c.arc(ex,ey,er,0,TAU);c.stroke();c.strokeStyle='#ffd60a';c.lineWidth=2;c.beginPath();c.moveTo(ex,ey-er);c.lineTo(ex,ey-er+er*12/6400);c.stroke();label(c,'실제 비율의 지구',ex,ey+er+40,'#cfd8e3',24,'center',800);label(c,'12 km는 선 굵기보다 얇아요',ex,ey+er+74,'#ffd60a',22,'center',800)}
  else if(s===2){c.fillStyle='#1a2533';c.fillRect(0,0,W,H);c.fillStyle='#4a3a2c';c.fillRect(0,600,W,160);volcano(c,420,600,1.6,t);
    c.fillStyle='#e9e3d6';c.beginPath();c.roundRect(760,420,240,170,18);c.fill();for(var j=0;j<14;j++)dot(c,790+CR1.hs(j)*180,470+CR1.hs(j*3)*100,8+6*CR1.hs(j*5),['#3c3c3c','#6b4a36','#8d8d92'][j%3]);label(c,'화산 분출물',880,450,'#333',24,'center',900);
    tag(c,'어떤 물질인지는 알 수 있어요',W/2,90,'#fff',30);tag(c,'어느 깊이에 어떻게 있는지는 알기 어려워요',W/2,H-30,'#ffb4a8',26)}
  else if(s===3){c.fillStyle='#050912';c.fillRect(0,0,W,H);stars(c,W,H,50,t);quakeEarth(c,560,400,300,t);
    tag(c,'지진',560-150,400-246-40,'#ff6b6b',26);tag(c,'■ 관측소',900,90,'#7cf29a',24);tag(c,'파동이 지구 속을 지나 도착해요',W/2,H-30,'#ffd60a',28);label(c,'파동 모양은 단순하게 그림',W-16,40,'#6f7b88',18,'right',700)}
  else{c.fillStyle='#101826';c.fillRect(0,0,W,H);
    [[30,'시추','직접 · 약 12 km까지','#9fd3ff'],[400,'화산 분출물','직접 · 물질의 종류만','#ffb4a8'],[770,'지진파','간접 · 지구 속 전체','#ffd60a']].forEach(function(p,i){c.fillStyle='rgba(255,255,255,.06)';c.beginPath();c.roundRect(p[0],60,320,600,18);c.fill();if(i===2){c.strokeStyle='#ffd60a';c.lineWidth=4;c.stroke()}
      c.save();c.beginPath();c.roundRect(p[0],60,320,420,18);c.clip();if(i===0){c.fillStyle='#86b5dc';c.fillRect(p[0],60,320,120);c.fillStyle='#8a6a45';c.fillRect(p[0],180,320,300);rig(c,p[0]+160,180,1);c.strokeStyle='#d0d6de';c.lineWidth=5;c.beginPath();c.moveTo(p[0]+160,180);c.lineTo(p[0]+160,240);c.stroke()}
      else if(i===1){c.fillStyle='#1a2533';c.fillRect(p[0],60,320,420);volcano(c,p[0]+160,470,.8,t)}else{c.fillStyle='#050912';c.fillRect(p[0],60,320,420);quakeEarth(c,p[0]+160,280,150,t)}c.restore();
      label(c,p[1],p[0]+160,540,'#fff',34,'center',900);label(c,p[2],p[0]+160,590,p[3],26,'center',800)})}
});

/* ---------- 개념 · 지권의 층상 구조 ---------- */
function section(c,x,y,r,t,hi){var L=CR1.LAY,RE=CR1.RE;[[RE,35,0],[RE-35,CR1.OUT,1],[RE-CR1.OUT,CR1.INN,2],[RE-CR1.INN,RE,3]];
  CR1.shell(c,x,y,(RE-CR1.OUT)/RE*r,(RE-35)/RE*r,L[1],t);CR1.shell(c,x,y,(RE-CR1.INN)/RE*r,(RE-CR1.OUT)/RE*r,L[2],t);CR1.shell(c,x,y,0,(RE-CR1.INN)/RE*r,L[3],t);
  c.strokeStyle=L[0].col;c.lineWidth=3;c.beginPath();c.arc(x,y,r-1,0,TAU);c.stroke();c.strokeStyle='#5ba6e6';c.lineWidth=3;c.beginPath();c.arc(x,y,r+2,0,TAU);c.stroke();
  if(hi!=null){c.save();c.beginPath();c.arc(x,y,r+3,0,TAU);var b=[[RE,RE-35],[RE-35,RE-CR1.OUT],[RE-CR1.OUT,RE-CR1.INN],[RE-CR1.INN,0]];hi.forEach(function(i){c.arc(x,y,b[i][0]/RE*r,0,TAU,false);if(b[i][1]>0)c.arc(x,y,b[i][1]/RE*r,0,TAU,true)});c.fillStyle='rgba(5,8,14,.62)';c.fill('evenodd');c.restore()}}
concept1('sc-layer','#layerCv',function(c,W,H,st,t){
  var s=Math.max(1,st),X=330,Y=390,R=300,L=CR1.LAY,RE=CR1.RE;c.fillStyle='#05080f';c.fillRect(0,0,W,H);stars(c,660,H,30,t);
  var dim=s===1?[1,2,3]:s===2?[0,2,3]:s===3?[0,1]:null;section(c,X,Y,R,t,dim);
  [[1,(RE-(35+CR1.OUT)/2)/RE*R,'맨틀'],[2,(RE-(CR1.OUT+CR1.INN)/2)/RE*R,'외핵'],[3,0,'내핵']].forEach(function(p){tag(c,p[2],X,Y+p[1]+10,'#fff',24,'rgba(10,12,18,.75)')});
  [[CR1.OUT,'약 2900 km'],[CR1.INN,'약 5100 km']].forEach(function(b){var r=(RE-b[0])/RE*R;c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.5;c.setLineDash([6,6]);c.beginPath();c.arc(X,Y,r,0,TAU);c.stroke();c.setLineDash([]);label(c,b[1],X+r*.72+10,Y-r*.72,'#fff',19,'left',800)});
  label(c,'중심 약 6400 km',X,Y+R+44,'#cfd8e3',20,'center',800);
  /* 오른쪽: 지각 확대 기둥(과장) 또는 단계별 그림 */
  var bx=690,by=60,bw=400;
  if(s===1){[[0,'대륙',35],[1,'바다',5]].forEach(function(p){var x=bx+p[0]*210,w=190,k=12;c.fillStyle=p[0]?'#2d78b4':'#86b5dc';c.fillRect(x,by,w,60);if(!p[0]){c.fillStyle='#6b8f4f';c.fillRect(x,by+50,w,10)}else label(c,'바닷물',x+w/2,by+40,'#d7ecff',20,'center',800);
      c.fillStyle=L[0].col;c.fillRect(x,by+60,w,p[2]*k);c.fillStyle=L[1].col;c.fillRect(x,by+60+p[2]*k,w,(44-p[2])*k);c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([8,6]);c.beginPath();c.moveTo(x,by+60+p[2]*k);c.lineTo(x+w,by+60+p[2]*k);c.stroke();c.setLineDash([]);
      label(c,p[1]+' 지각',x+w/2,by+60+p[2]*k/2+10,'#fff',22,'center',900);tag(c,'약 '+p[2]+' km',x+w/2,by+60+p[2]*k+34,'#ffd60a',22);label(c,'맨틀',x+w/2,by+60+40*k,'#fff',22,'center',800)});
    label(c,'확대(과장)',bx+200,H-22,'#6f7b88',18,'center',700)}
  else if(s===2){var cx2=890,cy2=300,pr=170,f=.82;c.fillStyle='#2b3442';c.beginPath();c.arc(cx2,cy2,pr,0,TAU);c.fill();c.fillStyle=L[1].col;c.beginPath();c.moveTo(cx2,cy2);c.arc(cx2,cy2,pr,-Math.PI/2,-Math.PI/2+TAU*f*cl1(t/1.5,0,1));c.closePath();c.fill();label(c,'맨틀',cx2,cy2-10,'#fff',34,'center',900);label(c,'약 80 %',cx2,cy2+36,'#ffd60a',34,'center',900);label(c,'지구 전체 부피에서 차지하는 몫',cx2,cy2+pr+44,'#cfd8e3',22,'center',800);label(c,'고체 · 녹은 바다가 아니에요',cx2,cy2+pr+84,'#ffb4a8',22,'center',800)}
  else if(s===3){[[2,'외핵','액체로 추정',90],[3,'내핵','고체로 추정',400]].forEach(function(p){CR1.stateBox(c,720,by+p[3],360,200,p[0],t);label(c,p[1]+' · '+p[2],900,by+p[3]-14,p[0]===2?'#f0a24a':'#f2d68a',28,'center',900)});label(c,'입자 모형은 상태를 비유한 그림',900,H-22,'#6f7b88',18,'center',700)}
  else{c.fillStyle='rgba(255,255,255,.06)';c.beginPath();c.roundRect(700,60,390,620,18);c.fill();[[0,'지각','암석'],[1,'맨틀','지각보다 밀도가 큰 암석'],[2,'외핵','철·니켈 같은 금속'],[3,'내핵','철·니켈 같은 금속']].forEach(function(p,i){var yy=110+i*140;c.fillStyle=L[p[0]].col;c.beginPath();c.roundRect(720,yy-34,70,70,12);c.fill();label(c,p[1],810,yy-2,'#fff',28,'left',900);label(c,p[2],810,yy+30,'#cfd8e3',20,'left',700)});
    arrow(c,1060,90,1060,600,'#ffd60a',6);label(c,'밀도가 커져요',1050,650,'#ffd60a',22,'right',900)}
});

/* ---------- 표지: 산과 바다, 그 아래 아직 모르는 땅속 (층·경계·이름 없음) ---------- */
COVER=function(c,W,H,t){
  c.fillStyle='#04070d';c.fillRect(0,0,W,H);
  c.save();c.translate(860,0);c.scale(1060/1120,560/460);CR1.sky(c,0,0,1120,300,t,true);CR1.moon(c,1030,54,22);CR1.cloud(c,140+(t*6)%900,190,.8);CR1.cloud(c,640+(t*4)%500,236,.6,.8);CR1.sea(c,700,300,420,160,t);CR1.mountain(c,0,70,760,300);
  c.fillStyle='#5a7f3e';c.fillRect(0,366,700,94);c.fillStyle='#e6d3a2';c.fillRect(700,410,420,50);[[480,452,'#fff'],[540,450,'#f06292'],[600,452,'#ffd54f']].forEach(function(f,i){CR1.flower(c,f[0],f[1],1.05,t,f[2],i)});CR1.gull(c,840+Math.sin(t*.5)*30,226,1.2,t);c.restore();
  var g=c.createLinearGradient(0,560,0,760);g.addColorStop(0,'#6e5233');g.addColorStop(.35,'#3a2a1c');g.addColorStop(1,'#05070b');c.fillStyle=g;c.fillRect(860,560,W-860,200);
  for(var i=0;i<80;i++)dot(c,860+CR1.hs(i)*1060,566+CR1.hs(i*2.3)*60,2+2*CR1.hs(i*5),'rgba(150,110,70,.5)');
  var rx=1180;c.strokeStyle='#d0d6de';c.lineWidth=3;c.beginPath();c.moveTo(rx-22,560);c.lineTo(rx,500);c.lineTo(rx+22,560);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(rx,560);c.lineTo(rx,560+40+10*Math.sin(t));c.stroke();
  c.fillStyle='rgba(255,255,255,'+(.18+.1*Math.sin(t*1.5))+')';c.font='900 150px Pretendard Variable';c.textAlign='center';c.fillText('?',1560,720);
  var sh=c.createLinearGradient(0,0,1100,0);sh.addColorStop(0,'rgba(4,7,13,1)');sh.addColorStop(.75,'rgba(4,7,13,.85)');sh.addColorStop(1,'rgba(4,7,13,0)');c.fillStyle=sh;c.fillRect(0,0,1100,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){c.fillStyle='#050912';c.fillRect(0,0,w,h);globe(c,w/2,h/2+6,84,t);[['geo',60,230],['hyd',436,230],['atm',436,70],['bio',60,70],['ext',w/2,40]].forEach(function(p){c.save();c.translate(p[1],p[2]);c.scale(.5,.5);node(c,p[0],0,0,66,t,false);c.restore()})},
 function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var A=[90,150],B=[w/2,70],C=[w-90,150];c.strokeStyle='rgba(124,242,154,'+(.5+.3*Math.sin(t*3))+')';c.lineWidth=7;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(C[0],C[1]);c.stroke();[[A,'hyd'],[B,'geo'],[C,'atm']].forEach(function(p){c.save();c.translate(p[0][0],p[0][1]);c.scale(.62,.62);node(c,p[1],0,0,66,t,false);c.restore()});label(c,'강물이 땅을 깎아요',w*.27,h-40,'#9fd3ff',20,'center',800);label(c,'화산재가 기온을 낮춰요',w*.73,h-40,'#cfe7ff',20,'center',800)},
 function(c,w,h,t){c.fillStyle='#05080f';c.fillRect(0,0,w,h);section(c,150,h/2,130,t,null);[['지각 · 가장 얇음',30,'#d9a26a'],['맨틀 · 가장 큼 · 고체',90,'#e0884f'],['외핵 · 액체로 추정',150,'#f0a24a'],['내핵 · 고체로 추정',210,'#f2d68a']].forEach(function(p){label(c,p[0],300,p[1]+30,p[2],21,'left',900)})}
];
}catch(e){console.error(e)}
runScenes();
