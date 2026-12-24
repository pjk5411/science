/* 생식과 유전 9차시 「멘델의 유전 원리 (1)」 · 장면 그림과 실험 연결
   실험: rp9-core.js 의 RP9.createSplit · createSquare · createChip (씨 그림은 RP8, 글씨는 RP3)
   과학 약속: 우성 ≠ 좋다. 분리의 법칙 = 대립유전자가 생식세포로 나뉘어 들어감(3 : 1 자체가 아님).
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
bindLab('sc-split','#spCv','#spLog','#spRe',function(){return RP9.createSplit()});
bindLab('sc-square','#sqCv','#sqLog','#sqRe',function(){return RP9.createSquare()});
bindLab('sc-chip','#chCv','#chLog','#chRe',function(){return RP9.createChip()});
}catch(e){console.error(e)}

try{
var E3=RP3,K=RP8,N9=RP9,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}
function ez9(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function note(c,str,y,col,px){bx3(c,110,y-10,900,80,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,str,560,y+44,col||'#ffd60a',px||40,'center',900,860)}
function all9(k){return [k,k,k,k,k,k]}
function parents(c,gen){
  T3(c,'부모 (순종)',150,110,'#cfd8ea',36,'center',800,240);
  K.seed(c,400,96,52,'Y',{name:true});T3(c,'×',560,120,'#ffd60a',70,'center',900);K.seed(c,720,96,52,'G',{name:true});
}
/* 도입 */
concept3('sc-look','#lkCv',function(c,s,t,u){
  parents(c);
  if(s>=1){arrow(c,560,170,560,235,'#ffd60a',12);T3(c,'자손 1대',150,320,'#fff',40,'center',900,240);K.pod(c,570,305,520,all9('Y'),{name:true,h:60})}
  if(s>=2){arrow(c,560,385,560,450,'#ffd60a',12);T3(c,'자손 2대',150,535,'#fff',40,'center',900,240);K.seed(c,460,520,56,'Y',{name:true});K.seed(c,680,520,56,'G',{name:true})}
  if(s>=3)note(c,'어떤 규칙이 있을까?',650);
});
/* 우성 · 열성 */
concept3('sc-c1','#c1Cv',function(c,s,t,u,ok){
  parents(c);
  arrow(c,560,170,560,250,'#ffd60a',12);
  T3(c,'자손 1대',150,345,'#fff',40,'center',900,240);K.pod(c,570,330,620,all9('Y'),{name:true,h:74});
  if(s>=1){bx3(c,120,450,420,150,20,'rgba(255,214,10,.16)','#ffd60a',4);T3(c,'노란색',330,510,'#ffe680',46,'center',900);T3(c,ok(1)?'우성':'표현돼요',330,572,'#fff',40,'center',900)}
  if(s>=2){bx3(c,580,450,420,150,20,'rgba(143,209,79,.14)','#8fd14f',4);T3(c,'초록색',790,510,'#b8ec86',46,'center',900);T3(c,'열성',790,572,'#fff',40,'center',900)}
  if(s===3)note(c,ok(2)?'우열의 원리':'한 가지 형질만 나타나요',650);
  if(s>=4)note(c,'우성은 「더 좋다」는 뜻이 아니에요',650,'#ff9d8f');
});
/* 유전자 기호 */
concept3('sc-c2','#c2Cv',function(c,s,t,u,ok){
  var X=[200,560,920],A=['YY','Yy','yy'],i;
  for(i=0;i<3;i++){
    el3(c,X[i],250,150,175,'rgba(150,200,255,.12)','rgba(200,225,255,.8)',4);
    if(s>=2){N9.chr(c,X[i]-48,260,A[i][0],0,1.05);N9.chr(c,X[i]+48,260,A[i][1],1,1.05)}
    else{chroBand(c,X[i]-48,260,0);chroBand(c,X[i]+48,260,1)}
    if(s>=3){T3(c,A[i],X[i],500,'#fff',64,'center',900)}
    if(s>=4){K.seed(c,X[i],580,46,i===2?'G':'Y',{name:true})}
  }
  if(s<=1)note(c,'같은 위치에 있는 대립유전자',620);
  if(s===2)note(c,'Y 노란색 · y 초록색',620);
  if(s===3){T3(c,ok(3)?'유전자형':'대립유전자의 구성',560,620,'#ffd60a',44,'center',900)}
  if(s>=4){T3(c,ok(4)?'표현형':'겉으로 드러나는 색',560,700,'#ffd60a',44,'center',900)}
});
function chroBand(c,x,y,col){var P=col?['#97285e','#f27fb4']:['#155a96','#5fb6f2'];bx3(c,x-29,y-110,58,220,29,P[1],P[0],4);bx3(c,x-35,y-56,70,62,12,'#fff','#1c2a10',3);T3(c,'?',x,y-9,'#14200a',44,'center',900)}
/* 생식세포 → 수정 */
concept3('sc-c3','#c3Cv',function(c,s,t,u,ok){
  var k=ez9((u*.45)%1.5);
  if(s<=2){
    T3(c,'자손 1대 (Yy)',560,62,'#fff',42,'center',900);
    el3(c,560,240,160,145,'rgba(150,200,255,.12)','rgba(200,225,255,.8)',4);
    el3(c,260,560,130,125,'rgba(150,200,255,.12)','rgba(200,225,255,.8)',4);el3(c,860,560,130,125,'rgba(150,200,255,.12)','rgba(200,225,255,.8)',4);
    var m=s>=1?k:0;
    N9.chr(c,515+(260-515)*m,240+(560-240)*m,'Y',0,.95);N9.chr(c,605+(860-605)*m,240+(560-240)*m,'y',1,.95);
    T3(c,'생식세포',260,725,'#cfd8ea',34,'center',800);T3(c,'생식세포',860,725,'#cfd8ea',34,'center',800);
    if(s===2){bx3(c,385,470,350,90,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,ok(5)?'분리의 법칙':'나뉘어 들어가요',560,528,'#ffd60a',38,'center',900,330)}
  }else if(s===3){
    T3(c,'한쪽 생식세포',220,62,'#ffd9a8',40,'center',900);T3(c,'다른 쪽 생식세포',900,62,'#9fe8c4',40,'center',900);
    var i,al=['Y','y'];for(i=0;i<2;i++){gam(c,220,200+i*220,al[i]);gam(c,900,200+i*220,al[i])}
    var P=[[0,0],[0,1],[1,0],[1,1]],n=Math.floor(t/1.8)%4,m3=ez9(((t/1.8)%1)*1.6),a=P[n][0],b=P[n][1];
    gam(c,220+(505-220)*m3,200+a*220+(310-200-a*220)*m3,al[a]);gam(c,900+(615-900)*m3,200+b*220+(310-200-b*220)*m3,al[b]);
    note(c,'수정: 우연히 만나 다시 쌍',640);
  }else{
    T3(c,'자손 2대',560,70,'#fff',46,'center',900);
    var G=['YY','Yy','Yy','yy'];for(var j=0;j<4;j++){var x=170+j*260;K.seed(c,x,240,82,j===3?'G':'Y',{name:true});T3(c,G[j],x,400,'#fff',52,'center',900)}
    bx3(c,60,450,740,6,3,'#ffd60a');T3(c,'노란색 3',430,520,'#ffe680',46,'center',900);bx3(c,860,450,200,6,3,'#8fd14f');T3(c,'초록색 1',950,520,'#b8ec86',46,'center',900);
    note(c,'약 3 : 1',620,null,52);
  }
});
function gam(c,x,y,a){el3(c,x,y,72,68,'rgba(150,200,255,.16)','rgba(200,225,255,.85)',4);bx3(c,x-32,y-34,64,68,16,a==='Y'?'#ffd60a':'#8fd14f');T3(c,a,x,y+18,'#14200a',52,'center',900)}
/* 많이 셀수록 */
function bar(c,y,label,yl,gr){
  var tot=yl+gr,w=640*yl/tot;T3(c,label,160,y+52,'#fff',36,'center',900,260);
  bx3(c,310,y,w,80,10,'#e0b820');bx3(c,310+w,y,640-w,80,10,'#6fae3a');
  T3(c,'노 '+yl,310+w/2,y+53,'#1c1500',36,'center',900);T3(c,'초 '+gr,1035,y+52,'#b8ec86',36,'center',900);
}
concept3('sc-c4','#c4Cv',function(c,s,t,u,ok){
  T3(c,'노란색과 초록색의 수',560,70,'#fff',46,'center',900);
  if(s>=1)bar(c,140,'5회 (예시)',5,0);
  if(s>=2)bar(c,300,'100회 (예시)',73,27);
  if(s>=3)bar(c,460,'멘델',6022,2001);
  if(s>=1){ln3(c,310+480,120,310+480,s>=3?560:s>=2?400:240,'#fff',4);T3(c,'3 : 1 자리',790,610,'#fff',34,'center',800)}
  if(s>=3)note(c,'6022 : 2001 ≈ 3 : 1',650);
});
/* 표지: 노란 씨와 초록 씨 */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1c2a4a');g.addColorStop(.7,'#14302a');g.addColorStop(1,'#08160f');c.fillStyle=g;c.fillRect(0,0,W,H);
  var i;
  for(i=0;i<40;i++){var x=(i*233+t*7*(1+i%3))%W,y=(i*151+Math.sin(t*.4+i)*30)%H;dt3(c,x,y,2+i%3,'rgba(255,245,190,.2)')}
  for(i=0;i<3;i++){ln3(c,1200+i*260,190,1200+i*260,740,'#7a5a38',10);K.plant(c,1170+i*260,740,430+(i%2)*90,t+i*1.7)}
  K.pod(c,1300,560+Math.sin(t)*5,340,['Y','Y','Y','Y','Y','Y'],{name:true,h:60});
  K.pod(c,1610,660+Math.sin(t+1)*5,340,['Y','Y','G','Y','Y','Y'],{name:true,h:60});
  ln3(c,1040,740,1920,740,'#4a3524',14);
};
function endBg9(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg9(c,w,h);K.seed(c,150,130+Math.sin(t)*5,76,'Y',{name:true});K.seed(c,356,130,56,'G',{name:true});T3(c,'우성',150,270,'#ffe680',44,'center',900);T3(c,'열성',356,270,'#b8ec86',44,'center',900)},
  function(c,w,h,t){endBg9(c,w,h);var A=['YY','Yy','yy'];for(var i=0;i<3;i++){var x=88+i*160;T3(c,A[i],x,70,'#fff',48,'center',900);arrow(c,x,95,x,140,'#ffd60a',8);K.seed(c,x,205+Math.sin(t+i)*4,54,i===2?'G':'Y',{name:true})}},
  function(c,w,h,t){endBg9(c,w,h);var d=Math.sin(t*1.6)*4;el3(c,248,62,78,50,'rgba(150,200,255,.12)','rgba(200,225,255,.8)',4);T3(c,'Yy',248,80,'#fff',52,'center',900);
    arrow(c,196,102,164,146,'#ffd60a',8);arrow(c,300,102,332,146,'#ffd60a',8);gam(c,142,220+d,'Y');gam(c,354,220-d,'y')}
];
}catch(e){console.error(e)}
runScenes();
