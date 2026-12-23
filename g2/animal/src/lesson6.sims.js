/* 동물과 에너지 6차시 「혈액이 순환하는 경로」 · 장면 그림과 실험 연결
   실험·순환 그림: an6-core.js 의 AN6 (심장은 AN4.heart, 적혈구는 AN5.rbc).
   과학 약속: 마주 본 심장, 산소가 많은 혈액은 밝은 빨강·적은 혈액은 어두운 빨강(파란색 ✗), 색과 글자를 함께 쓴다.
   표지·도입에는 길 이름과 산소 표시를 그리지 않는다. 정답 이름은 번호 빈칸이 열린 뒤에 나온다.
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
  cv.addEventListener('contextmenu',function(e){e.preventDefault()});
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-loop','#lpCv','#lpLog','#lpRe',function(){return AN6.createLoop()});
bindLab('sc-probe','#pbCv','#pbLog','#pbRe',function(){return AN6.createProbe()});
}catch(e){console.error(e)}

try{
var P=AN1,H4=AN4,M=AN5,D=AN6,T=P.T,bx=P.box,lg=P.lg,el=P.el,tg=H4.name,TAU=6.28318;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function panel(c,y,h,col){bx(c,750,y,356,h,18,'rgba(255,255,255,.07)',col||'rgba(255,255,255,.25)',3)}
function lines(c,y,a,col,px){a.forEach(function(s,i){T(c,s,928,y+i*(px||32)*1.5,col||'#fff',px||32,'center',900,336)})}
function legend(c){lines(c,690,['밝은 빨강: 산소 많음'],'#ff8a80',27);lines(c,730,['어두운 빨강: 산소 적음'],'#f0a0c0',27)}
function names(a){var o={};a.forEach(function(k){o[k]=1});return o}
function route(c,y,a,hi){a.forEach(function(n,i){var on=hi.indexOf(i)>=0;bx(c,768,y+i*78,320,56,14,on?'#27364d':'rgba(255,255,255,.05)',on?'#ffd60a':'rgba(255,255,255,.22)',on?4:2);T(c,n,928,y+39+i*78,on?'#fff':'#8b95a3',32,'center',900,300);if(i<a.length-1){c.fillStyle='#8b95a3';c.beginPath();c.moveTo(916,y+61+i*78);c.lineTo(940,y+61+i*78);c.lineTo(928,y+73+i*78);c.fill()}})}

/* 도입: 심장을 떠나는 적혈구 */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  var path=[[322,330],[318,200],[420,110],[620,150],[800,260],[1000,300]];
  c.lineCap='round';c.lineJoin='round';
  function tube(w,col){c.beginPath();c.moveTo(path[0][0],path[0][1]);for(var i=1;i<path.length-1;i++)c.quadraticCurveTo(path[i][0],path[i][1],(path[i][0]+path[i+1][0])/2,(path[i][1]+path[i+1][1])/2);c.lineTo(path[5][0],path[5][1]);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  tube(62,'#7c3732');tube(54,'#d98b84');tube(38,'#5a1820');
  c.save();c.translate(20,70);c.scale(.9,.9);H4.outside(c,t);c.restore();
  function pt(u){var n=path.length-1,i=Math.min(n-1,Math.floor(u*n)),f=u*n-i;return [path[i][0]+(path[i+1][0]-path[i][0])*f,path[i][1]+(path[i+1][1]-path[i][1])*f]}
  for(var i=0;i<4;i++){var u=(t*.1+i/4)%1;if(u>.5){var q=pt(u);M.rbc(c,q[0],q[1],17,i,.85)}}
  T(c,'?',1050,330,'#ffd60a',90,'center',900);
  if(s===1){tg(c,'1분에 약 5 L',830,110,40,'#ffd60a','#ffd60a')}
  else if(s===2){tg(c,'매번 새로 만들 수 있을까?',790,110,38,'#ff9d8f','#ff9d8f')}
  else if(s===3){
    var cx=860,cy=560,rx=200,ry=110;c.setLineDash([14,12]);el(c,cx,cy,rx,ry,0,null,'#9fd3ff',6);c.setLineDash([]);
    [0,1,2,3].forEach(function(k){var a=k*TAU/4;el(c,cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,15,15,0,'#fff','#0a66c2',5)});
    var a2=t*.8,bxp=cx+Math.cos(a2)*rx,byp=cy+Math.sin(a2)*ry;bx(c,bxp-52,byp-34,104,56,16,'#ffd60a','#7a5a00',3);for(var w=0;w<3;w++)bx(c,bxp-40+w*30,byp-24,22,20,5,'#1d3350');el(c,bxp-28,byp+24,11,11,0,'#222','#ddd',3);el(c,bxp+28,byp+24,11,11,0,'#222','#ddd',3);
    T(c,'순환 버스',cx,cy+12,'#9fd3ff',36,'center',900)}
  else if(s>=4){bx(c,590,420,500,280,24,'rgba(6,10,16,.95)','#7cf29a',3);T(c,'어디를 들러서',840,520,'#fff',48,'center',900);T(c,'돌아올까?',840,600,'#ffd60a',48,'center',900)}
});

