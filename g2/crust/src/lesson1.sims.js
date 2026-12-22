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
/* 개념 장면: 단계는 BK(장면, 단계)로 읽음 (.st = 열린 설명 카드 수, ok(n) = 빈칸 n 이 열렸는지) */
function concept1(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
/* 여행지 풍경을 캔버스 크기에 맞춰(가로세로 같은 배율, 위쪽 하늘은 이어 그림) */
function bigScene(c,W,H,t,o,k,x0){k=k||1.25;x0=x0==null?112:x0;var top=H-460*k;
  var g=c.createLinearGradient(0,0,0,Math.max(1,top+40));g.addColorStop(0,o&&o.space?'#03050d':'#2f6aa8');g.addColorStop(1,o&&o.space?'#03050d':'#3f7fc0');c.fillStyle=g;c.fillRect(0,0,W,top+2);
  c.save();c.translate(-x0*k,top);c.scale(k,k);CRA.scene(c,t,o);c.restore();return {k:k,x0:x0,top:top,X:function(x){return (x-x0)*k},Y:function(y){return top+y*k}}}
function stars(c,W,H,n,t){for(var i=0;i<n;i++){c.globalAlpha=.25+.5*Math.abs(Math.sin(t*.7+i));dot(c,CR1.hs(i)*W,CR1.hs(i*3.3)*H,.7+CR1.hs(i*7)*1.3,'#fff')}c.globalAlpha=1}
function node(c,k,x,y,r,t,on,name){var s=CR1.SPH.filter(function(q){return q.k===k})[0];c.save();if(on){c.shadowColor=s.col;c.shadowBlur=24}dot(c,x,y,r,s.bg);c.restore();c.strokeStyle=s.col;c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();CR1.icon(c,k,x,y-10,r*.42,t);label(c,name==null?s.n:name,x,y+r*.62,'#fff',22,'center',900)}
function lead(c,x1,y1,x2,y2,col){c.strokeStyle=col||'rgba(255,255,255,.75)';c.lineWidth=2.5;c.setLineDash([7,6]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([]);dot(c,x2,y2,7,col||'#fff');c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=2;c.beginPath();c.arc(x2,y2,7,0,TAU);c.stroke()}
/* 단계마다 원 안으로 들어가는 이음선: 노드 가장자리에서 출발 */
function edge(p,q,r){var dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1;return [p[0]+dx/L*r,p[1]+dy/L*r]}

/* ---------- 도입 ---------- */
concept1('sc-intro','#introCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s<=2){var V=bigScene(c,W,H,t,{});
    if(s===2){[[250,96],[930,350],[560,158],[560,330],[836,212]].forEach(function(p,i){var x=V.X(p[0]),y=V.Y(p[1]),r=50+4*Math.sin(t*3+i);c.strokeStyle='#ffd60a';c.lineWidth=4;c.setLineDash([10,8]);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.setLineDash([]);tag(c,'?',x+r*.8,y-r*.6,'#ffd60a',28)});tag(c,'비슷한 것끼리 묶어 볼까요?',W/2,H-36,'#ffd60a',32)}}
  else if(s===3){var bg=c.createRadialGradient(560,250,40,560,300,700);bg.addColorStop(0,'#3a3328');bg.addColorStop(1,'#120f0b');c.fillStyle=bg;c.fillRect(0,0,W,H);
    CRA.table(c,0,520,W,240);var mx=560,my=430;CRA.melon(c,mx,my,250,178,t);
    var u=(t*.9)%1.6;if(u<1){for(var a=0;a<3;a++){var rr2=40+u*120+a*30;c.strokeStyle='rgba(255,214,10,'+(.9*(1-u)-a*.2)+')';c.lineWidth=5;c.beginPath();c.arc(mx+150,my-120,rr2,-1.25,.15);c.stroke()}}
    tag(c,'통통!',mx+330,my-250,'#ffd60a',34);tag(c,'자르지 않고 속을 알 수 있을까?',W/2,64,'#fff',32)}
  else{var V2=bigScene(c,W,460,t,{flowers:true},1,0);CRA.soil(c,0,V2.Y(372),W,H-V2.Y(372),{fade:[90,330]});
    c.fillStyle='rgba(255,255,255,'+(.22+.12*Math.sin(t*2))+')';c.font='900 200px Pretendard Variable';c.textAlign='center';c.fillText('?',W/2,V2.Y(372)+300);
    tag(c,'땅 아래로 계속 내려가면?',W/2,V2.Y(372)+60,'#ffd60a',32)}
});

