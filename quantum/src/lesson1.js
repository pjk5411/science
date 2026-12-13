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

/* 한 장면 = {S:처음 상태, act(name,S), draw(c,S,t,dt), done(S)} */
function lab(id,o){
  var sc=document.getElementById(id),c=hi(sc.querySelector('canvas'),W,H),S,rf=0,run=false,last=0,t=0;
  var res=sc.querySelector('.res'),easy=sc.querySelector('.easy');
  function reset(){S=o.init();t=0;res.classList.remove('on');easy.classList.remove('on');
    [].forEach.call(sc.querySelectorAll('.gbtn,.ok button'),function(b){b.classList.remove('sel')});
    [].forEach.call(sc.querySelectorAll('.abtn'),function(b){b.classList.remove('used')})}
  function loop(ts){if(!run)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;t+=dt;
    c.clearRect(0,0,W,H);box(c,0,0,W,H,'#0b1119',16);o.draw(c,S,t,dt);
    if(o.done(S))res.classList.add('on');rf=requestAnimationFrame(loop)}
  sc.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.g!=null){[].forEach.call(sc.querySelectorAll('.gbtn'),function(x){x.classList.toggle('sel',x===b)})}
    else if(b.dataset.a){if(b.dataset.a==='reset')reset();else{o.act(b.dataset.a,S,t);b.classList.add('used')}}
    else if(b.dataset.ok){[].forEach.call(sc.querySelectorAll('.ok button'),function(x){x.classList.toggle('sel',x===b)});easy.classList.toggle('on',b.dataset.ok==='n')}
    b.blur()});
  if(o.drag){var cv=sc.querySelector('canvas'),down=false;cv.style.touchAction='none';cv.style.cursor='grab';
    var xy=function(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]},
      at=function(e){var p=xy(e);o.drag(S,p[0],p[1])};
    cv.addEventListener('pointerdown',function(e){var p=xy(e);if(o.grab&&!o.grab(S,p[0],p[1]))return;down=true;cv.setPointerCapture(e.pointerId);at(e)});
    cv.addEventListener('pointermove',function(e){if(down)at(e)});
    cv.addEventListener('pointerup',function(){down=false});cv.addEventListener('pointercancel',function(){down=false})}
  reset();
  reg(id,{enter:function(){reset();run=true;last=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
}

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
  done:function(S){return !!(S.got[1]&&S.got[2])}});

/* 물결의 이름 · 간섭 */
function sine(c,x0,x1,y,A,ph,col,w){c.strokeStyle=col;c.lineWidth=w||5;c.beginPath();for(var x=x0;x<=x1;x+=4){var v=y-A*Math.sin((x-x0)/150*TAU-ph);x===x0?c.moveTo(x,v):c.lineTo(x,v)}c.stroke()}
lab('sc-qw',{init:function(){return {got:{}}},
  act:function(a,S){S.got[a]=1},
  draw:function(c,S,t,dt){
    var ph=t*2.2;tx(c,'옆에서 본 물결',40,52,26,'#d2d9e4','left');
    c.strokeStyle='#48484a';c.lineWidth=2;c.beginPath();c.moveTo(60,190);c.lineTo(1060,190);c.stroke();
    sine(c,60,1060,190,75,ph,'#64D2FF',7);
    if(S.got.name){var k=(ph+TAU/4)%TAU,x1=60+k/TAU*150+150,x2=x1+150,xg=x1+75;
      dot(c,x1,115,11,'#FFD60A');tx(c,'마루 (높은 곳)',x1,90,26,'#FFD60A');dot(c,xg,265,11,'#FF9F0A');tx(c,'골 (낮은 곳)',xg,310,26,'#FF9F0A');
      c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(x1+300,100);c.lineTo(x1+450,100);c.stroke();[x1+300,x1+450].forEach(function(x){c.beginPath();c.moveTo(x,86);c.lineTo(x,114);c.stroke()});tx(c,'파장 (마루에서 다음 마루)',x1+375,70,24)}
    [['cc','마루 + 마루',350],['ct','마루 + 골',560]].forEach(function(k){var y=k[2],on=S.got[k[0]],opp=k[0]==='ct';box(c,30,y,1060,190,'#111a26',14);
      tx(c,k[1],60,y+40,30,'#f5f5f7','left');
      if(!on){tx(c,'눌러 보기 전',560,y+115,26,'#636366');return}
      var mid=y+118;sine(c,60,360,mid-28,24,ph,'#64D2FF',4);sine(c,60,360,mid+38,24,ph+(opp?Math.PI:0),'#BF5AF2',4);
      tx(c,'→',405,mid+12,44);sine(c,450,750,mid,opp?0:48,ph,'#FFD60A',7);
      tx(c,opp?'상쇄 간섭':'보강 간섭',920,mid-6,34,'#FFD60A');tx(c,opp?'서로 지워져 잔잔':'더 높아지고 세짐',920,mid+36,24,'#d2d9e4')});
    note(c,'두 물결의 높이를 더한 모형 · 물은 제자리에서 오르내려요')},
  done:function(S){return !!(S.got.name&&S.got.cc&&S.got.ct)}});

