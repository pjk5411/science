/* 생식과 유전 10차시 「멘델의 유전 원리 (2)」 · 장면 그림과 실험 연결
   실험: rp10-core.js 의 RP10.createFour · createTable · createPet (씨 그림은 RP8, 글씨는 RP3)
   과학 약속: 9 : 3 : 3 : 1 은 독립의 법칙의 결과이지 법칙 자체가 아니다. 우열이 없어도 분리의 법칙은 적용된다.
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
bindLab('sc-four','#foCv','#foLog','#foRe',function(){return RP10.createFour()});
bindLab('sc-table','#tbCv','#tbLog','#tbRe',function(){return RP10.createTable()});
bindLab('sc-pet','#ptCv','#ptLog','#ptRe',function(){return RP10.createPet()});
}catch(e){console.error(e)}

try{
var E3=RP3,K=RP8,H10=RP10,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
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
function sd(c,x,y,r,g,nm){K.seed(c,x,y,r,g[2]==='Y'?'Y':'G',{name:nm!==false,wrinkle:g[0]==='r'})}
function cross(c){
  T3(c,'부모 (순종)',150,110,'#cfd8ea',36,'center',800,240);
  sd(c,400,96,60,'RRYY');T3(c,'×',560,120,'#ffd60a',70,'center',900);sd(c,720,96,60,'rryy');
}
/* 도입 */
concept3('sc-look','#lkCv',function(c,s,t,u){
  cross(c);
  if(s>=2){arrow(c,560,180,560,250,'#ffd60a',12);T3(c,'자손 1대',150,340,'#fff',40,'center',900,240);for(var i=0;i<5;i++)sd(c,370+i*135,325,54,'RrYy')}
  if(s>=3){arrow(c,560,400,560,470,'#ffd60a',12);T3(c,'자손 2대',150,560,'#fff',40,'center',900,240);for(var j=0;j<5;j++){bx3(c,312+j*135,500,112,100,18,'rgba(255,255,255,.07)','rgba(255,255,255,.35)',3);T3(c,'?',368+j*135,572,'#ffd60a',60,'center',900)}note(c,'어떤 씨가 나올까?',650)}
});
/* 두 가지 형질의 기호 */
concept3('sc-c1','#c1Cv',function(c,s,t,u){
  if(s===0){sd(c,380,260,90,'RRYY');sd(c,740,260,90,'rryy');note(c,'두 가지 형질: 모양과 색',560);return}
  if(s===1){var L=[['RRYY','R 둥근'],['rrYY','r 주름진'],['RRYY','Y 노란색'],['RRyy','y 초록색']];
    for(var i=0;i<4;i++){var x=170+i*260;sd(c,x,260,86,L[i][0]);T3(c,L[i][1],x,440,'#fff',44,'center',900,250)}
    T3(c,'모양',300,560,'#ffd9ad',44,'center',900);T3(c,'색',820,560,'#ffe680',44,'center',900);bx3(c,80,480,440,8,4,'#ffd9ad');bx3(c,600,480,440,8,4,'#ffe680');return}
  var k=ez9(u*.7);
  sd(c,260,110,66,'RRYY');T3(c,'RRYY',260,232,'#fff',46,'center',900);sd(c,860,110,66,'rryy');T3(c,'rryy',860,232,'#fff',46,'center',900);
  var m=s>=3?1:k;
  gam(c,260+(470-260)*(s>=3?0:0),340,'RY');gam(c,860,340,'ry');
  if(s>=3){arrow(c,340,380,470,440,'#ffd60a',10);arrow(c,780,380,650,440,'#ffd60a',10);sd(c,560,500,78,'RrYy');T3(c,'RrYy',560,648,'#fff',56,'center',900);T3(c,'자손 1대',260,520,'#cfd8ea',36,'center',800)}
  else{T3(c,'생식세포',560,355,'#cfd8ea',36,'center',800);}
});
function gam(c,x,y,a){el3(c,x,y,82,68,'rgba(150,200,255,.16)','rgba(200,225,255,.85)',4);T3(c,a,x,y+17,'#fff',48,'center',900)}
/* 16칸을 모양 · 색으로 나누어 보기 */
function grid16(c,mode){
  var G=['RY','Ry','rY','ry'];
  for(var i=0;i<16;i++){var g=H10.join(G[i%4],G[Math.floor(i/4)]),x=290+(i%4)*135,y=40+Math.floor(i/4)*135,rd=g[0]==='R',ye=g[2]==='Y';
    var col=mode===1?(rd?'#ffd60a':'#6fd3ff'):mode===2?(ye?'#ffd60a':'#6fd3ff'):'rgba(255,255,255,.3)';
    bx3(c,x,y,126,126,16,'rgba(255,255,255,.07)',col,mode?6:2);
    K.seed(c,x+63,y+63,44,mode===1?'Y':ye?'Y':'G',{name:mode!==1,wrinkle:mode===2?false:!rd});}
}
concept3('sc-c2','#c2Cv',function(c,s,t,u,ok){
  if(s<=2){grid16(c,s);
    if(s===1){T3(c,'둥근 12',150,230,'#ffd60a',40,'center',900,240);T3(c,'주름진 4',150,320,'#6fd3ff',40,'center',900,240);note(c,'12 : 4 = 3 : 1',650)}
    else if(s===2){T3(c,'노란색 12',150,230,'#ffd60a',40,'center',900,240);T3(c,'초록색 4',150,320,'#6fd3ff',40,'center',900,240);note(c,'12 : 4 = 3 : 1',650)}
    else note(c,'한 가지씩 나누어 볼까?',650);
    return}
  if(s===3){
    bx3(c,60,90,470,420,24,'rgba(255,217,173,.1)','#ffd9ad',4);bx3(c,590,90,470,420,24,'rgba(255,230,128,.1)','#ffe680',4);
    T3(c,'모양 (R · r)',295,160,'#ffd9ad',44,'center',900);T3(c,'색 (Y · y)',825,160,'#ffe680',44,'center',900);
    var d=Math.sin(t*1.5)*8;sd(c,200,300+d,74,'RRYY',false);sd(c,390,300-d,74,'rrYY',false);K.seed(c,730,300-d,74,'Y',{name:true});K.seed(c,920,300+d,74,'G',{name:true});
    T3(c,'3 : 1',295,470,'#fff',60,'center',900);T3(c,'3 : 1',825,470,'#fff',60,'center',900);
    note(c,ok(2)?'서로 영향 없이 → 독립의 법칙':'서로 영향을 미치지 않아요',600);return}
  var k=ez9((u*.3)%1.4),ph=Math.floor(t/4.2)%2,A=['R','r'],B=ph?['y','Y']:['Y','y'];
  T3(c,'감수 1분열',560,56,'#fff',42,'center',900);
  el3(c,280,590,170,120,'rgba(150,200,255,.12)','rgba(200,225,255,.8)',4);el3(c,840,590,170,120,'rgba(150,200,255,.12)','rgba(200,225,255,.8)',4);
  [0,1].forEach(function(i){var x0=300+i*80,x1=i?840-45:280-45,y0=230;H10.chr(c,x0+(x1-x0)*k,y0+(590-y0)*k,A[i],i,170);
    var q0=740+i*80,q1=i?840+45:280+45;H10.chr(c,q0+(q1-q0)*k,y0+(590-y0)*k,B[i],B[i]==='y'?1:0,126)});
  T3(c,(A[0]+B[0])+' 쪽',280,742,'#cfd8ea',34,'center',900);T3(c,(A[1]+B[1])+' 쪽',840,742,'#cfd8ea',34,'center',900);
  bx3(c,370,80,380,66,18,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,ok(3)?'다른 상동염색체':'두 쌍이 따로 나뉘어요',560,125,'#ffd60a',34,'center',900,360);
});
/* 멘델의 수 */
function row(c,y,a,na,ca,b,nb,cb){var tot=na+nb,w=900*na/tot;bx3(c,110,y,w,78,10,ca);bx3(c,110+w,y,900-w,78,10,cb);T3(c,a+' '+na,110+w/2,y+52,'#14200a',36,'center',900,w-16);T3(c,b+' '+nb,110+w+(900-w)/2,y+52,'#14200a',36,'center',900,900-w-12)}
concept3('sc-c3','#c3Cv',function(c,s,t,u){
  var L=[['RRYY','둥·노',315],['RRyy','둥·초',108],['rrYY','주·노',101],['rryy','주·초',32]];
  for(var i=0;i<4;i++){var x=170+i*260;sd(c,x,150,80,L[i][0]);T3(c,L[i][1],x,290,'#fff',42,'center',900);if(s>=1)T3(c,String(L[i][2]),x,358,'#ffd60a',56,'center',900)}
  if(s>=2){T3(c,'모양만',110,440,'#ffd9ad',36,'left',900);row(c,460,'둥근',423,'#ffd9a0','주름진',133,'#c9a878')}
  if(s>=3){T3(c,'색만',110,612,'#ffe680',36,'left',900);row(c,632,'노란색',416,'#f1c933','초록색',140,'#8fd14f')}
});
/* 모의 활동의 뜻 */
function stick(c,x,y,a){bx3(c,x-34,y-52,68,104,12,'#e3bd83','#8a6030',3);T3(c,a,x,y+19,'#2a1b05',52,'center',900)}
function cup(c,x,y){c.beginPath();c.moveTo(x-70,y);c.lineTo(x+70,y);c.lineTo(x+50,y+130);c.quadraticCurveTo(x,y+146,x-50,y+130);c.closePath();c.fillStyle='rgba(235,240,250,.85)';c.fill();c.strokeStyle='#8fa0bb';c.lineWidth=4;c.stroke();el3(c,x,y,70,13,'#cdd6e6','#8fa0bb',4)}
concept3('sc-c4','#c4Cv',function(c,s,t,u,ok){
  var k=ez9((u*.4)%1.5);
  if(s<=2){
    T3(c,'부모 1 (WB)',270,56,'#ffd9a8',40,'center',900);T3(c,'부모 2 (WB)',850,56,'#9fe8c4',40,'center',900);
    var m=s>=1?k:0,j=s>=2?k:0;
    var p1x=230+(270-230)*m,p1y=170+(420-170)*m,p2x=890+(850-890)*m,p2y=p1y;
    if(s>=2){m=1;p1x=270+(505-270)*j;p2x=850+(615-850)*j;p1y=p2y=420+(520-420)*j}
    stick(c,310,170,'B');stick(c,810,170,'W');cup(c,270,200);cup(c,850,200);
    stick(c,p1x,p1y,'W');stick(c,p2x,p2y,'B');
    if(s===1)note(c,'생식세포에 하나씩',650);
    else if(s===2){T3(c,'자손 WB',560,660,'#fff',52,'center',900)}
    else note(c,'컵에서 막대를 하나씩',650);
    return}
  [['WW','W','흰색'],['WB','M','검은 반점'],['BB','B','검은색']].forEach(function(v,i){var x=190+i*370;H10.pet(c,x,240,1.25,'s',v[1]);T3(c,v[0],x,452,'#fff',52,'center',900);T3(c,v[2],x,510,'#ffe9a0',38,'center',800)});
  if(s===3)note(c,ok(4)?'우열 관계가 없어요':'WB는 어느 한쪽도 아니에요',620);
  else{gam(c,470,640,'W');gam(c,650,640,'B');arrow(c,520,535,480,568,'#ffd60a',9);arrow(c,600,535,640,568,'#ffd60a',9);T3(c,'생식세포',260,655,'#cfd8ea',36,'center',800)}
});
/* 분꽃 */
function bloom(c,x,y,r,f,e){c.save();c.translate(x,y);for(var i=0;i<5;i++){c.save();c.rotate(i*1.2566);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-r*.66,-r*.3,-r*.74,-r,-r*.22,-r*1.02);c.quadraticCurveTo(0,-r*.86,r*.22,-r*1.02);c.bezierCurveTo(r*.74,-r,r*.66,-r*.3,0,0);c.fillStyle=f;c.fill();c.strokeStyle=e;c.lineWidth=2.5;c.stroke();ln3(c,0,0,0,-r*.66,e,2);c.restore()}
  dt3(c,0,0,r*.17,'#f5d44a');for(var j=0;j<5;j++){var a=j*1.2566+.6;ln3(c,0,0,Math.cos(a)*r*.36,Math.sin(a)*r*.36,e,2);dt3(c,Math.cos(a)*r*.36,Math.sin(a)*r*.36,r*.055,'#ffb000')}c.restore()}