/* 개념 1: 좌심실에서 우심방까지 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var hi=s===1?['lv','ao']:s===2?['body']:s===3?['vc','ra']:['lv','ao','body','vc','ra'];
  var nm=s>=4?['lv','ao','body','vc','ra']:s===3?['lv','ao','vc','ra']:s>=1?['lv','ao'].concat(s>=2?['body']:[]):[];
  D.diagram(c,{t:t,flow:s>=1?'body':null,hi:s>=1?hi:null,names:names(nm)});
  if(s===2){panel(c,30,250,'#ffd9a8');lines(c,86,['세포에게 주기'],'#ffd9a8',34);lines(c,150,['산소 · 영양소','↓'],'#fff',34);panel(c,300,250,'#f0a0c0');lines(c,356,['세포에서 받기'],'#f0a0c0',34);lines(c,420,['↑','이산화 탄소 · 노폐물'],'#fff',34)}
  else{panel(c,30,420);route(c,48,['좌심실','대동맥','온몸의 모세혈관','대정맥','우심방'],s===1?[0,1]:s===3?[3,4]:s>=4?[0,1,2,3,4]:[]);
    if(s>=4){panel(c,480,120,'#7cf29a');lines(c,556,[ok(1)?'온몸순환':'이 길의 이름은?'],'#7cf29a',40)}}
  legend(c);
});

/* 개념 2: 우심실에서 좌심방까지 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var hi=s===1?['ra','rv','pa']:s===2?['lung']:s===3?['pv','la']:['rv','pa','lung','pv','la'];
  var nm=s>=4?['rv','pa','lung','pv','la']:s===3?['rv','pa','lung','pv','la']:s>=2?['ra','rv','pa','lung']:s>=1?['ra','rv','pa']:[];
  D.diagram(c,{t:t,flow:s>=1?'lung':null,hi:s>=1?hi:null,names:names(nm)});
  if(s===2){var got=ok(2);panel(c,30,240,'#ffc4d8');lines(c,86,['폐에서 내보내기'],'#ffc4d8',34);lines(c,150,['이산화 탄소','↑'],'#fff',34);panel(c,290,240,'#ff8a80');lines(c,346,['폐에서 받기'],'#ff8a80',34);lines(c,410,['↓',got?'산소':'무엇을?'],'#fff',34)}
  else{panel(c,30,420);route(c,48,['우심실','폐동맥','폐의 모세혈관','폐정맥','좌심방'],s===1?[0,1]:s===3?[3,4]:s>=4?[0,1,2,3,4]:[]);
    if(s>=4){panel(c,480,120,'#7cf29a');lines(c,556,[ok(3)?'허파순환':'이 길의 이름은?'],'#7cf29a',40)}}
  if(ok(2))legend(c);
});

/* 개념: 이어진 한 바퀴 */
concept('sc-c4','#c4Cv',function(c,W,H,s,t,ok){
  D.diagram(c,{t:t,flow:'all',hi:s===3?['rv','pa','lv','ao']:s===4?['lv','ao','body']:null,names:names(s===3?['rv','pa','lv','ao']:s===4?['ao','body']:[])});
  if(s===1){panel(c,60,420,'#ffd60a');lines(c,150,['온몸을 도는 길','↓','폐를 도는 길','↓','온몸을 도는 길'],'#fff',36)}
  else if(s===2){panel(c,60,420,'#7cf29a');lines(c,140,['심장 오른쪽','①'],'#f0a0c0',36);lines(c,290,['심장 왼쪽','②'],'#ff8a80',36);lines(c,440,[ok(4)?'= 두 번':'= 몇 번?'],'#7cf29a',40)}
  else if(s===3){panel(c,60,420,'#ff9d8f');lines(c,150,['우심실','→ 폐로'],'#f0a0c0',40);lines(c,340,['좌심실','→ 온몸으로'],'#ff8a80',40)}
  else if(s>=4){panel(c,60,420,'#ffd9a8');lines(c,140,['작은창자에서','흡수한 영양소','↓','혈액','↓','온몸의 세포'],'#ffd9a8',36)}
  else lines(c,300,['두 길을','이어 보면?'],'#cfe0ff',44);
  legend(c);
});