/* 전자가 뭐예요 */
function sign(c,x,y,s,col){c.fillStyle=col||'#000';c.fillRect(x-s,y-2,s*2,4)}
function elec(c,x,y,r){dot(c,x,y,r,'#64D2FF');sign(c,x,y,r*.55)}
lab('sc-qe',{init:function(){return {got:{},T:{}}},
  act:function(a,S){S.got[a]=1;S.T[a]=0},
  draw:function(c,S,t,dt){
    [['rub','풍선을 털옷에'],['atom','종이 속을 확대하면'],['gun','전자를 꺼내면']].forEach(function(k,i){
      var x=30+i*360,cx=x+170;box(c,x,40,340,660,'#111a26',14);tx(c,k[1],cx,88,28);
      if(!S.got[k[0]]){tx(c,'?',cx,400,90,'#48484a');return}
      var T=(S.T[k[0]]+=dt);
      if(k[0]==='rub'){var rubbing=T<2,bx=cx+(rubbing?Math.sin(T*11)*40:0),by=rubbing?400:270;
        c.fillStyle='#7d5a44';c.beginPath();c.moveTo(x+30,500);c.bezierCurveTo(x+90,440,x+250,440,x+310,500);c.lineTo(x+310,560);c.lineTo(x+30,560);c.fill();tx(c,'털옷',cx,540,24);
        c.fillStyle='#ff6b81';c.beginPath();c.ellipse(bx,by,82,100,0,0,TAU);c.fill();c.beginPath();c.moveTo(bx-10,by+98);c.lineTo(bx+10,by+98);c.lineTo(bx,by+114);c.fill();
        var n=Math.min(8,Math.floor(T*4));for(var m=0;m<n;m++)elec(c,bx-45+(m%4)*30,by+30+Math.floor(m/4)*34,11);
        if(!rubbing){var up=Math.min(1,(T-2)*1.2);[-60,-10,45].forEach(function(dx,q){box(c,cx+dx,420-up*(30+q*7),22,12,'#f5f5f7',2)})}
        tx(c,rubbing?'문질문질…':'종잇조각이 끌려와요',cx,620,25,'#FFD60A');tx(c,'전자가 풍선으로 옮겨 갔어요',cx,662,21,'#d2d9e4')}
      else if(k[0]==='atom'){for(var q=0;q<260;q++){var r=130*Math.sqrt((q*.618)%1),a=q*2.39996;c.globalAlpha=.55*(1-r/150);dot(c,cx+Math.cos(a)*r,360+Math.sin(a)*r,7,'#64D2FF')}c.globalAlpha=1;
        dot(c,cx,360,26,'#FF9F0A');sign(c,cx,360,13);c.fillStyle='#000';c.fillRect(cx-2,347,4,26);tx(c,'원자핵 (+)',cx,410,23,'#FF9F0A');
        [0,1,2].forEach(function(m){var a=m*2.1+Math.floor(t*3+m)*1.7,r=60+((Math.floor(t*3)+m)*37%50);elec(c,cx+Math.cos(a)*r,360+Math.sin(a)*r,12)});
        tx(c,'원자 속의 전자 (−)',cx,620,25,'#FFD60A');tx(c,'모든 물질은 원자로 돼요',cx,662,21,'#d2d9e4')}
      else{box(c,x+40,300,60,120,'#3a3a3c',10);c.strokeStyle='#FF9F0A';c.lineWidth=5;c.beginPath();for(var z=0;z<8;z++)c.lineTo(x+62+(z%2)*18,315+z*13);c.stroke();tx(c,'뜨거운 선',x+80,460,21);
        box(c,x+175,260,18,85,'#8e8e93',3);box(c,x+175,375,18,85,'#8e8e93',3);tx(c,'+판',x+184,490,21);
        var u=(T*.8)%1;elec(c,x+100+210*u,360,13);
        tx(c,'전자를 하나씩 쏴요',cx,620,25,'#FFD60A');tx(c,'(전자총)',cx,662,21,'#d2d9e4')}});
    note(c,'모형 · 실제 크기 비율이 아니에요 · 전자는 행성처럼 돌지 않아요')},
  done:function(S){return !!(S.got.rub&&S.got.atom&&S.got.gun)}});