/* ---------- 개념 · 지구계 (실제 해안선 지구본, 대기 두께는 과장) ---------- */
var SYS={X:470,Y:400,R:250,o:{lon:122,lat:14}};
concept1('sc-sys','#sysCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),X=SYS.X,Y=SYS.Y,R=SYS.R;c.fillStyle='#03060d';c.fillRect(0,0,W,H);stars(c,W,H,90,t);
  CRA.moon(c,250,120,22);
  CRA.globe(c,X,Y,R,{lon:SYS.o.lon,lat:SYS.o.lat,atm:s>=2?.075:.03});
  function G(la,lo){var p=CRA.geo(la,lo,X,Y,R,SYS.o);return [p.x,p.y]}
  var a0=-.72,TG={geo:G(36,100),hyd:G(14,162),atm:[X+Math.cos(a0)*R*1.045,Y+Math.sin(a0)*R*1.045],bio:G(14,102),ext:[250,120]};
  var P={geo:[110,520],hyd:[1010,560],atm:[1000,150],bio:[140,690],ext:[96,104]},NR=58;
  var vis={geo:s>=1,hyd:s>=2,atm:s>=2,bio:s>=3,ext:s>=3},nm={hyd:ok(1)?null:'?',bio:ok(2)?null:'?'};
  if(s>=4){var ks=Object.keys(P);for(var i=0;i<5;i++)for(var j=i+1;j<5;j++){var A=P[ks[i]],B=P[ks[j]];c.strokeStyle='rgba(124,242,154,'+(.16+.12*Math.sin(t*2+i+j))+')';c.lineWidth=3;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke()}}
  Object.keys(P).forEach(function(k){if(!vis[k])return;var q=TG[k],e=edge(P[k],q,NR);lead(c,e[0],e[1],q[0],q[1])});
  if(s>=3&&ok(2)){[G(52,60),G(-5,140)].forEach(function(q){lead(c,edge(P.bio,q,NR)[0],edge(P.bio,q,NR)[1],q[0],q[1],'rgba(126,224,122,.8)')})}
  Object.keys(P).forEach(function(k){if(vis[k])node(c,k,P[k][0],P[k][1],NR,t,(s===1&&k==='geo')||(s===2&&(k==='hyd'||k==='atm'))||(s===3&&(k==='bio'||k==='ext')),nm[k])});
  if(s===2)tag(c,'대기',TG.atm[0]+20,TG.atm[1]-34,'#cfe7ff',22);
  if(s===3)tag(c,'땅 · 물 · 공기 속 어디에나',X,Y+R+58,'#7ee07a',26);
  if(s>=4)tag(c,'서로 영향을 주고받아요',X,Y+R+58,'#ffd60a',28);
  label(c,'해안선은 실제 모양 · 달까지 거리는 실제와 달라요',W-18,30,'#8a96a3',17,'right',700);
});

/* ---------- 개념 · 지구 속을 알아내는 방법 ---------- */
function quake(c,x,y,r,t){CRA.section(c,x,y,r);c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.fillStyle='rgba(5,8,14,.35)';c.fillRect(x-r,y-r,2*r,2*r);
  var sx=x-r*.52,sy=y-r*.84,u=(t*.4)%1;for(var k=0;k<3;k++){var rr2=((u+k/3)%1)*r*2.1;c.strokeStyle='rgba(255,236,140,'+(.85*(1-rr2/(r*2.1)))+')';c.lineWidth=Math.max(2,r/60);c.beginPath();c.arc(sx,sy,rr2,0,TAU);c.stroke()}c.restore();
  c.fillStyle='#ff6b6b';c.beginPath();for(var p=0;p<10;p++){var a=-Math.PI/2+p*TAU/10,rd=(p%2?.025:.055)*r;c.lineTo(sx+Math.cos(a)*rd,sy+Math.sin(a)*rd)}c.fill();
  [.6,1.3,2.1,2.9,3.7,4.6].forEach(function(a){var px=x+Math.cos(a)*r,py=y+Math.sin(a)*r,d=Math.hypot(px-sx,py-sy)/(r*2.1),on=((t*.4)%1)>d,z=Math.max(7,r*.045);c.fillStyle=on?'#7cf29a':'#5a6574';c.fillRect(px-z,py-z,2*z,2*z);c.strokeStyle='#0d1520';c.lineWidth=2;c.strokeRect(px-z,py-z,2*z,2*z)})}
