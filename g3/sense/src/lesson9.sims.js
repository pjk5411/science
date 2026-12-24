/* 자극과 반응 9차시 「호르몬」 · 장면 그림과 실험 연결
   실험: se9-core.js 의 SE9.createBlood · createEffect · createSignal (글씨·뇌는 SE1, 몸 윤곽은 SE7)
   과학 약속: 빈칸 정답은 열리기 전에 개념 그림에 쓰지 않는다. 호르몬은 혈액 전체에 퍼지고 표적세포만 반응한다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight;var im=e.querySelector('img');if(im)im.onload=function(){log.scrollTop=log.scrollHeight}});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-flow','#flCv','#flLog','#flRe',function(){return SE9.createBlood()});
bindLab('sc-effect','#efCv','#efLog','#efRe',function(){return SE9.createEffect()});
bindLab('sc-signal','#sgCv','#sgLog','#sgRe',function(){return SE9.createSignal()});
}catch(e){console.error(e)}

try{

var TAU=6.28318,E=SE1,H=SE9,S7=SE7,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ss=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  var m={};
  function frame(t,dt){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok,function(k,v){if(m[k]==null)m[k]=v;m[k]+=(v-m[k])*Math.min(1,dt*3);return m[k]});c.restore()}
  var last=0;
  function lp(ts){if(!t0)t0=ts;var t=(ts-t0)/1000,dt=Math.min(.1,t-last);last=t;tt=t;frame(t,dt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;last=0;m={};cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt,0)}});
}


/* 도입 */
function ruler(c,x,y0,y1){bx(c,x-30,y0,60,y1-y0,8,'#e9d8a6','#8a6d2a',3);c.strokeStyle='#5c4614';c.lineWidth=2;for(var y=y0+16,i=0;y<y1-6;y+=16,i++){c.beginPath();c.moveTo(x-30,y);c.lineTo(x-30+(i%5?14:30),y);c.stroke()}}
function ball(c,x,y,r){E.dot(c,x,y,r,rg(c,x-r*.3,y-r*.3,2,r,[[0,'#fff'],[1,'#c9cfdc']]));c.strokeStyle='#c0392b';c.lineWidth=r*.09;c.beginPath();c.arc(x-r*1.15,y,r*.95,-.75,.75);c.stroke();c.beginPath();c.arc(x+r*1.15,y,r*.95,Math.PI-.75,Math.PI+.75);c.stroke()}
concept('sc-look','#lkCv',function(c,W,H_,s,t){
  if(s<=1){var g=(t*.2)%1.25,p=Math.min(1,g),k=.56+.2*p,top=690-690*k;
    ruler(c,800,110,690);S7.body(c,460,top,k,{plain:true});
    c.strokeStyle='#ffd60a';c.lineWidth=5;c.setLineDash([14,10]);c.beginPath();c.moveTo(460,top);c.lineTo(770,top);c.stroke();c.setLineDash([]);
    E.pill(c,'여러 해에 걸쳐 자람',300,60,'#7cf29a',40)}
  else if(s===2){var q=(t*.14)%1,n=Math.round(8+10*Math.sin(Math.PI*q));
    bx(c,100,290,920,180,70,'#6d1f25','#c4544c',8);
    for(var i=0;i<n;i++)H.hexa(c,150+((i*7)%18)*47+((t*40)%40),340+(i%3)*40,18);
    T(c,'혈관',560,260,'#ff9d8f',44,'center',900);H.hexa(c,420,546,18);T(c,'포도당',450,562,'#fff',40,'left',800);
    E.pill(c,'늘었다가 다시 줄어듦',560,690,'#ffd60a',44)}
  else if(s===3){var u=(t*.45)%1.3,a=Math.min(1,u);
    ball(c,960-a*470,200+a*130,56);SE5.hand(c,220+Math.max(0,Math.min(1,(u-.25)*2.2))*180,380,1,1.45,{arm:420});
    E.pill(c,'눈 깜짝할 사이의 반응',560,690,'#9fd3ff',44)}
  else{ruler(c,200,120,620);S7.body(c,400,620-690*.66,.66,{plain:true});T(c,'?',720,380+Math.sin(t*3)*16,'#ffd60a',170);T(c,'무엇이 조절할까?',760,520,'#fff',56,'center',900,600)}
});
/* 개념 1: 과정 */
var CX=[[250,'a'],[560,'b'],[870,'a']];
concept('sc-c1','#c1Cv',function(c,W,Hh,s,t,ok){
  H.vessel(c,t);H.gland(c,330,96,'a',t);
  if(s>=2)for(var i=0;i<48;i++){var p=H.at(i*H.LEN/48+t*90),o=((i*13)%7-3)*5;H.horm(c,p[0]+p[2]*o,p[1]+p[3]*o,'a',9)}
  if(s>=3)[[130,300],[560,440],[990,300]].forEach(function(q){c.save();c.strokeStyle='#ffd60a';c.lineWidth=5;c.setLineDash([12,9]);c.lineDashOffset=-t*16;c.beginPath();c.arc(q[0],q[1],56,0,TAU);c.stroke();c.restore()});
  if(s>=3)T(c,'어디서나 거의 같은 농도',560,312,'#ffd60a',40,'center',900,600);
  var on=s>=4;CX.forEach(function(q){c.strokeStyle='rgba(196,84,76,.55)';c.lineWidth=10;c.beginPath();c.moveTo(q[0],482);c.lineTo(q[0],512);c.stroke();var r=on&&q[1]==='a';c.save();if(on&&!r)c.globalAlpha=.55;H.cell(c,q[0],560,.9,q[1],r?1:0,r);c.restore();
    if(on)T(c,r?'반응함':'반응 없음',q[0],664,r?'#ffd60a':'#8fa0b8',34,'center',900)});
  if(ok(1))E.pill(c,'내분비샘',560,72,'#ffb4a8',38);if(ok(2))E.pill(c,'혈액',560,232,'#ff9d8f',36);if(ok(3))E.pill(c,'● 호르몬의 표적세포',560,722,'#ffd60a',36);
});
/* 개념 2: 종류와 기능 */
function arrowY(c,x,y0,y1,col){var d=y1>y0?1:-1;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=14;c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1-d*24);c.stroke();c.beginPath();c.moveTo(x,y1);c.lineTo(x-18,y1-d*30);c.lineTo(x+18,y1-d*30);c.closePath();c.fill()}
concept('sc-c2','#c2Cv',function(c,W,Hh,s,t,ok){
  H.organs(c,190,26,.98,s<=1?'pit':s===2?'thy':'pan');
  bx(c,420,120,680,520,18,'rgba(255,255,255,.04)','rgba(255,255,255,.22)',2);
  if(s<=1){var p=(Math.sin(t*1.1)+1)/2;H.bone(c,600,390,190+70*p);H.muscle(c,860,390,210+60*p,10*p);T(c,'뇌하수체 → 성장호르몬',760,184,'#7cf29a',36,'center',900,640);T(c,'뼈',600,600,'#fff',34,'center',900);T(c,'근육',860,600,'#fff',34,'center',900)}
  else if(s===2){T(c,'갑상샘 → 타이록신',760,184,'#ff9d8f',36,'center',900,640);H.cell(c,760,380,2,'x',0,false);
    for(var i=0;i<6;i++){var u=(t*.45+i/6)%1;c.strokeStyle='rgba(255,140,90,'+(1-u)+')';c.lineWidth=5;var hx=620+i*56;c.beginPath();c.moveTo(hx,300-u*70);c.bezierCurveTo(hx-14,284-u*70,hx+14,268-u*70,hx,252-u*70);c.stroke()}
    T(c,'세포',760,540,'#fff',34,'center',900);if(ok(4))T(c,'세포호흡 촉진',760,602,'#ffd60a',38,'center',900)}
  else{var n=15,dir=0;if(s===4){dir=-1;n=Math.round(22-7*((t*.25)%1))}else if(s>=5){dir=1;n=Math.round(9+7*((t*.25)%1))}
    T(c,s===3?'혈액 속 포도당':s===4?'이자 → 인슐린':'이자 → 글루카곤',760,184,s===3?'#ffd60a':s===4?'#9fd3ff':'#c9b6ff',36,'center',900,640);
    bx(c,450,270,620,150,56,'#6d1f25','#c4544c',7);for(var j=0;j<n;j++){var col=(j*7)%22;H.hexa(c,488+(col%11)*52+(col>10?26:0)+Math.sin(t*2+j)*4,315+(col>10?58:0),16)}
    if(dir){arrowY(c,640,dir<0?470:570,dir<0?570:470,'#ffd60a');T(c,ok(5)?(dir<0?'혈당량 낮춤':'혈당량 높임'):'',850,534,'#fff',42,'center',900,360)}
    else if(ok(5))T(c,'혈당량 = 포도당의 농도',760,540,'#fff',40,'center',900,640)}
  T(c,'단순하게 나타낸 모형',760,696,'rgba(255,255,255,.6)',26,'center',700,640);
});
/* 개념 3: 신경과 비교 */
concept('sc-c3','#c3Cv',function(c,W,Hh,s,t){
  var X=[30,310,700],Wd=[270,380,390];
  bx(c,X[1],40,Wd[1],90,14,'#1d4a30','#8fe3a0',3);bx(c,X[2],40,Wd[2],90,14,'#4a3d0a','#ffd60a',3);
  T(c,'신경',500,100,'#8fe3a0',48,'center',900);T(c,'호르몬',895,100,'#ffd60a',48,'center',900);
  [['전달하는 길','뉴런','혈액'],['빠르기','빠름','느림'],['작용 범위','좁음','넓음'],['효과','곧 사라짐','오래 지속']].forEach(function(r,i){
    var y=150+i*148,on=s>i,now=s===i+1;
    bx(c,X[0],y,Wd[0],132,14,now?'#3b3b52':'rgba(255,255,255,.07)',now?'#ffd60a':'rgba(255,255,255,.2)',now?4:2);T(c,r[0],X[0]+Wd[0]/2,y+80,'#fff',38,'center',900,Wd[0]-20);
    [1,2].forEach(function(j){bx(c,X[j],y,Wd[j],132,14,'rgba(255,255,255,.05)',now?'#ffd60a':'rgba(255,255,255,.2)',now?3:2);T(c,on?r[j]:'?',X[j]+Wd[j]/2,y+84,on?'#fff':'#6b7890',on?48:52,'center',900,Wd[j]-24)});
  });
});
/* 개념 4: 분비량과 건강 */
function gauge(c,y,name,col,lo,hi,on,v){
  c.save();if(!on)c.globalAlpha=.35;
  bx(c,30,y,1060,196,16,'rgba(255,255,255,.05)',on?col:'rgba(255,255,255,.2)',on?3:2);
  T(c,name,60,y+52,col,40,'left',900,400);
  var x0=300,x1=820;bx(c,x0,y+80,170,30,8,'#35507a');bx(c,x0+175,y+80,170,30,8,'#2f7a4a');bx(c,x0+350,y+80,170,30,8,'#8a3f3a');
  var mx=x0+260+v*220;c.beginPath();c.moveTo(mx,y+76);c.lineTo(mx-14,y+52);c.lineTo(mx+14,y+52);c.closePath();c.fillStyle='#fff';c.fill();
  T(c,'적게',x0+85,y+148,'#9fb8e8',30,'center',800);T(c,'알맞게',x0+260,y+148,'#7cf29a',30,'center',800);T(c,'많이',x0+435,y+148,'#ffb4a8',30,'center',800);
  lo.forEach(function(s,i){T(c,s,160,y+108+i*40,'#cfe0ff',32,'center',900,250)});hi.forEach(function(s,i){T(c,s,956,y+108+i*40,'#ffd0c8',32,'center',900,250)});
  c.restore()}