/* 4 · 빛 */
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
lab('sc-q8',{init:function(){return {now:'',on:[],off:[],q:0,T:0}},
  act:function(a,S){S.now=a;S[a]=[];S.q=2500;S.T=0},
  draw:function(c,S,t,dt){
    var y=110,WX=470;
    tx(c,'위에서 본 장치',60,44,24,'#d2d9e4','left');box(c,60,y-30,170,60,'#3a3a3c',14);tx(c,'전자총',145,y+9,26);tx(c,'(전자를 쏘는 장치)',145,y+58,19,'#8e8e93');
    wall(c,WX,40,190,[y-30,y+30],18);tx(c,'틈',WX,30,22);
    var det=S.now==='on';box(c,WX+22,y-66,170,44,det?'#30D158':'#2c2c2e',10);tx(c,det?'검출기 켜짐':'검출기 꺼짐',WX+107,y-37,22,det?'#000':'#8e8e93');
    if(S.q){S.T+=dt;var cyc=S.T%.8,side=((Math.floor(S.T/.8)*7+3)%5)%2,sy=y+(side?30:-30);
      if(cyc<.5)dot(c,240+(WX-9-10-240)*cyc/.5,y+(side?1:-1)*30*cyc/.5,7,'#64D2FF');
      else if(det){c.strokeStyle='#30D158';c.lineWidth=4;c.beginPath();c.arc(WX,sy,10+(cyc-.5)*40,0,TAU);c.stroke();tx(c,side?'아래 틈!':'위 틈!',WX+107,y+22,26,'#30D158')}
      else tx(c,'어느 틈? 모름',WX+107,y+10,26,'#d2d9e4');
      if(S.T>.6){var n=Math.min(S.q,Math.max(1,Math.round(dt*1000))),f=det?I1:I2;for(var i=0;i<n;i++)S[S.now].push([sample(f),Math.random()]);S.q-=n}}
    [['off','검출기 끔 (도착 화면 정면)',242],['on','검출기 켬 (도착 화면 정면)',502]].forEach(function(k){tx(c,k[1],60,k[2],26,'#f5f5f7','left');dots(c,S[k[0]],k[2]+14,210,'#64D2FF',1.8)});
    note(c,'양자역학 예측대로 만든 모의실험 · 거리와 크기는 과장')},
  done:function(S){return S.on.length>=2500&&S.off.length>=2500}});

/* 표지: 벽 앞까지만 그린다 (뒤쪽 무늬는 답이므로 그리지 않음) */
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