var FL={RR:['#e0325a','#8e1031'],RW:['#f59ac0','#b5507a'],WW:['#f8f6fb','#a79fbd']};
function fl(c,x,y,r,g){bloom(c,x,y,r,FL[g][0],FL[g][1]);T3(c,g,x,y+r+50,'#fff',44,'center',900)}
concept3('sc-c5','#c5Cv',function(c,s,t){
  T3(c,'부모',120,130,'#cfd8ea',36,'center',800);fl(c,360,110,80,'RR');T3(c,'×',560,130,'#ffd60a',70,'center',900);fl(c,760,110,80,'WW');
  if(s>=1){arrow(c,560,200,560,250,'#ffd60a',10);T3(c,'자손 1대',120,350,'#cfd8ea',36,'center',800);fl(c,560,330,76,'RW')}
  if(s>=2){arrow(c,560,470,560,515,'#ffd60a',10);T3(c,'자손 2대',120,610,'#cfd8ea',36,'center',800);['RR','RW','RW','WW'].forEach(function(g,i){fl(c,340+i*220,610,76,g)})}
});
/* 표지: 네 가지 완두씨 */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1c2a4a');g.addColorStop(.7,'#14302a');g.addColorStop(1,'#08160f');c.fillStyle=g;c.fillRect(0,0,W,H);
  var i;
  for(i=0;i<40;i++){var x=(i*233+t*7*(1+i%3))%W,y=(i*151+Math.sin(t*.4+i)*30)%H;dt3(c,x,y,2+i%3,'rgba(255,245,190,.2)')}
  for(i=0;i<3;i++){ln3(c,1200+i*260,190,1200+i*260,740,'#7a5a38',10);K.plant(c,1170+i*260,740,430+(i%2)*90,t+i*1.7)}
  [[1300,560,0],[1610,660,1]].forEach(function(v){var y=v[1]+Math.sin(t+v[2])*5,j,px,py;K.pod(c,v[0],y,340,[],{h:60});
    for(j=0;j<6;j++){px=v[0]-122+j*49;py=y+Math.sin((j+.5)/6*Math.PI)*7;el3(c,px,py,25,28,'rgba(120,170,70,.55)','rgba(47,92,26,.75)',3);el3(c,px-7,py-9,8,7,'rgba(230,250,200,.45)')}});
  ln3(c,1040,740,1920,740,'#4a3524',14);
};
function endBg(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);['RY','Ry','rY','ry'].forEach(function(a,i){gam(c,140+(i%2)*216,80+Math.floor(i/2)*150+Math.sin(t*1.5+i)*4,a)})},
  function(c,w,h,t){endBg(c,w,h);var d=Math.sin(t*1.6)*10;H10.chr(c,120,120+d,'R',0,170);H10.chr(c,185,120+d,'r',1,170);H10.chr(c,310,120-d,'Y',0,126);H10.chr(c,375,120-d,'y',1,126);T3(c,'모양',152,275,'#ffd9ad',38,'center',900);T3(c,'색',342,275,'#ffe680',38,'center',900)},
  function(c,w,h,t){endBg(c,w,h);[['L','W'],['L','M'],['s','B'],['s','M']].forEach(function(v,i){H10.pet(c,140+(i%2)*216,88+Math.floor(i/2)*140+Math.sin(t*1.5+i)*3,.55,v[0],v[1])})}
];
}catch(e){console.error(e)}
runScenes();