function crustCut(c,x,y,w,h,y0,t,rigS){var g=c.createLinearGradient(0,y,0,y0);g.addColorStop(0,'#3f7fc0');g.addColorStop(1,'#cfe4f1');c.fillStyle=g;c.fillRect(x,y,w,y0-y);
  CRA.rect(c,x,y0,w,y+h-y0,'crust');var gg=c.createLinearGradient(0,y0-12,0,y0);gg.addColorStop(0,'#6f9a48');gg.addColorStop(1,'#3f6a2e');c.fillStyle=gg;c.fillRect(x,y0-8,w,10)}
concept1('sc-how','#howCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){var y0=120,k=42;crustCut(c,0,0,W,H,y0,t);
    var rx=430;CRA.rig(c,rx,y0+2,1.1);var dl=Math.min(12,(t*4)%16);c.strokeStyle='#e6ebf0';c.lineWidth=6;c.beginPath();c.moveTo(rx,y0);c.lineTo(rx,y0+12*k);c.stroke();c.strokeStyle='#3a3f46';c.lineWidth=2;c.beginPath();c.moveTo(rx,y0);c.lineTo(rx,y0+12*k);c.stroke();
    c.fillStyle='rgba(8,12,18,.72)';c.beginPath();c.roundRect(16,y0+10,150,H-y0-26,14);c.fill();
    for(var d=0;d<=14;d+=2){var yy=y0+d*k;if(yy>H-24)break;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();c.moveTo(136,yy);c.lineTo(162,yy);c.stroke();label(c,d+' km',128,yy+8,'#fff',22,'right',800)}
    tag(c,'가장 깊은 시추공 약 12 km',rx+180,y0+12*k+8,'#ffd60a',28);
    var ex=900,ey=330,er=150;CRA.globe(c,ex,ey,er,{lon:100,lat:20});c.strokeStyle='#ffd60a';c.lineWidth=2;c.beginPath();c.moveTo(ex,ey-er-14);c.lineTo(ex,ey-er+1);c.stroke();
    c.fillStyle='rgba(8,12,18,.72)';c.beginPath();c.roundRect(ex-190,ey+er+12,380,96,14);c.fill();
    label(c,'실제 비율의 지구',ex,ey+er+50,'#e5e9ee',24,'center',800);label(c,'12 km는 선 굵기보다 얇아요',ex,ey+er+86,'#ffd60a',22,'center',800)}
  else if(s===2){var sg=c.createLinearGradient(0,0,0,H);sg.addColorStop(0,'#1b2738');sg.addColorStop(.75,'#3a3a46');sg.addColorStop(1,'#2a2420');c.fillStyle=sg;c.fillRect(0,0,W,H);
    c.fillStyle='#3b322b';c.fillRect(0,640,W,120);CRA.volcano(c,400,250,560,392,t);
    c.fillStyle='rgba(240,236,228,.96)';c.beginPath();c.roundRect(760,400,300,200,18);c.fill();label(c,'화산 분출물',910,440,'#333',26,'center',900);
    for(var j=0;j<11;j++){var bx=800+CR1.hs(j)*220,by=480+CR1.hs(j*3)*90,br=10+10*CR1.hs(j*5),light=j%3===0;var g2=c.createRadialGradient(bx-br*.35,by-br*.4,1,bx,by,br);g2.addColorStop(0,light?'#e8e2d6':'#6a6560');g2.addColorStop(1,light?'#9c9488':'#262322');c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(bx+3,by+br*.6,br,br*.35,0,0,TAU);c.fill();c.fillStyle=g2;c.beginPath();c.ellipse(bx,by,br,br*.8,CR1.hs(j*9)*3,0,TAU);c.fill()}
    tag(c,'어떤 물질인지는 알 수 있어요',W/2,70,'#fff',30);tag(c,'어느 깊이에 어떻게 있는지는 알기 어려워요',W/2,H-30,'#ffb4a8',26)}
  else if(s===3){c.fillStyle='#03060d';c.fillRect(0,0,W,H);stars(c,W,H,60,t);quake(c,560,400,290,t);
    tag(c,'지진',560-150,400-244-44,'#ff6b6b',26);tag(c,'■ 관측소',960,90,'#7cf29a',24);tag(c,'파동이 지구 속을 지나 관측소에 도착해요',W/2,H-28,'#ffd60a',26);label(c,'파동 모양은 단순하게 그림',W-16,40,'#8a96a3',18,'right',700)}
  else{c.fillStyle='#101826';c.fillRect(0,0,W,H);var nm=ok(3)?'지진파':'?';
    [[30,'시추','직접 · 약 12 km까지','#9fd3ff'],[400,'화산 분출물','직접 · 물질의 종류만','#ffb4a8'],[770,nm,'간접 · 지구 속 전체','#ffd60a']].forEach(function(p,i){c.fillStyle='rgba(255,255,255,.06)';c.beginPath();c.roundRect(p[0],60,320,600,18);c.fill();if(i===2){c.strokeStyle='#ffd60a';c.lineWidth=4;c.stroke()}
      c.save();c.beginPath();c.roundRect(p[0],60,320,420,18);c.clip();
      if(i===0){crustCut(c,p[0],60,320,420,190,t);CRA.rig(c,p[0]+160,192,.7);c.strokeStyle='#e6ebf0';c.lineWidth=4;c.beginPath();c.moveTo(p[0]+160,190);c.lineTo(p[0]+160,300);c.stroke()}
      else if(i===1){var vg=c.createLinearGradient(0,60,0,480);vg.addColorStop(0,'#1b2738');vg.addColorStop(1,'#3a3a46');c.fillStyle=vg;c.fillRect(p[0],60,320,420);c.fillStyle='#3b322b';c.fillRect(p[0],440,320,40);CRA.volcano(c,p[0]+160,230,300,212,t)}
      else{c.fillStyle='#03060d';c.fillRect(p[0],60,320,420);quake(c,p[0]+160,280,150,t)}c.restore();
      label(c,p[1],p[0]+160,540,'#fff',34,'center',900);label(c,p[2],p[0]+160,590,p[3],26,'center',800)})}
});