concept('sc-c4','#c4Cv',function(c,W,Hh,s,t){
  var v=Math.sin(t*.9);
  gauge(c,30,'성장호르몬','#7cf29a',s>=2?['소인증']:[],s>=2?['거인증','말단비대증']:[],s<=1||s===2,s<=1?v*.3:s===2?v:0);
  gauge(c,246,'타이록신','#ff9d8f',s>=3?['갑상샘기능','저하증']:[],s>=3?['갑상샘기능','항진증']:[],s<=1||s===3,s<=1?v*.3:s===3?v:0);
  gauge(c,462,'인슐린','#9fd3ff',s>=4?['당뇨병']:[],[],s<=1||s===4,s<=1?v*.3:s===4?-.55-.45*Math.abs(v):0);
  if(s>=4)T(c,'분비되어도 제대로 작용하지 못해도 당뇨병이 생겨요',560,692,'#ffd0c8',30,'center',900,1040);
  T(c,'분비량을 나타낸 모형 · 실제 양이 아니에요',560,740,'rgba(255,255,255,.6)',28,'center',700,900);
});

COVER=function(c,W,H_,t){
  c.fillStyle=lg(c,0,0,W,H_,[[0,'#0a1020'],[1,'#202a40']]);c.fillRect(0,0,W,H_);
  c.fillStyle=rg(c,1430,460,60,620,[[0,'rgba(120,230,170,.22)'],[1,'rgba(120,230,170,0)']]);c.fillRect(0,0,W,H_);
  for(var i=0;i<36;i++){c.globalAlpha=.12+.16*Math.sin(t*1.1+i);E.dot(c,(i*233+t*6)%1920,60+(i*89)%640,3,'#cfe0ff')}c.globalAlpha=1;
  var g=(t*.12)%1.3,p=Math.min(1,g),k=.66+.16*p,top=730-690*k;
  ruler(c,1680,120,730);S7.body(c,1360,top,k,{plain:true});
  c.strokeStyle='rgba(255,214,10,.9)';c.lineWidth=5;c.setLineDash([16,12]);c.beginPath();c.moveTo(1360,top);c.lineTo(1650,top);c.stroke();c.setLineDash([]);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);c.save();c.translate(8,10);c.scale(.43,.4);H.vessel(c,t);H.gland(c,330,96,'a',t);for(var i=0;i<30;i++){var p=H.at(i*H.LEN/30+t*90);H.horm(c,p[0],p[1],'a',13)}H.cell(c,300,590,1,'a',1,true);H.cell(c,800,590,1,'b',0,false);c.restore()},
  function(c,w,h,t){endBg(c,w,h);var k=Math.floor(t/1.8)%3;H.organs(c,140,8,.43,['pit','thy','pan'][k]);T(c,['성장호르몬','타이록신','인슐린·글루카곤'][k],366,150,['#7cf29a','#ff9d8f','#ffd60a'][k],32,'center',900,250)},
  function(c,w,h,t){endBg(c,w,h);T(c,'신경',20,70,'#8fe3a0',32,'left',900);T(c,'호르몬',20,200,'#ffd60a',32,'left',900);var a=(t%5);
    [[50,'#8fe3a0',function(x){return x>.4&&x<1.2?1:0}],[180,'#ffd60a',function(x){return x<1.6?0:x<2.4?(x-1.6)/.8:x<4.4?1:Math.max(0,1-(x-4.4)/.6)}]].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=7;c.lineJoin='round';c.beginPath();for(var u=0;u<=a;u+=.05){var x=150+u*66,y=q[0]+80-70*q[2](u);if(u)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke()});T(c,'시간 →',480,294,'#8fa0b8',24,'right',700)}
];

}catch(e){console.error(e)}
runScenes();
