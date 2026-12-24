/* 양자역학 1장 · 그림과 모의실험 · jaeverse 과학 박재국
   틈·거리·파장·빠르기는 모두 보기 좋게 과장한 모형이다. */
var W=1120,H=780,TAU=6.2832,FONT='px Pretendard Variable, Pretendard, system-ui, sans-serif';
function hi(cv,w,h){var d=Math.min(2,window.devicePixelRatio||1);cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return c}
function tx(c,s,x,y,px,col,al){c.fillStyle=col||'#f5f5f7';c.font='600 '+(px||24)+FONT;c.textAlign=al||'center';c.fillText(s,x,y)}
function box(c,x,y,w,h,f,r){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r||8);c.fill()}
function dot(c,x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function note(c,s){tx(c,s,W/2,H-18,21,'#8e8e93')}
/* 두 틈 무늬: u 는 화면 위 위치(-1~1). 간섭 cos² × 한 틈 퍼짐(sinc²) */
function env(u){var a=2.2*u;return a?Math.pow(Math.sin(a)/a,2):1}
function I2(u){return env(u)*Math.pow(Math.cos(u*11),2)}
function I1(u){return env(u)}
function sample(f){for(;;){var u=Math.random()*2-1;if(Math.random()<f(u))return u}}
function strip(c,x,y,w,h,f,col){box(c,x,y,w,h,'#05070a');for(var i=0;i<w;i+=2){c.globalAlpha=f(i/w*2-1);c.fillStyle=col;c.fillRect(x+i,y,2,h)}c.globalAlpha=1;c.lineWidth=1.5;c.strokeStyle='#48484a';c.strokeRect(x,y,w,h)}
function wall(c,x,y0,y1,slits,gap){var y=y0;slits.forEach(function(s){box(c,x-9,y,18,s-gap/2-y,'#8e8e93',3);y=s+gap/2});box(c,x-9,y,18,y1-y,'#8e8e93',3)}

function ringC(c,x,y,r,col,w){c.strokeStyle=col;c.lineWidth=w||3;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
function ringR(c,x,y,w,h,col){c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.roundRect(x,y,w,h,8);c.stroke()}
/* 한 장면 = {S:처음 상태, act(name,S), draw(c,S,t,dt), done(S)} */
function lab(id,o){
  var sc=document.getElementById(id),c=hi(sc.querySelector('canvas'),W,H),S,rf=0,run=false,last=0,t=0;
  var tcv=sc.querySelector('.tipcv'),tc=tcv?hi(tcv,TW,TH):null,tt=0,res=sc.querySelector('.res'),easy=sc.querySelector('.easy'),ov=sc.querySelector('.aidov'),aidC=ov?hi(ov.querySelector('canvas'),1080,640):null;
  function aidOpen(v){if(ov)ov.classList.toggle('on',v)}
  if(ov&&o.aidDrag){var ac=ov.querySelector('canvas'),ad=false;ac.style.touchAction='none';function ap(e){var r=ac.getBoundingClientRect();o.aidDrag(S,(e.clientX-r.left)/r.width*496,(e.clientY-r.top)/r.height*294)}
    ac.addEventListener('pointerdown',function(e){ad=true;ac.setPointerCapture(e.pointerId);ap(e)});ac.addEventListener('pointermove',function(e){if(ad)ap(e)});ac.addEventListener('pointerup',function(){ad=false});ac.addEventListener('pointercancel',function(){ad=false})}
  function reset(){S=o.init();t=0;tt=0;res.classList.remove('on');aidOpen(false);easy.classList.remove('on');
    [].forEach.call(sc.querySelectorAll('.gbtn,.ok button'),function(b){b.classList.remove('sel')});
    [].forEach.call(sc.querySelectorAll('.abtn'),function(b){b.classList.remove('used')})}
  function loop(ts){if(!run)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;t+=dt;
    c.clearRect(0,0,W,H);box(c,0,0,W,H,'#0b1119',16);o.draw(c,S,t,dt);
    if(o.done(S))res.classList.add('on');
    if(tc&&res.classList.contains('on')&&!easy.classList.contains('on')){tt+=dt;tc.clearRect(0,0,TW,TH);if(typeof TIPFX!=="undefined"&&TIPFX[id])TIPFX[id](tc,tt)}
    if(aidC&&o.aid&&ov.classList.contains('on')){aidC.clearRect(0,0,1080,640);aidC.save();aidC.scale(2.177,2.177);o.aid(aidC,S,t);aidC.restore()}
    rf=requestAnimationFrame(loop)}
  sc.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.g!=null){[].forEach.call(sc.querySelectorAll('.gbtn'),function(x){x.classList.toggle('sel',x===b)})}
    else if(b.dataset.a){if(b.dataset.a==='reset')reset();else{o.act(b.dataset.a,S,t);b.classList.add('used')}}
        else if(b.dataset.aidx)aidOpen(false);
    else if(b.dataset.ok){if(b.dataset.ok==='n')aidOpen(true);[].forEach.call(sc.querySelectorAll('.ok button'),function(x){x.classList.toggle('sel',x===b)});easy.classList.toggle('on',b.dataset.ok==='n')}
    b.blur()});
  if(o.drag){var cv=sc.querySelector('canvas'),down=false;cv.style.touchAction='none';cv.style.cursor='grab';
    var xy=function(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]},
      at=function(e){var p=xy(e);o.drag(S,p[0],p[1])};
    cv.addEventListener('pointerdown',function(e){var p=xy(e);if(o.grab&&!o.grab(S,p[0],p[1]))return;down=true;cv.setPointerCapture(e.pointerId);at(e)});
    cv.addEventListener('pointermove',function(e){if(down)at(e)});
    cv.addEventListener('pointerup',function(){var was=down;down=false;if(was&&o.drop)o.drop(S)});cv.addEventListener('pointercancel',function(){down=false})}
  reset();
  reg(id,{enter:function(){reset();run=true;last=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
}

/* 학생 태블릿 게임: 학생 앱이 이 화면을 ?s=1&solo=1 로 열면 끝난 기록을 학생 앱으로 보내요 (TV 순위표).
   ?tries=N 은 남은 기회 수. 기회를 다 쓰면 「처음으로」를 눌러도 다시 시작하지 않아요. (guide 는 장마다 정의) */
var QSOLO=/[?&]s=1(&|$)/.test(location.search)&&/[?&]solo=1(&|$)/.test(location.search),
    QTRIES=(location.search.match(/[?&]tries=(\d+)/)||[])[1];
QTRIES=QSOLO&&QTRIES!=null?+QTRIES:null;
function qRec(game,v,txt){if(QSOLO&&window.parent!==window){try{window.parent.postMessage({type:'game',game:game,v:v,low:false,txt:txt},'*')}catch(e){}}
  if(QTRIES!=null)QTRIES=Math.max(0,QTRIES-1)}
function qNoTry(){return QTRIES!=null&&QTRIES<=0}
function qLock(c){guide(c,'기회를 모두 썼어요','기록은 선생님 화면으로 보냈어요','아래 「다 해 봤어요」를 눌러요')}

/* 2 · 구슬 */
lab('sc-q2',{init:function(){return {fly:[],marks:[],n:0,q:0,acc:.04}},
  act:function(a,S){S.q+=a==='one'?1:50},
  draw:function(c,S,t,dt){
    var SX=60,SY=390,WX=520,EX=960,slits=[300,480],gap=60;
    if(S.q)S.acc+=dt;else S.acc=.04;while(S.q>0&&S.acc>=.04){S.acc-=.04;S.q--;
      var yw=Math.random()<.65?slits[Math.random()*2|0]+(Math.random()-.5)*(gap-22):180+Math.random()*420;S.fly.push({p:0,yw:yw})}
    wall(c,WX,70,710,slits,gap);box(c,EX,70,26,640,'#2c2c2e',4);
    box(c,SX-30,SY-34,60,68,'#48484a',12);tx(c,'구슬 발사기',SX+20,SY+74,22);tx(c,'틈 두 개',WX,52,22);tx(c,'자국 판',EX+13,52,22);
    for(var i=S.fly.length-1;i>=0;i--){var b=S.fly[i];b.p+=dt*1.5;
      var pass=slits.some(function(s){return Math.abs(b.yw-s)<gap/2-9}),x=SX+(EX-SX)*b.p,y=SY+(b.yw-SY)*(x-SX)/(WX-SX);
      if(!pass&&x>WX-18){S.fly.splice(i,1);continue}
      if(x>=EX-8){S.fly.splice(i,1);S.marks.push(SY+(b.yw-SY)*(EX-SX)/(WX-SX));S.n++;continue}
      dot(c,x,y,10,'#FF9F0A')}
    S.marks.forEach(function(y,i){dot(c,EX+4+(i*7%19),y,5,'#FF9F0A')});
    tx(c,'판에 남은 자국: '+S.n+'개',W-30,H-18,22,'#d2d9e4','right');tx(c,'위에서 내려다본 모형',30,H-18,21,'#8e8e93','left')},
  done:function(S){return S.n>=25&&!S.q&&!S.fly.length}});

/* 3 · 물결 */
var GW=200,GH=150,off=document.createElement('canvas');off.width=GW;off.height=GH;var octx=off.getContext('2d'),img=octx.createImageData(GW,GH);
function waveI(y,two){var ss=two?[-70,70]:[-70],re=0,im=0,L=460;ss.forEach(function(s){var r=Math.hypot(L,y-s),k=TAU/46;re+=Math.cos(k*r)*Math.sqrt(L/r);im+=Math.sin(k*r)*Math.sqrt(L/r)});return (re*re+im*im)/(two?4:1)*(two?1:.6)}
lab('sc-q3',{init:function(){return {two:null,T:0,got:{}}},
  act:function(a,S){S.two=a==='w2';S.T=0},
  draw:function(c,S,t,dt){
    var WX=300,EX=760,cy=390,y0=60,y1=720,on=S.two!==null;if(on)S.T+=dt;
    var ss=S.two===false?[cy-70]:[cy-70,cy+70];
    if(on){var d=img.data,V=220,t0=(WX-40)/V,in_=V*S.T,out=V*(S.T-t0);
      for(var j=0;j<GH;j++)for(var i=0;i<GW;i++){var x=40+i*(EX-40)/GW,y=y0+j*(y1-y0)/GH,v=0,k=TAU/46,w=TAU*2;
        if(x<WX){if(x-40<in_)v=Math.sin(k*x-w*S.T)}
        else for(var q=0;q<ss.length;q++){var r=Math.hypot(x-WX,y-ss[q]);if(r<out)v+=Math.sin(k*(r+WX)-w*S.T)*Math.min(1,Math.sqrt(60/(r+1)))*.85}
        var p=(j*GW+i)*4,u=Math.max(-1,Math.min(1,v));d[p]=18+40*Math.max(0,u);d[p+1]=60+150*u*(u>0?1:.25);d[p+2]=105+140*u*(u>0?1:.45);d[p+3]=255}
      octx.putImageData(img,0,0);c.drawImage(off,40,y0,EX-40,y1-y0)}
    else{box(c,40,y0,EX-40,y1-y0,'#12304f');tx(c,'잔잔한 물',160,cy,24,'#9fb8d0')}
    wall(c,WX,y0,y1,ss,30);tx(c,'틈',WX,44,22);
    if(on&&S.T>(WX-40)/220+2.8)S.got[S.two?2:1]=1;
    [[1,830],[2,980]].forEach(function(k){tx(c,'틈 '+k[0]+'개',k[1]+45,44,24);box(c,k[1],y0,90,y1-y0,'#05070a');
      if(S.got[k[0]]){for(var y=y0;y<y1;y+=3){c.globalAlpha=Math.min(1,waveI(y-cy,k[0]===2));c.fillStyle='#64D2FF';c.fillRect(k[1],y,90,3)}c.globalAlpha=1}
      c.strokeStyle='#48484a';c.strokeRect(k[1],y0,90,y1-y0)});
    note(c,'오른쪽 띠 = 끝에 닿은 물결의 세기 (밝을수록 셈) · 위에서 본 모형')},
  done:function(S){return !!(S.got[1]&&S.got[2])},
  aid:function(c,S,t){
    var X0=120,sp=34,s=(t*40)%sp;
    [[6,'틈을 지날 때',0],[112,'장애물 모서리를 돌 때',1]].forEach(function(P){var y0=P[0],h=100,mid=y0+h/2,gh=16,ob=26;
      c.save();c.beginPath();c.rect(0,y0,496,h);c.clip();c.fillStyle='#12304f';c.fillRect(0,y0,496,h);c.lineWidth=3;c.strokeStyle='#64D2FF';
      for(var k=-1;k<14;k++){var xs=6+k*sp+s;c.globalAlpha=1;
        if(xs<X0-8){c.beginPath();c.moveTo(xs,y0);c.lineTo(xs,y0+h);c.stroke()}
        else if(xs>X0+8){var r=xs-X0;c.globalAlpha=Math.max(.25,1-r/330);c.beginPath();
          if(!P[2]){c.arc(X0,mid,r,-Math.PI/2,Math.PI/2)}
          else{c.moveTo(xs,y0);c.lineTo(xs,mid-ob);c.arc(X0,mid-ob,r,0,Math.PI/2);c.moveTo(xs,y0+h);c.lineTo(xs,mid+ob);c.arc(X0,mid+ob,r,0,-Math.PI/2,true)}
          c.stroke()}}
      c.globalAlpha=1;c.fillStyle='#8e8e93';if(!P[2]){c.fillRect(X0-6,y0,12,mid-gh-y0);c.fillRect(X0-6,mid+gh,12,y0+h-mid-gh)}else c.fillRect(X0-6,mid-ob,12,ob*2);
      c.restore();c.font='bold 18px sans-serif';var tw=c.measureText(P[1]).width;c.fillStyle='#0b1119';c.fillRect(4,y0+4,tw+16,28);tx(c,P[1],12,y0+24,18,'#fff','left');ringR(c,0,y0,496,h,'#2c3648')});
    tx(c,'틈이나 장애물을 만나면 물결이 휘어 퍼져요 = 회절',248,236,20,'#FFD60A')}});

/* 물결의 이름 · 간섭 */
function sine(c,x0,x1,y,A,ph,col,w){c.strokeStyle=col;c.lineWidth=w||5;c.beginPath();for(var x=x0;x<=x1;x+=4){var v=y-A*Math.sin((x-x0)/150*TAU-ph);x===x0?c.moveTo(x,v):c.lineTo(x,v)}c.stroke()}
lab('sc-qw',{init:function(){return {got:{},sh:40,tgt:null,on:0,g0:0,s0:0}},
  act:function(a,S){S.got[a]=1;if(a==='cc'){S.tgt=0;S.on=1}if(a==='ct'){S.tgt=75;S.on=1}},
  grab:function(S,x,y){if(y<350||y>740||x<40||x>800)return false;S.g0=x;S.s0=S.sh;S.tgt=null;S.on=1;return true},
  drag:function(S,x,y){S.sh=S.s0+(x-S.g0)},
  draw:function(c,S,t,dt){
    var ph=t*2.2;tx(c,'옆에서 본 물결',40,52,26,'#d2d9e4','left');
    c.strokeStyle='#48484a';c.lineWidth=2;c.beginPath();c.moveTo(60,190);c.lineTo(1060,190);c.stroke();
    sine(c,60,1060,190,75,ph,'#64D2FF',7);
    if(S.got.name){var k=(ph+TAU/4)%TAU,x1=60+k/TAU*150+150,x2=x1+150,xg=x1+75;
      dot(c,x1,115,11,'#FFD60A');tx(c,'마루 (높은 곳)',x1,90,26,'#FFD60A');dot(c,xg,265,11,'#FF9F0A');tx(c,'골 (낮은 곳)',xg,310,26,'#FF9F0A');
      c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(x1+300,100);c.lineTo(x1+450,100);c.stroke();[x1+300,x1+450].forEach(function(x){c.beginPath();c.moveTo(x,86);c.lineTo(x,114);c.stroke()});tx(c,'파장 (마루에서 다음 마루)',x1+375,70,24)}
    if(S.tgt!==null){var cur=((S.sh%150)+150)%150,dl=((S.tgt-cur+75)%150+150)%150-75;if(Math.abs(dl)<.6){S.sh=S.sh-cur+S.tgt;S.tgt=null}else S.sh+=dl*Math.min(1,dt*4)}
    var dd=((S.sh%150)+150)%150/150,Y=[430,540,660],X0=90,X1=760,A=34;
    box(c,30,345,1060,395,'#111a26',14);
    tx(c,'파란 A 위에 보라 B를 좌우로 끌어 보세요',60,380,26,'#f5f5f7','left');
    tx(c,'A',60,Y[0]+8,28,'#64D2FF');tx(c,'B',60,Y[1]+8,28,'#BF5AF2');tx(c,'합',60,Y[2]+8,30,'#FFD60A');
    c.fillStyle='rgba(191,90,242,.12)';c.fillRect(X0-10,Y[1]-52,X1-X0+20,104);c.strokeStyle='rgba(191,90,242,.6)';c.lineWidth=2;c.setLineDash([8,6]);c.strokeRect(X0-10,Y[1]-52,X1-X0+20,104);c.setLineDash([]);
    function wv(y,f,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(var x=X0;x<=X1;x+=4){var th=(x-X0)/150*TAU-ph,v=y-A*f(th);x===X0?c.moveTo(x,v):c.lineTo(x,v)}c.stroke()}
    var dk=dd*TAU;
    wv(Y[0],function(th){return Math.sin(th)},'#64D2FF',5);
    wv(Y[1],function(th){return Math.sin(th-dk)},'#BF5AF2',5);
    tx(c,'↔ 끌기',60,Y[1]+44,20,'#BF5AF2');
    note(c,'두 물결의 높이를 더한 모형 · 물은 제자리에서 오르내려요');
    if(!S.on){tx(c,'B를 끌기 전',(X0+X1)/2,Y[2]+8,26,'#636366');return}
    c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.beginPath();c.moveTo(X0,Y[2]);c.lineTo(X1,Y[2]);c.stroke();
    wv(Y[2],function(th){return Math.sin(th)+Math.sin(th-dk)},'#FFD60A',7);
    var xc=X0+((t*70)%(X1-X0-40))+20,th=(xc-X0)/150*TAU-ph,a=Math.sin(th),b=Math.sin(th-dk);
    c.setLineDash([6,6]);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();c.moveTo(xc,Y[0]-48);c.lineTo(xc,Y[2]+72);c.stroke();c.setLineDash([]);
    dot(c,xc,Y[0]-A*a,8,'#fff');dot(c,xc,Y[1]-A*b,8,'#fff');dot(c,xc,Y[2]-A*(a+b),9,'#fff');
    var fm=function(v){return (v>=0?'+':'−')+Math.abs(v).toFixed(1)},amp=2*Math.abs(Math.cos(Math.PI*dd)),dn=Math.min(dd,1-dd);
    tx(c,'같은 자리의 높이를 더해요',925,Y[0]-20,22,'#8e8e93');tx(c,'A '+fm(a)+'   B '+fm(b),925,Y[0]+18,28,'#d2d9e4');
    tx(c,'합 '+fm(a+b),925,Y[1]+10,40,'#FFD60A');
    tx(c,'B가 '+dd.toFixed(2)+' 파장 어긋남',925,Y[1]+52,24,'#BF5AF2');
    tx(c,'합의 최대 높이 '+amp.toFixed(1)+'배',925,Y[2]-14,26,'#FFD60A');
    var m=dn<.04?'보강 간섭: 결이 같아 2배':Math.abs(dd-.5)<.04?'상쇄 간섭: 서로 지워져 0':'어중간하게 커졌어요';
    tx(c,m,925,Y[2]+26,24,dn<.04||Math.abs(dd-.5)<.04?'#FFD60A':'#d2d9e4');
  },
  done:function(S){return !!(S.got.name&&S.got.cc&&S.got.ct)}});

/* 전자가 뭐예요 */
function sign(c,x,y,s,col){c.fillStyle=col||'#000';c.fillRect(x-s,y-2,s*2,4)}
function elec(c,x,y,r){dot(c,x,y,r,'#64D2FF');sign(c,x,y,r*.55)}
function nuc(c,x,y,r){dot(c,x,y,r,'#FF9F0A');c.fillStyle='#000';c.fillRect(x-r*.55,y-1.5,r*1.1,3);c.fillRect(x-1.5,y-r*.55,3,r*1.1)}
function ease(p){return p*p*(3-2*p)}
lab('sc-qe',{init:function(){return {got:{},T:{},bx:160,acc:0,p:[0,0,0,0,0,0,0,0],lift:0,auto:0}},
  act:function(a,S){if(a==='rub'){S.auto=3.4;return}S.got[a]=1;S.T[a]=0},
  grab:function(S,x,y){return S.lift===0&&x>30&&x<370&&y>290&&y<500},
  drag:function(S,x){var nb=Math.max(120,Math.min(210,x));S.acc+=Math.min(30,Math.abs(nb-S.bx));S.bx=nb},
  draw:function(c,S,t,dt){
    [['rub','풍선을 털옷에 문질러요'],['atom','종이 속을 확대하면'],['gun','전자를 꺼내면']].forEach(function(k,i){
      var x=30+i*360,cx=x+170,isr=k[0]==='rub';box(c,x,40,340,660,'#111a26',14);tx(c,k[1],cx,88,isr?25:28);
      if(!isr&&!S.got[k[0]]){tx(c,'?',cx,400,90,'#48484a');return}
      if(isr){
        if(S.auto>0){S.auto-=dt;var nb=165+Math.sin(S.auto*10)*45;S.acc+=Math.abs(nb-S.bx);S.bx=nb}
        var n=Math.min(8,Math.floor(S.acc/40));for(var q=0;q<n;q++)S.p[q]=Math.min(1,S.p[q]+dt*1.7);
        var fin=S.p[7]>=1;if(fin){S.got.rub=1;S.lift=Math.min(1,S.lift+dt*.8)}
        var L=ease(S.lift),bx=S.bx+(285-S.bx)*L,by=392-70*L;
        box(c,50,484,300,116,'#4a3626',16);tx(c,'털옷',cx,592,22,'#d9c4a9');
        for(q=0;q<8;q++)nuc(c,84+q*26,556,9);
        for(q=0;q<3;q++)box(c,300+q*18,474-L*(44+q*6)+(fin?Math.sin(t*9+q)*2:0),20,10,'#f5f5f7',2);
        c.fillStyle='#ff6b81';c.beginPath();c.ellipse(bx,by,70,88,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(bx-30,by-42,14,24,-.5,0,TAU);c.fill();
        [-36,0,36].forEach(function(dx){[-24,16].forEach(function(dy){nuc(c,bx+dx,by+dy,8);elec(c,bx+dx,by+dy-24,8)})});
        for(q=0;q<8;q++){if(q>=n){elec(c,84+q*26,520,8);continue}var p=ease(S.p[q]),sx=84+q*26,ex=bx-56+q*16,ey=by+62;
          elec(c,p>=1?ex:sx+(ex-sx)*p,p>=1?ey:520+(ey-520)*p-Math.sin(p*Math.PI)*18,8)}
        if(!S.acc)tx(c,'← 끌어서 문질러요 →',cx,282,22,'#64D2FF');
        if(!n){tx(c,'끌어서 문질러요',cx,630,26,'#FFD60A');tx(c,'아직 둘 다 전기를 안 띠어요',cx,668,21,'#d2d9e4')}
        else if(!fin){tx(c,'전자 '+n+'개가 옮겨 가는 중',cx,630,26,'#FFD60A');tx(c,'원자핵(+)은 제자리, 전자(−)만 이동',cx,668,21,'#d2d9e4')}
        else{tx(c,'풍선 (−) · 털옷 (+) → 종잇조각이 끌려요',cx,630,23,'#FFD60A');tx(c,'전자 8개가 옮겨 갔고, 전체 개수는 그대로',cx,668,21,'#d2d9e4')}
        return}
      var T=(S.T[k[0]]=(S.T[k[0]]||0)+dt);
      if(k[0]==='atom'){var cy=330,R=140,z1=ease(Math.max(0,Math.min(1,(T-1.6)/1.2))),z2=ease(Math.max(0,Math.min(1,(T-4.4)/1.2)));
        c.save();c.beginPath();c.arc(cx,cy,R,0,TAU);c.clip();c.fillStyle='#0b1119';c.fillRect(cx-R,cy-R,2*R,2*R);
        if(z1<1){c.globalAlpha=1-z1;c.save();c.translate(cx,cy);c.scale(1+z1*5,1+z1*5);box(c,-95,-62,190,124,'#f1efe8',8);for(q=0;q<5;q++)box(c,-72,-40+q*20,144-(q%2)*34,6,'#b8b4a8',3);c.restore()}
        if(z1>0&&z2<1){c.globalAlpha=z1*(1-z2);c.save();c.translate(cx,cy);c.scale(1+z2*5,1+z2*5);c.lineWidth=7;c.lineCap='round';
          for(q=0;q<18;q++){var y0=-130+q*15;c.strokeStyle='#d8c7a5';c.beginPath();c.moveTo(-160,y0);c.bezierCurveTo(-60,y0+22*Math.sin(q*1.9),40,y0-26*Math.cos(q*1.3),160,y0+10*Math.sin(q));c.stroke()}
          c.rotate(.96);for(q=0;q<10;q++){c.strokeStyle='#b9a784';c.beginPath();c.moveTo(-180,-120+q*26);c.bezierCurveTo(-60,-120+q*26+20*Math.sin(q*2.3),60,-120+q*26-20*Math.cos(q),180,-120+q*26+8);c.stroke()}c.restore()}
        if(z2>0){c.globalAlpha=z2;var g=c.createRadialGradient(cx,cy,5,cx,cy,118);g.addColorStop(0,'rgba(100,210,255,.7)');g.addColorStop(1,'rgba(100,210,255,0)');c.fillStyle=g;c.fillRect(cx-R,cy-R,2*R,2*R);
          [[-10,-6],[10,-6],[0,11]].forEach(function(p){nuc(c,cx+p[0],cy+p[1],8)});[[0,-18],[-17,12],[17,12]].forEach(function(p){dot(c,cx+p[0],cy+p[1],8,'#8e8e93')});
          var st=Math.floor(t*3);[0,1].forEach(function(m){var a=st*2.4+m*3.1,rr=52+((st*37+m*53)%52);elec(c,cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,10)})}
        c.globalAlpha=1;c.restore();ringC(c,cx,cy,R,'#8e8e93',6);
        if(T<2.4){tx(c,'종이 한 장',cx,620,26,'#FFD60A');tx(c,'눈으로 보면 매끈해요',cx,662,21,'#d2d9e4')}
        else if(T<5){tx(c,'확대하면 가느다란 섬유',cx,620,25,'#FFD60A');tx(c,'(수천 배)',cx,662,21,'#d2d9e4')}
        else{tx(c,'더 확대하면 원자 하나',cx,570,25,'#FFD60A');tx(c,'가운데 원자핵(+)은 제자리',cx,620,22,'#FF9F0A');tx(c,'전자(−)는 둘레 구름처럼 퍼져 있어요',cx,662,21,'#d2d9e4')}}
      else{box(c,x+40,300,60,120,'#3a3a3c',10);c.strokeStyle='#FF9F0A';c.lineWidth=5;c.beginPath();for(var z=0;z<8;z++)c.lineTo(x+62+(z%2)*18,315+z*13);c.stroke();tx(c,'뜨거운 선',x+80,460,21);
        box(c,x+175,260,18,85,'#8e8e93',3);box(c,x+175,375,18,85,'#8e8e93',3);tx(c,'+판',x+184,490,21);
        var u=(T*.8)%1;elec(c,x+100+210*u,360,13);
        tx(c,'전자를 하나씩 쏴요',cx,620,25,'#FFD60A');tx(c,'(전자총)',cx,662,21,'#d2d9e4')}});
    note(c,'모형 · 실제 크기 비율이 아니에요 · 전자는 행성처럼 돌지 않아요')},
  done:function(S){return !!(S.got.rub&&S.got.atom&&S.got.gun)}});

lab('sc-q4',{init:function(){return {now:0,T:0,got:{}}},
  act:function(a,S){S.now=a==='l2'?2:1;S.T=0},
  draw:function(c,S,t,dt){
    var y=150,WX=480,EX=900;S.T+=dt;
    box(c,60,y-34,190,68,'#3a3a3c',14);tx(c,'레이저',155,y+9,26);
    var ss=S.now===1?[y-28]:[y-28,y+28];wall(c,WX,50,260,ss,14);box(c,EX,50,18,220,'#d2d9e4',3);
    tx(c,'틈',WX,40,22);tx(c,'흰 화면',EX+10,40,22);
    if(S.now){var p1=Math.min(1,S.T/.5),p2=Math.max(0,Math.min(1,(S.T-.5)/.8)),x0=WX+9,x1=x0+(EX-x0)*p2;c.fillStyle='#ff453a';
      c.globalAlpha=.55;c.fillRect(250,y-36,(WX-9-250)*p1,72);
      if(p2>0){c.globalAlpha=.22;ss.forEach(function(q){c.beginPath();c.moveTo(x0,q-7);c.lineTo(x1,q+(y-95-q)*p2);c.lineTo(x1,q+(y+95-q)*p2);c.lineTo(x0,q+7);c.fill()})}
      c.globalAlpha=1;if(S.T>1.4)S.got[S.now]=1}
    tx(c,'흰 화면을 정면에서 본 모습',60,336,24,'#d2d9e4','left');
    [[1,370,I1],[2,570,I2]].forEach(function(k){tx(c,'틈 '+k[0]+'개',60,k[1]+90,26,'#f5f5f7','left');
      if(S.got[k[0]])strip(c,200,k[1],860,160,k[2],'#ff453a');else{box(c,200,k[1],860,160,'#05070a');tx(c,'아직 안 비춤',630,k[1]+88,22,'#636366')}});
    note(c,'틈·거리·무늬 간격은 크게 과장 · 레이저는 눈에 비추지 않아요')},
  done:function(S){return !!(S.got[1]&&S.got[2])}});

/* 점 화면 */
var SX0=60,SW=1000;
function dots(c,list,y,h,col,r){box(c,SX0,y,SW,h,'#05070a');c.lineWidth=1.5;c.strokeStyle='#48484a';c.strokeRect(SX0,y,SW,h);for(var i=0;i<list.length;i++){var p=list[i];dot(c,SX0+(p[0]+1)/2*SW,y+6+p[1]*(h-12),r||2.4,col)}}

/* 5 · 약한 빛 */
lab('sc-q5',{init:function(){return {m:'',d:[],acc:0,low:0}},
  act:function(a,S){S.m=a;S.d=[];S.acc=0},
  draw:function(c,S,t,dt){
    tx(c,'빛 검출기 화면 (틈 2개)',60,90,28,'#d2d9e4','left');
    if(S.m==='hi')strip(c,SX0,130,SW,550,I2,'#ff453a');
    else if(S.m==='mid'){S.acc+=dt*900;while(S.acc>=1){S.acc--;S.d.push([sample(I2),Math.random()]);if(S.d.length>1800)S.d.shift()}dots(c,S.d,130,550,'#ff6b60',2.2)}
    else if(S.m==='lo'){S.acc+=dt;if(S.acc>.9&&S.d.length<14){S.acc=0;S.d.push([sample(I2),Math.random()]);S.low++}
      dots(c,S.d,130,550,'#ff6b60',7);var p=S.d[S.d.length-1];if(p&&S.acc<.5&&S.d.length<14){c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(SX0+(p[0]+1)/2*SW,136+p[1]*538,10+S.acc*50,0,TAU);c.stroke()}
      tx(c,'도착한 점: '+S.d.length+'개',W-60,90,26,'#f5f5f7','right')}
    else{box(c,SX0,130,SW,550,'#05070a');tx(c,'빛의 세기를 골라 보세요',560,390,28,'#d2d9e4');tx(c,'꼭 「아주 약하게」를 눌러 점 5개가 찍힐 때까지!',560,450,28,'#FFD60A')}
    if(S.m&&S.low<5)tx(c,S.m==='lo'?'점 5개까지 기다려요 (지금 '+S.low+'개)':'이제 「아주 약하게」도 눌러 점 5개를 기다려 보세요',560,H-58,26,'#FFD60A');
    note(c,'점이 찍히는 빠르기는 보기 좋게 느리게 했어요')},
  done:function(S){return S.low>=5}});

/* 6·7 · 하나씩 쌓기 */
function pile(id,col,name){
  lab(id,{init:function(){return {d:[],q:0}},
    act:function(a,S){var n=+a.slice(1),have=S.d.length+S.q;if(n===1){if(have<6000)S.q++}else if(n>have)S.q+=n-have},
    draw:function(c,S,t,dt){
      if(S.q){var n=Math.min(S.q,Math.max(1,Math.round(S.q*dt*3)));for(var i=0;i<n;i++)S.d.push([sample(I2),Math.random()]);S.q-=n}
      tx(c,'도착한 '+name+': '+S.d.length+'개',60,52,30,'#f5f5f7','left');
      dots(c,S.d,74,300,col,S.d.length<40?6:S.d.length<400?3.6:2);
      tx(c,'개수별 비교',60,414,26,'#d2d9e4','left');
      [1,10,100,1000].forEach(function(n,k){var y=430+k*78;tx(c,n+'개',60,y+44,26,'#f5f5f7','left');box(c,170,y,890,70,'#05070a');
        c.strokeStyle='#48484a';c.strokeRect(170,y,890,70);
        if(S.d.length>=n)for(var i=0;i<n;i++)dot(c,170+(S.d[i][0]+1)/2*890,y+5+S.d[i][1]*60,n<60?3.2:n<500?2.2:1.4,col)});
      note(c,'양자역학 예측대로 만든 모의실험')},
    done:function(S){return S.d.length>=1000&&!S.q}});
}
pile('sc-q6','#ff6b60','광자');
pile('sc-q7','#64D2FF','전자');

/* 8 · 어느 틈 */
function ddGen(D){var V=Math.sqrt(1-D*D),f=function(u){return env(u)*(1+V*Math.cos(22*u))/2},r=[];for(var i=0;i<1400;i++)r.push([sample(f),Math.random()]);return r}
lab('sc-q8',{init:function(){return {now:'',on:[],on2:[],off:[],dd:[],D:0,dm:0,ddOn:0,q:0,T:0}},
  act:function(a,S){var p=S.now;if(S.q>0&&p&&p!=='dd'){var f=p==='off'?I2:I1;while(S.q>0){S[p].push([sample(f),Math.random()]);S.q--}} /* 다 쌓이기 전에 다음 단추를 눌러도 앞 줄을 마저 채움 */
    S.now=a;S.T=0;if(a==='dd'){S.ddOn=1;S.q=0;S.dd=ddGen(S.D)}else{S[a]=[];S.q=2500}},
  grab:function(S,x,y){return !!S.ddOn&&x>360&&x<650&&y>560&&y<630},
  drag:function(S,x,y){var d=Math.round(Math.max(0,Math.min(1,(x-390)/240))*20)/20;if(d!==S.D){S.D=d;S.dm++;S.dd=ddGen(d)}},
  draw:function(c,S,t,dt){
    var y=110,WX=470;
    tx(c,'위에서 본 장치',60,44,24,'#d2d9e4','left');box(c,60,y-30,170,60,'#3a3a3c',14);tx(c,'전자총',145,y+9,26);tx(c,'(전자를 쏘는 장치)',145,y+58,19,'#8e8e93');
    wall(c,WX,40,190,[y-30,y+30],18);tx(c,'틈',WX,30,22);
    var det=S.now==='on'||S.now==='on2',ddm=S.now==='dd';box(c,WX+22,y-66,170,44,det||(ddm&&S.D>0)?'#30D158':'#2c2c2e',10);tx(c,det?'검출기 켜짐':ddm?(S.D>0?'검출기 켜짐':'검출기 정확도 0'):'검출기 꺼짐',WX+107,y-37,22,det||(ddm&&S.D>0)?'#000':'#8e8e93');
    if(S.now==='on'){c.strokeStyle='#f5f5f7';c.lineWidth=3;c.beginPath();c.ellipse(820,y-6,46,26,0,0,TAU);c.stroke();dot(c,820,y-6,13,'#64D2FF');dot(c,820,y-6,5,'#000');tx(c,'사람이 지켜봐요',820,y+50,24,'#f5f5f7')}
    if(S.now==='on2'){box(c,770,y-40,100,70,'#2c2c2e',8);for(var li=0;li<4;li++){c.fillStyle='#636366';c.fillRect(784,y-28+li*13,72-(li%2)*18,4)}tx(c,'기록만 저장',820,y+50,24,'#f5f5f7');tx(c,'아무도 안 봐요',820,y+78,24,'#FFD60A')}
    if(S.q){S.T+=dt;var cyc=S.T%.8,side=((Math.floor(S.T/.8)*7+3)%5)%2,sy=y+(side?30:-30);
      if(cyc<.5)dot(c,240+(WX-9-10-240)*cyc/.5,y+(side?1:-1)*30*cyc/.5,7,'#64D2FF');
      else if(det){c.strokeStyle='#30D158';c.lineWidth=4;c.beginPath();c.arc(WX,sy,10+(cyc-.5)*40,0,TAU);c.stroke();tx(c,side?'아래 틈!':'위 틈!',WX+107,y+22,26,'#30D158')}
      else tx(c,'어느 틈? 모름',WX+107,y+10,26,'#d2d9e4');
      if(S.T>.6){var n=Math.min(S.q,Math.max(1,Math.round(dt*1000))),f=det?I1:I2;for(var i=0;i<n;i++)S[S.now].push([sample(f),Math.random()]);S.q-=n}}
    [['off','① 검출기 끔',212],['on','② 켬 · 사람이 지켜봄',340],['on2','③ 켬 · 기록만 남고 아무도 안 봄',468]].forEach(function(k){tx(c,k[1],60,k[2],26,'#f5f5f7','left');dots(c,S[k[0]],k[2]+10,86,'#64D2FF',1.8)});
    tx(c,S.ddOn?'④ 어느 틈인지 알아낼 정도':'④ 정확도 바꿔 보기',60,596,24,'#f5f5f7','left');
    if(S.ddOn){box(c,390,584,240,12,'#2c2c2e',6);var kx=390+S.D*240;box(c,390,584,kx-390,12,'#64D2FF',6);dot(c,kx,590,24,'#64D2FF');tx(c,'↔',kx,599,24,'#000');
      tx(c,Math.round(S.D*100)+'% → 줄무늬 '+Math.round(Math.sqrt(1-S.D*S.D)*100)+'%',660,596,24,'#FFD60A','left')}
    dots(c,S.dd,606,86,'#64D2FF',1.8);
    note(c,'모의실험이에요 · 검출기가 단서를 남기는 뜻은 다음 화면에서 따로 봐요')},
  done:function(S){return S.on.length>=2500&&S.on2.length>=2500&&S.off.length>=2500&&S.dm>=2}});


/* 6-1 · 틈을 하나씩 열고 닫기 */
var HB=50,HMAX=(function(){var z=0,m=0,i;for(i=0;i<400;i++){var u=-1+(i+.5)/200;z+=env(u)/200}return 300/HB*2*env(0)/z/2*2.8})();
function hbins(list){var b=[],i;for(i=0;i<HB;i++)b.push(0);list.forEach(function(p){var k=Math.min(HB-1,Math.floor((p[0]+1)/2*HB));b[k]++});return b}
function hist(c,y,h,list,col,label,dash){
  box(c,SX0,y,SW,h,'#05070a');c.strokeStyle='#48484a';c.lineWidth=1.5;c.strokeRect(SX0,y,SW,h);
  tx(c,label,SX0+12,y+28,24,'#f5f5f7','left');
  var b=hbins(list),w=SW/HB,i;c.fillStyle=col;
  for(i=0;i<HB;i++){var bh=Math.min(h-6,b[i]/HMAX*(h-6));if(bh>0)c.fillRect(SX0+i*w+2,y+h-bh,w-4,bh)}
  if(dash){c.strokeStyle='#FFD60A';c.lineWidth=3;c.setLineDash([9,7]);c.beginPath();
    for(i=0;i<HB;i++){var u=-1+(i+.5)/HB*2,bh2=300/HB*2*env(u)/HNORM/HMAX*(h-6),xx=SX0+(i+.5)*w;if(i)c.lineTo(xx,y+h-bh2);else c.moveTo(xx,y+h-bh2)}
    c.stroke();c.setLineDash([])}}
var HNORM=(function(){var z=0,i;for(i=0;i<400;i++)z+=env(-1+(i+.5)/200)/200;return z/2*2})();
lab('sc-q6a',{init:function(){return {A:[],B:[],AB:[],q:{A:0,B:0,AB:0},now:'',T:0,both:0}},
  act:function(a,S){S[a]=[];S.q[a]=300;S.now=a;S.T=0;if(a==='AB')S.both=1},
  draw:function(c,S,t,dt){
    var y=110,WX=420,k;tx(c,'위에서 본 장치',60,36,22,'#d2d9e4','left');
    box(c,60,y+10,120,60,'#3a3a3c',14);tx(c,'광원',120,y+48,26);
    var oA=S.now==='A'||S.now==='AB',oB=S.now==='B'||S.now==='AB';
    wall(c,WX,50,240,[y-10,y+70],26);
    if(!oA){box(c,WX-9,y-23,18,26,'#FF453A',3)}
    if(!oB){box(c,WX-9,y+57,18,26,'#FF453A',3)}
    tx(c,'틈 A',WX+60,y-6,24,oA?'#64D2FF':'#8e8e93','left');tx(c,'틈 B',WX+60,y+84,24,oB?'#64D2FF':'#8e8e93','left');
    box(c,900,50,16,190,'#e5e5ea',4);tx(c,'화면',958,150,24,'#d2d9e4','left');
    if(S.now){S.T+=dt;['A','B','AB'].forEach(function(key){if(S.q[key]>0){var n=Math.min(S.q[key],Math.max(1,Math.round(dt*100))),f=key==='AB'?I2:I1;
        for(k=0;k<n;k++)S[key].push([sample(f),Math.random()]);S.q[key]-=n}});
      if(S.q[S.now]>0){var ph=(S.T*2)%1,sy=S.now==='A'?y+3:S.now==='B'?y+70:(Math.floor(S.T*2)%2?y+70:y+3);
        if(ph<.5)dot(c,120+ph*2*(WX-130),y+40+(sy-y-40)*ph*2*.0,6,'#ff6b60');
        else dot(c,WX+(900-WX)*(ph-.5)*2,sy+(150-sy)*(ph-.5)*2,6,'#ff6b60')}}
    hist(c,290,110,S.A,'#64D2FF','A만 열기 (틈 B 닫음)');
    hist(c,415,110,S.B,'#64D2FF','B만 열기 (틈 A 닫음)');
    hist(c,540,110,S.AB,'#ff6b60','둘 다 열기',S.both&&S.AB.length>=300);
    tx(c,'가로 = 화면 위의 자리 · 막대 높이 = 그 자리에 쌓인 광자 수 (같은 눈금)',60,676,21,'#8e8e93','left');
    if(S.both&&S.AB.length>=300)tx(c,'노란 점선 = 확률만 더한다면 예상되는 모양',60,708,22,'#FFD60A','left');
    note(c,'양자역학 예측대로 만든 모의실험 · 거리와 크기는 과장')},
  done:function(S){return S.A.length>=300&&S.B.length>=300&&S.AB.length>=300}});

/* 6-2 · 지워지는 양 */
lab('sc-q6b',{init:function(){return {u:.28,moved:0,rec:[],cmp:0}},
  act:function(a,S){if(a==='rec'){if(!S.moved)return;if(S.rec.every(function(r){return Math.abs(r-S.u)>.03}))S.rec.push(S.u)}
    else if(a==='cmp'&&S.rec.length>5)S.cmp=1},
  grab:function(S,x,y){return y<300},
  drag:function(S,x,y){S.u=Math.max(-1,Math.min(1,(x-SX0)/SW*2-1));S.moved=1},
  draw:function(c,S,t,dt){
    var u=S.u,r=Math.sqrt(env(u)),th=11*u,gx=SX0,gy=70,gw=SW,gh=190,i;
    tx(c,'화면의 어느 자리 P에서 나올까? 그래프를 끌어 P를 옮겨요',60,36,24,'#d2d9e4','left');
    box(c,gx,gy,gw,gh,'#05070a');c.strokeStyle='#48484a';c.lineWidth=1.5;c.strokeRect(gx,gy,gw,gh);
    tx(c,'기록한 밝기',gx+12,gy+26,21,'#8e8e93','left');
    if(S.cmp){c.setLineDash([9,7]);c.strokeStyle='#64D2FF';c.lineWidth=3;c.beginPath();for(i=0;i<=200;i++){var v=-1+i/100,yy=gy+gh-8-env(v)*(gh-30);if(i)c.lineTo(gx+i*5,yy);else c.moveTo(gx,yy)}c.stroke();c.setLineDash([]);
      c.strokeStyle='#FFD60A';c.lineWidth=3;c.beginPath();for(i=0;i<=400;i++){var v2=-1+i/200,y2=gy+gh-8-I2(v2)*(gh-30);if(i)c.lineTo(gx+i*2.5,y2);else c.moveTo(gx,y2)}c.stroke()}
    S.rec.forEach(function(q){dot(c,gx+(q+1)/2*gw,gy+gh-8-I2(q)*(gh-30),8,'#ff6b60')});
    var px=gx+(u+1)/2*gw;c.strokeStyle='#f5f5f7';c.lineWidth=2;c.beginPath();c.moveTo(px,gy);c.lineTo(px,gy+gh);c.stroke();dot(c,px,gy+gh+4,13,'#f5f5f7');tx(c,'P',px,gy+gh+10,20,'#000');
    if(S.cmp){tx(c,'─ ─ 제곱하고 더하기',gx+gw-300,gy+26,21,'#64D2FF','left');tx(c,'─── 더하고 제곱하기',gx+gw-300,gy+52,21,'#FFD60A','left')}
    /* 화살표 */
    var ox=340,oy=560,k=125,ax=ox+r*k*Math.cos(-th),ay=oy+r*k*Math.sin(-th),sx=ox+2*r*k*Math.cos(th)*1,sy=oy;
    function arr(x1,y1,x2,y2,col,w){c.strokeStyle=col;c.fillStyle=col;c.lineWidth=w||5;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();var a=Math.atan2(y2-y1,x2-x1),L=14;
      if(Math.hypot(x2-x1,y2-y1)>L){c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-L*Math.cos(a-.4),y2-L*Math.sin(a-.4));c.lineTo(x2-L*Math.cos(a+.4),y2-L*Math.sin(a+.4));c.fill()}}
    tx(c,'두 틈에서 온 값(화살표)',60,316,24,'#d2d9e4','left');
    box(c,60,330,560,360,'#05070a');
    arr(ox,oy,ax,ay,'#64D2FF',5);
    arr(ax,ay,sx,sy,'#FF9F0A',5);
    arr(ox,oy+0,sx,sy,'#FFD60A',6);
    tx(c,'━ 틈 A에서 온 값',76,364,21,'#64D2FF','left');tx(c,'━ 틈 B에서 온 값 (A 끝에 이어 붙임)',76,392,21,'#FF9F0A','left');tx(c,'━ 더한 값 (처음~끝)',76,420,21,'#FFD60A','left');
    /* 제곱 막대 */
    var sum=2*r*Math.cos(th),sq=sum*sum/4;
    tx(c,'더한 값 → 제곱(그 자리 밝기)',660,316,24,'#d2d9e4','left');
    tx(c,'더한 값의 크기',660,364,21,'#FFD60A','left');box(c,660,374,400,34,'#2c2c2e',8);box(c,660,374,Math.abs(sum)/2*400,34,'#FFD60A',8);
    tx(c,'제곱 = 그 자리 밝기',660,438,21,'#ff6b60','left');box(c,660,448,400,34,'#2c2c2e',8);box(c,660,448,sq*400,34,'#ff6b60',8);
    if(sq<.02)tx(c,'두 값이 서로 반대 → 지워져요!',660,516,24,'#30D158','left');
    if(S.cmp){var m1=env(u);tx(c,'(비교) 제곱하고 더하기 → 안 지워짐',660,568,21,'#64D2FF','left');box(c,660,578,400,34,'#2c2c2e',8);box(c,660,578,m1*400,34,'#64D2FF',8)}
    note(c,'값을 화살표로 단순하게 그린 모형이에요 · 광자가 둘로 쪼개지는 건 아니에요')},
  done:function(S){return S.rec.length>5&&S.cmp}});

/* 9-1 · 단서가 남는다는 뜻 */
lab('sc-q8a',{init:function(){return {rows:{},q:{},cur:null,T:0}},
  act:function(a,S){var D={v0:0,v50:.5,v100:1}[a];S.rows[a]=[];S.q[a]=300;S.cur=a;S.T=0},
  draw:function(c,S,t,dt){
    var y=120,WX=380,D={v0:0,v50:.5,v100:1},Dc=S.cur?D[S.cur]:0,ang=Dc*.9;
    tx(c,'위에서 본 장치 (단순한 모형)',60,34,22,'#d2d9e4','left');
    box(c,60,y-20,110,60,'#3a3a3c',14);tx(c,'광원',115,y+18,26);
    wall(c,WX,50,230,[y-30,y+50],26);
    box(c,WX+60,y-52,150,110,'#1c1c1e',14);c.strokeStyle='#636366';c.lineWidth=2;c.strokeRect(WX+60,y-52,150,110);
    tx(c,'바늘 장치',WX+135,y-60,20,'#8e8e93');
    function nd(a,col){c.strokeStyle=col;c.lineWidth=7;c.beginPath();c.moveTo(WX+100,y+30);c.lineTo(WX+100+68*Math.cos(a),y+30+68*Math.sin(a)*1);c.stroke()}
    nd(-ang,'#64D2FF');nd(ang,'#FF9F0A');dot(c,WX+100,y+30,7,'#f5f5f7');
    tx(c,'위 틈 → 위로',WX+250,y-4,22,'#64D2FF','left');tx(c,'아래 틈 → 아래로',WX+250,y+30,22,'#FF9F0A','left');
    tx(c,'바늘이 얼마나 움직이는지는 아래 단추로 정해요',WX+250,y+68,20,'#8e8e93','left');
    ['v0','v50','v100'].forEach(function(key){if(S.q[key]>0){var Dk=D[key],n=Math.min(S.q[key],Math.max(1,Math.round(dt*100))),V=Math.sqrt(1-Dk*Dk),f=function(u){return env(u)*(1+V*Math.cos(22*u))/2};
      for(var k=0;k<n;k++)S.rows[key].push([sample(f),Math.random()]);S.q[key]-=n}});
    [['v0','바늘 움직임 0'],['v50','바늘 움직임 중간'],['v100','바늘 움직임 크게']].forEach(function(r,i){
      var yy=266+i*140,Dr=D[r[0]],ov=Math.round(Math.sqrt(1-Dr*Dr)*100),has=S.rows[r[0]];
      tx(c,r[1],60,yy+26,24,'#f5f5f7','left');
      box(c,330,yy,730,76,'#05070a');c.strokeStyle='#48484a';c.lineWidth=1.5;c.strokeRect(330,yy,730,76);
      if(has){has.forEach(function(p){dot(c,330+(p[0]+1)/2*730,yy+6+p[1]*64,1.8,'#64D2FF')});
        tx(c,'두 바늘 겹침 '+ov+'%  ·  줄무늬 선명도 '+ov+'%',330,yy+104,22,'#FFD60A','left');
        tx(c,ov>=100?'구별 못 함 → 더한 뒤 제곱':ov>0?'조금 구별':'구별 가능 → 확률을 따로 더함',60,yy+56,21,ov>=100?'#30D158':'#d2d9e4','left')}});
    note(c,'이상적인 경우의 모의실험 · 장치를 단순하게 그린 모형이에요')},
  done:function(S){return S.q.v0===0&&S.q.v50===0&&S.q.v100===0&&S.rows.v0&&S.rows.v50&&S.rows.v100}});

/* 표지: 벽 앞까지만 그린다 (뒤쪽 무늬는 답이므로 그리지 않음) */
/* b · 달군 쇠의 색: 실제 = 플랑크 곡선, 옛 이론 = 레일리-진스 (파장 0~8㎛). 높이 비율만 줄여 그린다 */
var BX0=90,BX1=1080,BY0=280,BY1=650;
function planck(l,T){return 1/(Math.pow(l,5)*(Math.exp(14388/(l*T))-1))}
function rayleigh(l,T){return T/(14388*Math.pow(l,4))}
function glow(C){var k=[[600,[110,18,6]],[800,[205,45,10]],[1000,[255,105,20]],[1200,[255,165,55]],[1500,[255,232,190]]],i=1;while(i<k.length-1&&C>k[i][0])i++;
  var a=k[i-1],b=k[i],u=(C-a[0])/(b[0]-a[0]);return 'rgb('+a[1].map(function(v,j){return Math.round(v+(b[1][j]-v)*u)}).join(',')+')'}
lab('sc-qb',{init:function(){return {C:900,got:{},bh:70,aidOn:0}},
  aidDrag:function(S,x,y){if(x>340)return;S.bh=Math.max(20,Math.min(212,250-y));S.aidOn=1},
  act:function(a,S){S.got[a]=1},
  grab:function(S,x,y){return x>530&&x<1100&&y>55&&y<190},
  drag:function(S,x,y){S.C=Math.round((600+Math.max(0,Math.min(1,(x-570)/480))*900)/10)*10},
  draw:function(c,S,t,dt){
    var col=glow(S.C),T=S.C+273;
    c.save();c.shadowColor=col;c.shadowBlur=20+(S.C-600)/900*70;box(c,70,62,380,80,col,20);c.restore();box(c,450,77,70,50,'#48484a',10);
    tx(c,'달군 쇠 '+S.C+'℃',260,190,32);
    tx(c,'온도 손잡이를 끌어요',810,68,26,'#64D2FF');box(c,570,112,480,12,'#2c2c2e',6);
    var kx=570+(S.C-600)/900*480;box(c,570,112,kx-570,12,'#64D2FF',6);dot(c,kx,118,30,'#64D2FF');tx(c,'↔',kx,128,30,'#000');
    tx(c,'600℃',570,184,22,'#8e8e93');tx(c,'1500℃',1050,184,22,'#8e8e93');
    var X=function(l){return BX0+(BX1-BX0)*l/8};
    var gr=c.createLinearGradient(X(.38),0,X(.75),0);[[0,'#8b5cf6'],[.25,'#3b82f6'],[.45,'#22c55e'],[.65,'#facc15'],[.82,'#fb923c'],[1,'#ef4444']].forEach(function(q){gr.addColorStop(q[0],q[1])});
    c.globalAlpha=.28;c.fillStyle=gr;c.fillRect(X(.38),BY0,X(.75)-X(.38),BY1-BY0);c.globalAlpha=1;tx(c,'눈에 보이는 빛',X(.75)+8,BY0+24,20,'#d2d9e4','left');tx(c,'(온도가 바뀌어도 이 자리 그대로)',X(.75)+8,BY0+46,17,'#8e8e93','left');
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;[.38,.75].forEach(function(l){c.beginPath();c.moveTo(X(l),BY0);c.lineTo(X(l),BY1);c.stroke()});
    ln0(c,BX0,BY1,BX1,BY1);ln0(c,BX0,BY0,BX0,BY1);
    tx(c,'나오는 빛의 양',BX0-20,BY0-18,22,'#d2d9e4','left');tx(c,'← 짧은 파장',BX0,BY1+34,22,'#d2d9e4','left');tx(c,'긴 파장 →',BX1,BY1+34,22,'#d2d9e4','right');
    var pk=planck(2898/T,T),H0=(BY1-BY0-30)*(.3+.7*(S.C-600)/900);
    function curve(f,color,w,dash){var over=false;c.save();c.beginPath();c.rect(BX0,BY0,BX1-BX0,BY1-BY0+4);c.clip();c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();
      for(var i=1;i<=400;i++){var l=i*.02,y=BY1-H0*f(l,T)/pk;if(y<BY0){over=true;y=BY0-20}i>1?c.lineTo(X(l),y):c.moveTo(X(l),y)}c.stroke();c.restore();return over}
    if(S.got.meas)curve(planck,'#FF9F0A',9);
    if(S.got.old&&curve(rayleigh,'#ff453a',6))tx(c,'↑ 옛 이론은 끝없이 커져요',590,BY0+60,24,'#ff6b60');
    if(S.got['new'])curve(planck,'#fff',4,[14,12]);
    if(S.got.meas||S.got['new']){var Pr=function(l,TT){return planck(l,TT)},rd=Pr(.7,T)/Pr(.7,1773)*100,rt=Pr(.45,T)/Pr(.7,T)*100,vc=rt<.1?'붉게 보여요':rt<.3?'주황빛으로 보여요':rt<1?'노랗게 보여요':'흰빛에 가까워요';
      box(c,745,292,340,140,'#111a26',14);c.strokeStyle='#FFD60A';c.lineWidth=2;c.strokeRect(745,292,340,140);tx(c,'눈에 보이는 빛만 따로 보면',915,322,21,'#d2d9e4');
      tx(c,'붉은 쪽 세기 '+(rd<1?rd.toFixed(3):rd<10?rd.toFixed(1):Math.round(rd))+' (1500℃=100)',915,356,21,'#ef4444');
      tx(c,'푸른 쪽은 붉은 쪽의 '+(rt<1?rt.toFixed(2):rt.toFixed(1))+'%',915,386,21,'#60a5fa');tx(c,'→ '+vc,915,419,24,'#FFD60A')}
    if(!S.got.meas&&!S.got.old&&!S.got['new'])tx(c,'버튼을 눌러 그래프를 그려 보세요',590,450,28,'#8e8e93');
    var lx=110;[['meas','주황: 실제로 잰 값','#FF9F0A'],['old','빨강: 옛 이론','#ff6b60'],['new','흰 점선: 덩어리 생각','#fff']].forEach(function(k,i){if(S.got[k[0]])tx(c,k[1],lx+i*340,722,24,k[2],'left')});
    note(c,'색과 그래프는 대략의 모형 · 높이 비율은 줄여서 그렸어요')},
  done:function(S){return !!(S.got.meas&&S.got.old&&S.got['new'])},
  aid:function(c,S,t){
    var G=250,sc0=28+(S.C-600)/900*22,N=24,by=G-S.bh,cnt=0,i;
    c.fillStyle='#16202c';c.fillRect(0,G+6,340,8);
    [['붉은빛',40,'#ff6b60'],['파란빛',110,'#64D2FF'],['자외선',200,'#BF5AF2']].forEach(function(k){var y=G-k[1];c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1;c.beginPath();c.moveTo(62,y);c.lineTo(336,y);c.stroke();tx(c,k[0],4,y+5,15,k[2],'left')});
    for(i=0;i<N;i++){var pw=-Math.log(1-(i+.5)/N)*sc0,u=(t*1.1+i*.37)%1,y=G-pw*4*u*(1-u)-8,x=72+i*10.8,over=pw>=S.bh;if(over)cnt++;
      var hi_=S.aidOn&&y<by;dot(c,x,y,5.2,hi_?'#FFD60A':'#FF9F0A');
      if(!S.aidOn||!hi_){c.fillStyle='#000';c.fillRect(x-2.6,y-1.6,1.4,1.4);c.fillRect(x+1.2,y-1.6,1.4,1.4)}}
    c.strokeStyle='#fff';c.lineWidth=3;c.setLineDash([8,5]);c.beginPath();c.moveTo(62,by);c.lineTo(336,by);c.stroke();c.setLineDash([]);
    box(c,330,by-4,8,G-by+6,'#d2d9e4',3);dot(c,200,by,11,'#64D2FF');tx(c,'↕',200,by+6,16,'#000');
    tx(c,S.aidOn?'바 높이 = 빛 덩어리 크기':'바(점선)를 위아래로 끌어 보세요',170,22,17,S.aidOn?'#d2d9e4':'#64D2FF');
    box(c,352,30,136,240,'#111a26',12);
    if(!S.aidOn){tx(c,'끌기 전',420,155,18,'#636366');return}
    tx(c,'바를 넘은 알갱이',420,58,15,'#d2d9e4');tx(c,cnt+'명',420,112,40,cnt?'#FFD60A':'#ff6b60');tx(c,'(전체 '+N+'명)',420,136,14,'#8e8e93');
    tx(c,cnt>=6?'빛이 많이 나와요':cnt?'빛이 조금 나와요':'아무도 못 넘어요',420,178,17,cnt?'#FFD60A':'#ff6b60');
    if(!cnt)tx(c,'→ 이 빛은 안 나와요',420,202,15,'#ff6b60');
    tx(c,'온도를 올리면',420,238,14,'#8e8e93');tx(c,'힘센 알갱이가 늘어요',420,258,14,'#8e8e93');
    tx(c,'넘은 수 = 그래프에서 그 빛의 높이',170,284,16,'#FFD60A')}});
function ln0(c,x1,y1,x2,y2){c.strokeStyle='#8e8e93';c.lineWidth=2;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}

/* p · 빛으로 전자 꺼내기: 빨강은 세게 해도 0, 자외선은 약해도 나온다 */
var PE=[['rw','빨간빛 · 약하게',0,0],['rs','빨간빛 · 세게',0,1],['uw','자외선 · 약하게',1,0],['us','자외선 · 세게',1,1]];
lab('sc-qp',{init:function(){return {now:null,T:0,e:[],acc:0,n:0,got:{}}},
  act:function(a,S){S.now=a;S.T=0;S.e=[];S.acc=0;S.n=0},
  draw:function(c,S,t,dt){
    var k=PE.filter(function(p){return p[0]===S.now})[0],LX=150,LY=80,HX=520,HY=300;
    box(c,330,HY,420,34,'#8e8e93',6);tx(c,'금속판',800,HY+26,24,'#d2d9e4');
    box(c,LX-60,LY-40,120,70,'#48484a',16);tx(c,'빛',LX,LY+6,26);
    if(k){S.T+=dt;var uv=k[2],hard=k[3],p=Math.min(1,S.T/.6),col=uv?'166,120,255':'255,69,58';
      c.fillStyle='rgba('+col+','+(hard?.6:.22)+')';c.beginPath();c.moveTo(LX+30,LY+20);c.lineTo(LX+30+(HX+80-LX-30)*p,LY+20+(HY-LY-20)*p);c.lineTo(LX+30+(HX-80-LX-30)*p,LY+20+(HY-LY-20)*p);c.closePath();c.fill();
      tx(c,k[1],LX+40,LY+100,26,uv?'#b79cff':'#ff6b60');
      if(uv&&S.T>.6){S.acc+=dt*(hard?9:2);while(S.acc>=1){S.acc--;S.n++;S.e.push({x:HX-50+Math.random()*100,y:HY-12,vx:80+Math.random()*180,vy:-(120+Math.random()*90)})}}
      for(var i=S.e.length-1;i>=0;i--){var e=S.e[i];e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.y<20||e.x>830){S.e.splice(i,1);continue}dot(c,e.x,e.y,13,'#64D2FF');tx(c,'−',e.x,e.y+8,24,'#000')}
      tx(c,'튀어나온 전자',980,200,26,'#d2d9e4');tx(c,S.n+'개',980,265,56,'#64D2FF');
      if(S.T>2)S.got[S.now]=1}
    else tx(c,'빛을 골라 비춰 보세요',760,150,30,'#d2d9e4');
    var all=PE.every(function(p){return S.got[p[0]]});
    PE.forEach(function(p,i){var y=370+i*86;box(c,20,y,1080,76,'#111a26',12);tx(c,p[1],44,y+48,28,p[2]?'#b79cff':'#ff6b60','left');
      if(!S.got[p[0]]){tx(c,'눌러 보기 전',480,y+48,26,'#48484a');return}
      tx(c,p[2]?(p[3]?'전자 많이 나옴':'전자 조금 나옴'):'전자 0개',480,y+48,28,p[2]?'#64D2FF':'#8e8e93');
      if(all){tx(c,'광자',690,y+48,24,'#8e8e93');var n=p[3]?8:3;for(var j=0;j<n;j++)dot(c,750+j*42,y+38,p[2]?15:7,p[2]?'#a678ff':'#ff453a')}});
    note(c,'자외선은 눈에 안 보여 보라색으로 그렸어요 · 금속의 한 예')},
  done:function(S){return PE.every(function(p){return S.got[p[0]]})}});

/* a · 수소의 선 색: 칸 높이는 실제 에너지 비율 */
var LV={2:640,3:330,4:221,5:170},EX0={3:190,4:310,5:430},LINE={3:[656,'#ff3b30','빨강'],4:[486,'#28d4e8','청록'],5:[434,'#7d5cff','보라']};
lab('sc-qa',{init:function(){return {fall:{},hold:0,hy:0}},
  act:function(a,S){var n=+a.slice(1);if(S.fall[n]===undefined)S.fall[n]=0},
  grab:function(S,x,y){S.hold=0;[3,4,5].forEach(function(n){if(S.fall[n]===undefined&&Math.hypot(x-EX0[n],y-LV[n])<48)S.hold=n});if(S.hold)S.hy=LV[S.hold];return !!S.hold},
  drag:function(S,x,y){if(S.hold)S.hy=Math.max(LV[S.hold],Math.min(LV[2],y))},
  drop:function(S){var n=S.hold;S.hold=0;if(n&&S.hy>LV[2]-90)document.querySelector('#sc-qa [data-a="n'+n+'"]').click()},
  draw:function(c,S,t,dt){
    tx(c,'수소 원자 속 전자의 에너지 칸',290,60,28,'#d2d9e4');tx(c,'네온 대신 가장 간단한 수소로 봐요',290,92,22,'#8e8e93');
    [2,3,4,5].forEach(function(n){ln0(c,90,LV[n],500,LV[n]);tx(c,n+'칸',520,LV[n]+9,26,'#d2d9e4','left')});
    tx(c,'↑ 에너지가 높다',90,120,22,'#8e8e93','left');tx(c,'전자를 끌어 2칸에 놓아요',290,700,26,'#64D2FF');
    box(c,620,70,460,140,'#05070a',16);c.save();c.font='700 104'+FONT;c.textAlign='center';c.shadowColor='#ff5a1f';c.shadowBlur=30;c.lineJoin='round';c.strokeStyle='#ff7a45';c.lineWidth=7;c.strokeText('OPEN',850,178);c.shadowBlur=8;c.lineWidth=2;c.strokeStyle='#ffd9c2';c.strokeText('OPEN',850,178);c.restore();tx(c,'네온사인',850,240,24,'#d2d9e4');
    var SX=600,SW0=480,SXf=function(l){return SX+SW0*(l-400)/300};
    tx(c,'전구 빛을 색으로 나누면',SX,330,24,'#d2d9e4','left');
    var g=c.createLinearGradient(SX,0,SX+SW0,0);[['0','#5b2bd6'],['0.25','#1f7bff'],['0.45','#20d070'],['0.6','#ffe23a'],['0.72','#ff9a1f'],['0.85','#ff3b30'],['1','#a31008']].forEach(function(s){g.addColorStop(+s[0],s[1])});box(c,SX,350,SW0,80,g,8);
    tx(c,'수소 빛을 색으로 나누면',SX,500,24,'#d2d9e4','left');box(c,SX,520,SW0,120,'#05070a',8);c.strokeStyle='#48484a';c.lineWidth=2;c.strokeRect(SX,520,SW0,120);
    var seen=0;[3,4,5].forEach(function(n){var f=S.fall[n],L=LINE[n];
      if(f!==undefined){f=S.fall[n]=Math.min(2,f+dt);
        if(f>.4&&f<1.3){var u=(f-.4)/.9,px=EX0[n]+(SXf(L[0])-EX0[n])*u,py=LV[2]+(580-LV[2])*u;c.strokeStyle=L[1];c.lineWidth=6;c.beginPath();for(var i=0;i<=60;i++){var a=px-60+i,b=py+Math.sin(i/(L[0]/45)+t*14)*12;i?c.lineTo(a,b):c.moveTo(a,b)}c.stroke()}
        if(f>=1.3){seen++;c.fillStyle=L[1];c.fillRect(SXf(L[0])-4,522,8,116);tx(c,L[2],SXf(L[0]),674,24,L[1]);tx(c,n+'→2칸',SXf(L[0]),704,20,'#8e8e93')}}
      var y=f===undefined?(S.hold===n?S.hy:LV[n]):LV[n]+(LV[2]-LV[n])*Math.min(1,f/.4);
      dot(c,EX0[n],y,24,'#64D2FF');tx(c,'−',EX0[n],y+11,36,'#000')});
    if(!seen)tx(c,'아직 아무 색도 안 나왔어요',SX+SW0/2,588,24,'#636366');
    note(c,'에너지 칸 모형 · 수소는 다른 선도 더 있어요')},
  done:function(S){return [3,4,5].every(function(n){return S.fall[n]>=1.3})}});

function cover(c,t){
  var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var wx=1500;c.save();c.beginPath();c.rect(1020,80,wx-1020,640);c.clip();c.lineWidth=5;
  for(var i=0;i<9;i++){var r=((t*60+i*70)%630);c.strokeStyle='rgba(100,210,255,'+(.6*(1-r/630))+')';c.beginPath();c.arc(1040,400,r,-1.2,1.2);c.stroke()}
  for(var j=0;j<4;j++){var p=(t*.35+j/4)%1;dot(c,1060+420*p,400+(j%2?1:-1)*(20+j*30)*p,13,'#FF9F0A')}
  c.restore();wall(c,wx,90,710,[320,480],50);box(c,1760,90,30,620,'#1c2430',6);tx(c,'?',1775,420,64,'#FFD60A');
}
/* 정리 카드 */
var END=[
 function(c,w,h){box(c,0,0,w,h,'#0b1119',12);tx(c,'구슬',60,80,26);tx(c,'물결',60,220,26);
   for(var i=0;i<60;i++)dot(c,(i%2?190:340)+(i*37%44)-22,50+(i*53%60),4,'#FF9F0A');strip(c,120,180,330,70,I2,'#64D2FF')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var n=10+Math.floor((t%5)*260);for(var i=0;i<n;i++){var u=END.P[i%END.P.length];dot(c,236+u[0]*215,30+u[1]*240,n<100?4:2,'#64D2FF')}},
 function(c,w,h){box(c,0,0,w,h,'#0b1119',12);tx(c,'흔적 없음',236,40,24);strip(c,30,56,412,80,I2,'#64D2FF');tx(c,'흔적 있음',236,180,24);strip(c,30,196,412,80,I1,'#64D2FF')}];
END.P=[];for(var i=0;i<1400;i++)END.P.push([sample(I2),Math.random()]);

(function(){
  function anim(id,list,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',0,function(t){cover(cc,t)});
  var ec=$$('#sc-end canvas.endc'),cs=ec.map(function(e){return hi(e,472,300)});
  anim('sc-end',0,function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