/* ---------- 개념 · 지권의 층상 구조 ---------- */
function section(c,x,y,r,hi){var RE=CR1.RE;CRA.section(c,x,y,r);c.strokeStyle='#5ba6e6';c.lineWidth=3;c.beginPath();c.arc(x,y,r+2,0,TAU);c.stroke();
  if(hi!=null){c.save();c.beginPath();c.arc(x,y,r+3,0,TAU);var b=[[RE,RE-35],[RE-35,RE-CR1.OUT],[RE-CR1.OUT,RE-CR1.INN],[RE-CR1.INN,0]];hi.forEach(function(i){c.arc(x,y,b[i][0]/RE*r,0,TAU,false);if(b[i][1]>0)c.arc(x,y,b[i][1]/RE*r,0,TAU,true)});c.fillStyle='rgba(5,8,14,.66)';c.fill('evenodd');c.restore()}}
concept1('sc-layer','#layerCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),X=330,Y=390,R=300,L=CR1.LAY,RE=CR1.RE;c.fillStyle='#03060d';c.fillRect(0,0,W,H);stars(c,660,H,30,t);
  var dim=s===1?[1,2,3]:s===2?[0,2,3]:s===3?[0,1]:null;section(c,X,Y,R,dim);
  var nm=['지각',ok(4)?'맨틀':'?',ok(5)?'외핵':'?','내핵'];
  [[1,(RE-(35+CR1.OUT)/2)/RE*R],[2,(RE-(CR1.OUT+CR1.INN)/2)/RE*R],[3,0]].forEach(function(p){if((p[0]===1&&s<2)||(p[0]>=2&&s<3))return;tag(c,nm[p[0]],X,Y+p[1]+10,'#fff',24,'rgba(10,12,18,.78)')});
  [[CR1.OUT,'약 2900 km',2],[CR1.INN,'약 5100 km',3]].forEach(function(b){if(s<b[2])return;var r=(RE-b[0])/RE*R;c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.5;c.setLineDash([6,6]);c.beginPath();c.arc(X,Y,r,0,TAU);c.stroke();c.setLineDash([]);tag(c,b[1],X+r*.72+66,Y-r*.72,'#fff',19,'rgba(10,12,18,.72)')});
  label(c,'중심까지 약 6400 km',X,Y+R+46,'#cfd8e3',20,'center',800);
  var bx=690,by=60;
  if(s===1){[[0,'대륙',35],[1,'바다',5]].forEach(function(p){var x=bx+p[0]*210,w=190,k=12;
      if(p[0]){var sg=c.createLinearGradient(0,by,0,by+60);sg.addColorStop(0,'#2d78b4');sg.addColorStop(1,'#123f62');c.fillStyle=sg;c.fillRect(x,by,w,60);label(c,'바닷물',x+w/2,by+40,'#d7ecff',20,'center',800)}else{var kg=c.createLinearGradient(0,by,0,by+60);kg.addColorStop(0,'#4f8cc8');kg.addColorStop(1,'#bcdcef');c.fillStyle=kg;c.fillRect(x,by,w,60);c.fillStyle='#4f7a36';c.fillRect(x,by+52,w,8)}
      CRA.rect(c,x,by+60,w,p[2]*k,'crust');CRA.rect(c,x,by+60+p[2]*k,w,(44-p[2])*k,'mantle');c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([8,6]);c.beginPath();c.moveTo(x,by+60+p[2]*k);c.lineTo(x+w,by+60+p[2]*k);c.stroke();c.setLineDash([]);
      tag(c,p[1]+' 지각',x+w/2,by+60+Math.max(26,p[2]*k/2+10),'#fff',22,'rgba(10,12,18,.7)');tag(c,'약 '+p[2]+' km',x+w/2,by+60+p[2]*k+36,'#ffd60a',22,'rgba(10,12,18,.78)')});
    label(c,'확대(과장)',bx+200,H-22,'#8a96a3',18,'center',700)}
  else if(s===2){var cx2=890,cy2=300,pr=170,f=.82;c.fillStyle='#2b3442';c.beginPath();c.arc(cx2,cy2,pr,0,TAU);c.fill();c.save();c.beginPath();c.moveTo(cx2,cy2);c.arc(cx2,cy2,pr,-Math.PI/2,-Math.PI/2+TAU*f*cl1(t/1.5,0,1));c.closePath();c.clip();CRA.layer(c,cx2,cy2,0,pr,'mantle');c.restore();
    label(c,nm[1],cx2,cy2-10,'#fff',34,'center',900);label(c,'약 80 %',cx2,cy2+36,'#ffd60a',34,'center',900);label(c,'지구 전체 부피에서 차지하는 몫',cx2,cy2+pr+44,'#cfd8e3',22,'center',800);label(c,'고체 · 녹은 바다가 아니에요',cx2,cy2+pr+84,'#ffb4a8',22,'center',800)}
  else if(s===3){[[2,'액체로 추정',90],[3,'고체로 추정',400]].forEach(function(p){CR1.stateBox(c,720,by+p[2],360,200,p[0],t);label(c,nm[p[0]]+' · '+p[1],900,by+p[2]-14,p[0]===2?'#f0a24a':'#f2d68a',28,'center',900)});label(c,'입자 모형은 상태를 비유한 그림',900,H-22,'#8a96a3',18,'center',700)}
  else{c.fillStyle='rgba(255,255,255,.06)';c.beginPath();c.roundRect(700,60,390,620,18);c.fill();[[0,'지각','암석','crust'],[1,'맨틀','지각보다 밀도가 큰 암석','mantle'],[2,'외핵','철·니켈 같은 금속','outer'],[3,'내핵','철·니켈 같은 금속','inner']].forEach(function(p,i){var yy=110+i*140;c.save();c.beginPath();c.roundRect(720,yy-34,70,70,12);c.clip();CRA.rect(c,720,yy-34,70,70,p[3]);c.restore();label(c,p[1],810,yy-2,'#fff',28,'left',900);label(c,p[2],810,yy+30,'#cfd8e3',20,'left',700)});
    arrow(c,1060,90,1060,600,'#ffd60a',6);label(c,'밀도가 커져요',1050,650,'#ffd60a',22,'right',900)}
});