/* 개념 3: 혈관 이름과 혈액 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t){
  var X=[40,330,650],Wd=[280,310,430],hd=['혈관','흐르는 방향','속의 혈액'];
  hd.forEach(function(h,i){bx(c,X[i],40,Wd[i],76,14,'#27364d');T(c,h,X[i]+Wd[i]/2,90,'#cfe0ff',34,'center',900,Wd[i]-16)});
  [['대동맥','out',true],['폐정맥','in',true],['대정맥','in',false],['폐동맥','out',false]].forEach(function(r,i){
    var y=134+i*124,see=(r[2]&&s>=2)||(!r[2]&&s>=3),mark=s>=4&&(r[0]==='폐동맥'||r[0]==='폐정맥'),pulse=mark?.5+.5*Math.sin(t*4):0;
    bx(c,X[0],y,Wd[0],108,14,'#14263a',mark?'#ffd60a':'rgba(255,255,255,.2)',mark?4+2*pulse:2);T(c,r[0],X[0]+Wd[0]/2,y+70,'#fff',44,'center',900);
    bx(c,X[1],y,Wd[1],108,14,'#14263a','rgba(255,255,255,.2)',2);T(c,s>=1?(r[1]==='out'?'심장에서 나감':'심장으로 들어옴'):'?',X[1]+Wd[1]/2,y+68,s>=1?'#ffd60a':'#8b95a3',34,'center',900,Wd[1]-20);
    bx(c,X[2],y,Wd[2],108,14,see?(r[2]?'#5a1c1c':'#3c1430'):'#14263a','rgba(255,255,255,.2)',2);
    if(see){for(var k=0;k<3;k++)D.cell(c,X[2]+44+k*46,y+54+Math.sin(t*2+k)*6,22,r[2],k);T(c,r[2]?'산소 많음':'산소 적음',X[2]+290,y+68,r[2]?'#ff9d95':'#f5b0cc',38,'center',900,230)}
    else T(c,'?',X[2]+Wd[2]/2,y+70,'#8b95a3',40,'center',900);
  });
  bx(c,40,648,1040,80,18,'#14263a','#7cf29a',3);T(c,s>=4?'이름은 방향, 혈액의 색은 산소의 양!':s>=1?'동맥·정맥은 방향에 따른 이름':'혈관 이름과 산소의 양을 견주어요',560,700,'#7cf29a',38,'center',900,1000);
});

/* 표지: 큰 관을 흐르는 혈액 (길 이름·산소 표시·화살표 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#2a141c'],[.6,'#3a1a22'],[1,'#170b10']]);c.fillRect(0,0,W,H);
  c.fillStyle=P.rg(c,1420,400,60,800,[[0,'rgba(255,120,100,.24)'],[1,'rgba(255,120,100,0)']]);c.fillRect(0,0,W,H);
  var TB=[[[1400,260],[1500,-60],[2000,40],[1960,420],[1800,700],[1480,640]],[[1280,420],[1000,700],[640,720],[520,560],[760,420],[1300,330]]];
  c.lineCap='round';
  TB.forEach(function(p,j){
    function path(){c.beginPath();c.moveTo(p[0][0],p[0][1]);c.bezierCurveTo(p[1][0],p[1][1],p[2][0],p[2][1],p[3][0],p[3][1]);c.bezierCurveTo(2*p[3][0]-p[2][0],2*p[3][1]-p[2][1],p[4][0],p[4][1],p[5][0],p[5][1])}
    path();c.strokeStyle='#7c3732';c.lineWidth=76;c.stroke();path();c.strokeStyle='#b96a66';c.lineWidth=66;c.stroke();path();c.strokeStyle='#5a1820';c.lineWidth=48;c.stroke();
    function bz(a,b,d,e,u){var v=1-u;return [0,1].map(function(k){return v*v*v*a[k]+3*v*v*u*b[k]+3*v*u*u*d[k]+u*u*u*e[k]})}
    var m=[2*p[3][0]-p[2][0],2*p[3][1]-p[2][1]];
    for(var i=0;i<22;i++){var u=((i/22+t*.04)%1)*2,q=u<1?bz(p[0],p[1],p[2],p[3],u):bz(p[3],m,p[4],p[5],u-1);M.rbc(c,q[0],q[1]+Math.sin(i*2.1)*9,16,i+t*.3,.7+.3*Math.sin(i+t))}
  });
  c.save();c.translate(1070,30);c.scale(.98,.98);H4.outside(c,t);c.restore();
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(8,8,12,.85)'],[.44,'rgba(8,8,12,.55)'],[.62,'rgba(8,8,12,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
function mini(c,flow,t){c.save();c.translate(102,2);c.scale(.388,.388);D.diagram(c,{t:t,flow:flow});c.restore()}
END=[
  function(c,w,h,t){endBg(c,w,h);mini(c,'body',t)},
  function(c,w,h,t){endBg(c,w,h);mini(c,'lung',t)},
  function(c,w,h,t){endBg(c,w,h);mini(c,'all',t)}
];
}catch(e){console.error(e)}
runScenes();
