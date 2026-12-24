/* 생식과 유전 5차시 「생식세포 형성 과정」 · 장면 그림과 실험 연결
   실험: rp5-core.js 의 RP5.createGen · createMeio (염색체·세포 그림은 rp3-core.js 의 RP3)
   과학 약속: DNA 복제는 한 번, 분열은 연속 두 번. 첫 번째 분열에서 상동염색체, 두 번째 분열에서 염색분체가 분리된다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-gen','#gnCv','#gnLog','#gnRe',function(){return RP5.createGen()});
bindLab('sc-div','#moCv','#moLog','#moRe',function(){return RP5.createMeio()});
}catch(e){console.error(e)}

try{
var E3=RP3,G=RP5,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}
function put(c,x,y,s,p,o){c.save();c.translate(x,y);c.scale(s,s);E3.draw(c,p,o);c.restore()}
function ez5(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function put5(c,x,y,s,p,o){c.save();c.translate(x,y);c.scale(s,s);G.draw(c,p,o);c.restore()}
/* 체세포 모형: 핵 속에 n 대신 수만 적음 */
function body5(c,x,y,r,col,label){el3(c,x,y,r,r*.86,'rgba(92,190,140,.2)',col,6);el3(c,x,y,r*.55,r*.5,'rgba(138,98,196,.35)','#b79be0',4);T3(c,label,x,y+16,'#fff',46,'center',900,r*1.05)}
/* 도입: 부모의 체세포와 자손 */
concept3('sc-look','#lkCv',function(c,s,t,u){
  T3(c,'사람의 체세포 속 염색체 수',560,70,'#fff',40,'center',900,1000);
  body5(c,290,240,130,'#5fb6f2','46개');body5(c,830,240,130,'#f27fb4','46개');
  T3(c,'아버지의 체세포',290,410,'#9fd3ff',36);T3(c,'어머니의 체세포',830,410,'#ffb3d6',36);
  if(s>=2){arrow(c,360,430,480,510,'#ffd60a',9);arrow(c,760,430,640,510,'#ffd60a',9);
    body5(c,560,590,116,'#ffd60a','?');T3(c,'자손의 체세포',850,602,'#ffd60a',36)}
  if(s>=3){bx3(c,20,540,370,150,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,'46 + 46 = 92?',205,606,'#ffd60a',44,'center',900,340);T3(c,'정말 그럴까?',205,662,'#fff',34)}
});
/* 생식과 생식세포 */
concept3('sc-c1','#c1Cv',function(c,s,t,u,ok){
  if(s<=1){
    G.egg(c,330,330,150);G.sperm(c,620,330,1.5,Math.PI,t);
    T3(c,'어머니의 유전정보',300,560,'#ffb3d6',38);T3(c,'아버지의 유전정보',780,560,'#9fd3ff',38);
    if(s===1)T3(c,'자신의 유전정보를 자손에게 전달해요',560,680,'#ffd60a',40,'center',800,1000);
  }else if(s===2){
    bx3(c,40,90,500,580,24,'#1d2334','#f27fb4',3);bx3(c,580,90,500,580,24,'#14263a','#5fb6f2',3);
    T3(c,'암컷의 생식기관',290,160,'#ffb3d6',40);T3(c,'수컷의 생식기관',830,160,'#9fd3ff',40);
    G.egg(c,290,390,140);
    [[760,300,-.5],[900,390,.3],[780,480,.1]].forEach(function(v,i){G.sperm(c,v[0]+Math.sin(t*1.3+i)*8,v[1],1,v[2],t+i)});
    T3(c,'난자',290,620,'#fff',46,'center',900);T3(c,'정자',830,620,'#fff',46,'center',900);
  }else if(s===3){
    var k=ez5(u*.6),m=ez5(u*.6-1);
    T3(c,'연속해서 두 번 분열',560,70,'#ffd60a',42);
    dcell(c,560,170,110,66,[0,1,2,3]);
    c.save();c.globalAlpha=k;arrow(c,470,230,340,300,'#ffd60a',8);arrow(c,650,230,780,300,'#ffd60a',8);
    dcell(c,300,380,110,66,[0,1]);dcell(c,820,380,110,66,[2,3]);c.restore();
    c.save();c.globalAlpha=m;[[300,160,440],[820,680,960]].forEach(function(v){arrow(c,v[0]-60,450,v[1],540,'#7cf29a',8);arrow(c,v[0]+60,450,v[2],540,'#7cf29a',8)});
    [160,440,680,960].forEach(function(x){G.cell(c,x,620,100,62,[0,1])});c.restore();
    T3(c,'첫 번째',560,330,'#ffd60a',34);T3(c,'두 번째',560,520,'#7cf29a',34);
    T3(c,'생식세포',560,736,'#fff',34);
  }else{
    var rep=ez5(u*.35);
    put5(c,560,400,.9,rep*.95,{t:t});
    T3(c,'첫 번째 분열 전에 DNA 복제 1번',560,70,'#7cf29a',42,'center',800,1000);
  }
});
/* 염색체가 두 가닥인 세포(DNA 복제 뒤~첫 번째 분열 뒤) */
function dcell(c,x,y,rx,ry,L){el3(c,x,y,rx,ry,'rgba(92,190,140,.18)','#7fd9a8',5);L.forEach(function(i,k){E3.chromo(c,x+(k-(L.length-1)/2)*42,y-2,i,.4)})}
function quad(c,s,u,t,P,prog,all){
  P.forEach(function(v,i){
    var on=s===i+1||s===0||s>=all;
    bx3(c,v[0]-262,v[1]-182,524,348,18,'#102235',on&&s>0&&s<all?'#ffd60a':'#2d4560',on&&s>0&&s<all?5:2);
    c.save();c.globalAlpha=on?1:.3;
    var p=v[2];if(s===i+1)p=prog(i,ez5(u*.4));
    put5(c,v[0],v[1]+22,v[4]||.44,p,{t:t});
    T3(c,v[3],v[0]-240,v[1]-138,'#fff',36,'left',900);c.restore()});
}
/* 감수 1분열 */
concept3('sc-c2','#c2Cv',function(c,s,t,u,ok){
  var P=[[285,205,1.999,'전기'],[835,205,3,'중기'],[285,555,3.62,'후기'],[835,555,5,'말기']];
  quad(c,s,u,t,P,function(i,k){return [1+k*.999,2+k,3+k*.8,4+k][i]},5);
  if(s>=1)T3(c,ok(2)?'2가 염색체':'짝을 지음',520,67,'#ffd60a',30,'right',900,300);
  if(s>=3)T3(c,ok(3)?'상동염색체 분리':'양쪽으로 이동',520,417,'#7cf29a',30,'right',900,300);
  if(s>=4)T3(c,'4개 → 2개씩',1070,417,'#ffd60a',30,'right',900,300);
});
/* 감수 2분열 */
concept3('sc-c3','#c3Cv',function(c,s,t,u,ok){
  var k=ez5(u*.4),p=s<=1?5:s===2?5+k*.999:s===3?6+k*.85:s===4?6.85+k*1.15:8;
  put5(c,560,400,1,p,{t:t});
  var name=['세포 2개','DNA 복제 없이 시작','중기','후기','말기','딸세포 4개'][Math.min(s,5)];
  T3(c,name,560,60,'#fff',42,'center',900);
  if(s>=3&&s<4)T3(c,ok(4)?'염색분체 분리':'양쪽으로 이동',560,720,'#7cf29a',40,'center',800,900);
  if(s>=5)T3(c,'염색체 2개 → 2개 (그대로)',560,720,'#ffd60a',40,'center',900,900);
});
/* 정자와 난자 */
concept3('sc-c4','#c4Cv',function(c,s,t,u){
  if(s<4){
    bx3(c,30,40,520,660,24,'#14263a',s===1?'#ffd60a':'#2d4560',s===1?5:2);bx3(c,570,40,520,660,24,'#1d2334',s===2?'#ffd60a':'#2d4560',s===2?5:2);
    T3(c,'남자',290,108,'#9fd3ff',46,'center',900);T3(c,'여자',830,108,'#ffb3d6',46,'center',900);
    if(s<1)[[180,270],[400,270],[180,460],[400,460]].forEach(function(v){el3(c,v[0],v[1],76,72,'rgba(127,181,234,.45)','#e8f4ff',4)});
    else [[170,260],[410,260],[170,470],[410,470]].forEach(function(v,i){G.sperm(c,v[0]+28+Math.sin(t*1.3+i)*6,v[1],1,-.2+i*.1,t+i)});
    T3(c,s>=1?'4개 모두 정자':'만들어진 세포 4개',290,650,'#fff',40,'center',900,480);
    if(s<2){[[720,270],[940,270],[720,460],[940,460]].forEach(function(v){el3(c,v[0],v[1],76,72,'rgba(232,172,108,.55)','#fff0d8',4)});T3(c,'만들어진 세포 4개',830,650,'#fff',40,'center',900,480)}
    else{G.egg(c,780,330,140);[[990,190],[1010,330],[975,470]].forEach(function(v){c.save();c.globalAlpha=.55;el3(c,v[0],v[1],36,33,'rgba(232,172,108,.45)','#fff0d8',3);dt3(c,v[0]+6,v[1]-4,10,'#8a62c4');c.restore()});
      T3(c,'난자 1개',780,560,'#ffd60a',40,'center',900);T3(c,'나머지 3개는 없어짐',830,650,'#fff',36,'center',800,480)}
    if(s>=3){bx3(c,170,694,780,60,18,'rgba(5,14,24,.96)','#7cf29a',3);T3(c,'생식에 이용되고, 다시 분열하지 않아요',560,736,'#7cf29a',36,'center',900,750)}
  }else{
    var k=ez5(u*.5);
    G.sperm(c,mix5(160,330,k),260,1.2,0,t);G.egg(c,560,260,130);
    T3(c,'정자 23개',220,470,'#9fd3ff',42,'center',900);T3(c,'난자 23개',830,270,'#ffb3d6',42,'left',900);
    arrow(c,560,420,560,500,'#ffd60a',10);
    body5(c,560,610,108,'#ffd60a','46개');
    T3(c,'부모와 같은 수',880,620,'#7cf29a',40,'center',900,380);
  }
});
function mix5(a,b,k){return a+(b-a)*k}
/* 표지: 난자와 정자 (수·기호 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a2f52');g.addColorStop(1,'#07121f');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<40;i++){var x=(i*233+t*8*(1+i%3))%W,y=(i*151)%H;dt3(c,x,y,2+i%3,'rgba(190,215,255,.22)')}
  G.egg(c,1500+Math.sin(t*.5)*10,390+Math.cos(t*.4)*8,230);
  [[1060,230,.35,1.25,0],[1010,590,-.3,1.1,1],[1170,420,0,1,2],[760,660,-.12,.9,3],[1110,110,.55,.85,4]].forEach(function(v){
    var k=(t*.07+v[4]*.21)%1,dx=Math.cos(v[2]),dy=Math.sin(v[2]);
    c.save();c.globalAlpha=Math.min(1,k*6,(1-k)*6);G.sperm(c,v[0]-dx*90+dx*k*170,v[1]-dy*90+dy*k*170+Math.sin(t*2+v[4])*6,v[3],v[2],t+v[4]);c.restore()});
};
function endBg5(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg5(c,w,h);var k=(t*.4)%2.4;put5(c,248,150,.4,k<1?3+k:k<2?4+(k-1):5,{t:t})},
  function(c,w,h,t){endBg5(c,w,h);var k=Math.min(2,(t*.4)%2.8);put5(c,248,150,.47,6+k,{t:t})},
  function(c,w,h,t){endBg5(c,w,h);G.egg(c,300,150,82);var k=(t*.35)%1;G.sperm(c,50+k*140,150,.8,0,t)}
];
}catch(e){console.error(e)}
runScenes();