/* ---------- 표지: 산과 바다, 그 아래 아직 모르는 땅속 (층·경계·이름 없음) ---------- */
COVER=function(c,W,H,t){
  c.fillStyle='#04070d';c.fillRect(0,0,W,H);
  var k=1080/1120,top=600-460*k;c.save();c.translate(860,0);c.beginPath();c.rect(0,0,W-860,H);c.clip();
  var g0=c.createLinearGradient(0,0,0,top+10);g0.addColorStop(0,'#03050d');g0.addColorStop(1,'#03050d');c.fillStyle=g0;c.fillRect(0,0,W-860,top+4);
  c.save();c.translate(0,top);c.scale(k,k);CRA.scene(c,t,{space:1,wind:false});c.restore();
  CRA.soil(c,0,top+372*k,W-860,H-(top+372*k),{fade:[60,300]});c.restore();
  c.fillStyle='rgba(255,255,255,'+(.18+.1*Math.sin(t*1.5))+')';c.font='900 150px Pretendard Variable';c.textAlign='center';c.fillText('?',1700,740);
  var sh=c.createLinearGradient(0,0,1100,0);sh.addColorStop(0,'rgba(4,7,13,1)');sh.addColorStop(.75,'rgba(4,7,13,.85)');sh.addColorStop(1,'rgba(4,7,13,0)');c.fillStyle=sh;c.fillRect(0,0,1100,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){c.fillStyle='#03060d';c.fillRect(0,0,w,h);stars(c,w,h,30,t);CRA.globe(c,w/2,h/2+6,88,{lon:122,lat:14,atm:.07});[['geo',60,230],['hyd',w-60,230],['atm',w-60,70],['bio',60,70],['ext',w/2,34]].forEach(function(p){c.save();c.translate(p[1],p[2]);c.scale(.5,.5);node(c,p[0],0,0,66,t,false);c.restore()})},
 function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var A=[90,150],B=[w/2,70],C=[w-90,150];c.strokeStyle='rgba(124,242,154,'+(.5+.3*Math.sin(t*3))+')';c.lineWidth=7;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(C[0],C[1]);c.stroke();[[A,'hyd'],[B,'geo'],[C,'atm']].forEach(function(p){c.save();c.translate(p[0][0],p[0][1]);c.scale(.62,.62);node(c,p[1],0,0,66,t,false);c.restore()});label(c,'강물이 땅을 깎아요',w*.27,h-44,'#9fd3ff',19,'center',800);label(c,'화산재가 기온을 낮춰요',w*.73,h-16,'#cfe7ff',19,'center',800)},
 function(c,w,h,t){c.fillStyle='#03060d';c.fillRect(0,0,w,h);var r=Math.min(h*.42,108);section(c,r+22,h/2,r,null);[['지각 · 가장 얇음','#d9a26a'],['맨틀 · 가장 큼','#e0884f'],['외핵 · 액체(추정)','#f0a24a'],['내핵 · 고체(추정)','#f2d68a']].forEach(function(p,i){label(c,p[0],2*r+46,h/2-66+i*46,p[1],19,'left',900)})}
];
}catch(e){console.error(e)}
runScenes();
