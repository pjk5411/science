/* 지권의 변화 5차시 「변성암과 암석의 쓰임」 · 장면 그림과 실험 연결
   실험: cr5-core.js 의 CR5.createPress (색점토 누르기) · createDeep (땅속 깊이 보내기) · createSort (암석 여섯 개 나누기) · createUse (물건의 재료)
   과학 약속: 변성암은 녹지 않고 만들어짐. 엽리는 한쪽에서 더 세게 누를 때 누른 방향에 수직. 규암·대리암은 보통 엽리 없음. 표지·도입·예상 화면에는 답을 그리지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.2 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.2):n)+'px'}))}});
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-press','#pressCv','#pressLog','#pressRe',function(){return CR5.createPress()});
bindLab('sc-deep','#deepCv','#deepLog','#deepRe',function(){return CR5.createDeep()});
bindLab('sc-sort','#sortCv','#sortLog','#sortRe',function(){return CR5.createSort()});
bindLab('sc-use','#useCv','#useLog','#useRe',function(){return CR5.createUse()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function hs(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function concept5(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();backdrop(c,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function backdrop(c,W,H){var g=c.createRadialGradient(W*.45,H*.3,40,W*.5,H*.55,W*.8);g.addColorStop(0,'#26374f');g.addColorStop(1,'#0a111b');c.fillStyle=g;c.fillRect(0,0,W,H)}
function wood(c,y,W,H){CRA.table(c,0,y,W,H-y);var g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,y,W,H-y);c.fillStyle='rgba(255,230,190,.35)';c.fillRect(0,y,W,3)}
/* 지금 설명하는 부분만 밝게: 나머지를 어둡게 덮고 노란 테두리 */
function spot(c,t,holes,col){c.save();c.beginPath();c.rect(0,0,1120,760);holes.forEach(function(h){c.roundRect(h[0],h[1],h[2],h[3],28)});c.fillStyle='rgba(3,7,13,.62)';c.fill('evenodd');
  c.strokeStyle=col||'#ffd60a';c.lineWidth=5;c.globalAlpha=.65+.35*Math.sin(t*3);holes.forEach(function(h){c.beginPath();c.roundRect(h[0],h[1],h[2],h[3],28);c.stroke()});c.restore()}

/* ---------- 휘어진 줄무늬(편마암) 바위 절벽: 픽셀마다 층·접힘·금·빛을 계산 ---------- */
var OUT={};
function outcropImg(w,h,both){var key=w+'x'+h+(both?'b':'');if(OUT[key])return OUT[key];
  return OUT[key]=CRA.pix(w,h,function(px,py,O){
    var u=px/w,v=py/h;
    var top=.04+.16*Math.pow(Math.abs(u-.55)*1.8,2.2)+(CRA.f2(px*.012,3,4)-.5)*.13;
    var left=.07+(CRA.f2(py*.018,9,4)-.5)*.11+Math.pow(Math.max(0,.3-v),2)*1.1;
    if(v<top||u<left)return false;
    if(both&&u>.95-(CRA.f2(py*.02,4,4)-.5)*.12-Math.pow(Math.max(0,.34-v),2)*1.2)return false;
    var X=px*520/h,Y=py*520/h;
    /* 접힌 줄무늬 */
    var fold=52*Math.sin(X*.0115+1.2+Math.sin(X*.004)*1.6)+17*Math.sin(X*.034+Y*.006)+(CRA.f2(X*.012,Y*.012,4)-.5)*40+X*.07;
    var b=(Y+fold)/27+(CRA.f2(X*.006,(Y+fold)*.03,3)-.5)*1.8,bi=Math.floor(b),fr=b-bi,dark=((bi%2)+2)%2===1;
    var ragged=(CRA.n2(X*.22,(Y+fold)*.3)-.5)*.55;if(fr+ragged<.07||fr+ragged>.95)dark=!dark;
    var tone=CRA.hash(bi,71),col=dark?CRA.mix([52,50,52],[96,88,82],tone):CRA.mix([196,190,180],[210,182,164],tone);
    var gn=CRA.n2(X*.55,(Y+fold)*.95),gn2=CRA.n2(X*.33+40,(Y+fold)*.6);
    if(gn>.72)col=dark?[150,146,140]:[238,236,230];if(gn2<.22)col=dark?[30,28,30]:[150,140,130];
    /* 바위 면의 요철과 갈라진 틈 */
    var H1=function(x,y){return CRA.f2(x*.016,y*.022,4)+.5*Math.floor(CRA.f2(x*.007+5,y*.012,3)*7)/7};
    var e=2.5,gx=H1(X+e,Y)-H1(X-e,Y),gy=H1(X,Y+e)-H1(X,Y-e),lit=cl1(1.02+(-gx*.8-gy*1.5)*3.2,.45,1.55);
    var jx=CRA.n2(X*.013+CRA.n2(Y*.02,4)*2.6,1.7);if(Math.abs(jx-.5)<.007)lit*=.5;
    var jy=CRA.n2(Y*.02+CRA.n2(X*.012,8)*1.8,5.5);if(Math.abs(jy-.5)<.006&&CRA.n2(X*.02,Y*.02)>.45)lit*=.55;
    lit*=.9+.2*CRA.hash(px,py);
    if((u-left)*w<10)lit*=1.3;if((v-top)*h<8)lit*=1.35;
    lit*=1.08-.34*CRA.ss(.5,1,u)-.18*CRA.ss(.75,1,v);
    O[0]=cl1(col[0]*lit,0,255);O[1]=cl1(col[1]*lit,0,255);O[2]=cl1(col[2]*lit,0,255);
    if((v-top)*h<9+10*CRA.n2(px*.07,2)&&CRA.n2(px*.03,7)>.45){var m=CRA.f2(px*.09,py*.09,3);O[0]=44+60*m;O[1]=80+86*m;O[2]=32+30*m}
  })}
function outcrop(c,x,y,w,h,both){var k=CRA.scl(c),im=outcropImg(Math.round(w*k),Math.round(h*k),both);c.drawImage(im,x,y,w,h)}
function river(c,x,y,w,h,t){var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#5f9fbe');g.addColorStop(1,'#133f5c');c.fillStyle=g;c.fillRect(x,y,w,h);
  c.lineCap='round';for(var i=0;i<90;i++){var d=hs(i*3),yy=y+6+d*(h-10),xx=x+((hs(i*7)*w+t*(18+40*d))%w),L=14+60*d;c.strokeStyle='rgba(225,245,255,'+(.12+.3*hs(i*5))+')';c.lineWidth=1+3*d;c.beginPath();c.moveTo(xx,yy);c.quadraticCurveTo(xx+L/2,yy-2-3*d,Math.min(x+w,xx+L),yy);c.stroke()}}
function stones(c,list){list.forEach(function(p,i){CR5.rock(c,p[0],p[1],p[2],['granite','sandstone','gneiss','basalt'][i%4],{seed:i+31,shadow:false})})}
var RG={};
function ridgeImg(w,h){var key=w+'x'+h;if(RG[key])return RG[key];
  function top(u){return .34-.3*Math.exp(-Math.pow((u-.2)/.13,2))-.19*Math.exp(-Math.pow((u-.52)/.11,2))-.24*Math.exp(-Math.pow((u-.86)/.15,2))+.22+(CRA.f2(u*9,2,5)-.5)*.2}
  return RG[key]=CRA.pix(w,h,function(px,py,O){var u=px/w,v=py/h,tp=top(u);if(v<tp)return false;
    var X=px*1100/w,Y=py*420/h,d=v-tp;
    function hg(x,y){var r=1-Math.abs(2*CRA.n2(x*.022+y*.008,y*.01)-1);return .55*CRA.f2(x*.012,y*.014,4)+.55*r*r}
    var lit=cl1(.95-(hg(X+3,Y)-hg(X-3,Y))*4.2-(hg(X,Y+3)-hg(X,Y-3))*1.4,.55,1.4);
    var forest=CRA.ss(.05,.2,d+(CRA.f2(X*.05,Y*.05,3)-.5)*.26),tree=.72+.6*CRA.n2(X*.34,Y*.34);
    var col=CRA.mix([132,124,116],[58,96,62],forest);if(forest>.4)lit*=1+(tree-1)*forest;
    var haze=.22+.34*CRA.ss(.45,1,v);col=CRA.mix([col[0]*lit,col[1]*lit,col[2]*lit],[150,190,214],haze);
    O[0]=col[0];O[1]=col[1];O[2]=col[2]})}
function ridge(c,x,y,w,h){var k=Math.min(1.5,CRA.scl(c));c.drawImage(ridgeImg(Math.round(w*k),Math.round(h*k)),x,y,w,h)}
function scenery(c,x,y,w,h,t,ox){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  var sg=c.createLinearGradient(0,y,0,y+h*.6);sg.addColorStop(0,'#2f6aa8');sg.addColorStop(1,'#c3e0f0');c.fillStyle=sg;c.fillRect(x,y,w,h);
  CRA.cloud(c,x+w*.16+(t*6)%50,y+h*.13,w/1500,3);CRA.cloud(c,x+w*.62-(t*4)%40,y+h*.08,w/2200,7,.9);
  ridge(c,x,y+h*.2,w,h*.54);
  river(c,x,y+h*.72,w,h*.28,t);
  outcrop(c,x+w*ox,y+h*.12,w*(1.04-ox),h*.72);
  stones(c,[[x+w*(ox+.06),y+h*.82,w*.04],[x+w*(ox+.16),y+h*.85,w*.028],[x+w*.7,y+h*.84,w*.048],[x+w*.88,y+h*.86,w*.036],[x+w*.12,y+h*.9,w*.05],[x+w*.22,y+h*.93,w*.028]]);
  CRA.gull(c,x+w*.2+Math.sin(t*.5)*16,y+h*.3,w/900,t,0);c.restore()}

/* 가로로 쌓인 층 (물결 경계) */
function strata(c,x,y,w,h){var T=['sandstone','mudstone','cong','sandstone','mudstone','sandstone'],H=[1,.8,1.1,.7,.9,1],sum=0,i;for(i=0;i<H.length;i++)sum+=H[i];var yy=y;
  for(i=0;i<T.length;i++){var th=h*H[i]/sum;c.save();c.beginPath();var x0;c.moveTo(x,yy+Math.sin(i*2.1)*4);for(x0=x;x0<=x+w;x0+=20)c.lineTo(x0,yy+(i?Math.sin(x0*.028+i*2.1)*4:0));for(x0=x+w;x0>=x;x0-=20)c.lineTo(x0,yy+th+1.5+(i<T.length-1?Math.sin(x0*.028+(i+1)*2.1)*4:0));c.closePath();c.clip();
    CR5.slab(c,x,yy-6,w,th+12,T[i],T[i]==='cong'?w/150:w/300);
    if(i%2===1){c.fillStyle='rgba(40,20,8,.14)';c.fillRect(x,yy-6,w,th+12)}c.fillStyle='rgba(20,10,4,.34)';c.fillRect(x,yy+th-5,w,9);c.restore();yy+=th}}

/* ---------- 도입 · 휘어진 줄무늬 ---------- */
concept5('sc-fold','#fdCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){scenery(c,0,0,W,H,t,.24);tag(c,'강가의 줄무늬 바위',190,70,'#fff',32,'rgba(27,38,52,.95)')}
  else if(s===2){scenery(c,0,0,W,H,t,.24);c.fillStyle='rgba(3,7,13,.45)';c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.beginPath();c.moveTo(712,322);c.lineTo(360,130);c.moveTo(712,388);c.lineTo(360,648);c.stroke();
    c.beginPath();c.arc(720,355,36,0,TAU);c.strokeStyle='#ffd60a';c.lineWidth=6;c.stroke();
    CR5.lens(c,360,390,260,'gneiss');CR5.ring(c,360,390,260);tag(c,'돋보기로 본 모습',360,702,'#fff',32,'rgba(27,38,52,.95)')}
  else{wood(c,600,W,H);outcrop(c,20,110,540,510,true);
    c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(862,606,240,16,0,0,TAU);c.fill();
    c.save();c.beginPath();c.moveTo(642,262);for(var i=0;i<=10;i++)c.lineTo(642+44*i,258+(hs(i+3)-.5)*22);c.lineTo(1090,420);c.lineTo(1076,602);c.lineTo(652,602);c.lineTo(634,440);c.closePath();c.clip();strata(c,630,250,470,356);
    var sg=c.createLinearGradient(630,0,1090,0);sg.addColorStop(0,'rgba(255,240,215,.18)');sg.addColorStop(.6,'rgba(0,0,0,0)');sg.addColorStop(1,'rgba(0,0,0,.42)');c.fillStyle=sg;c.fillRect(630,240,470,370);c.restore();
    tag(c,'휘어진 줄무늬',290,150,'#ffd60a',32,'rgba(20,14,10,.95)');tag(c,'가로로 쌓인 층리',860,214,'#9fd3ff',32,'rgba(20,14,10,.95)');label(c,'?',595,430,'#ffd60a',130,'center',900);tag(c,'어떻게 만들어졌기에 다를까?',560,700,'#fff',36,'rgba(27,38,52,.95)')}
});

/* ---------- 개념 · 열과 압력 ---------- */
function underground(c,t){
  CR5.ground(c);CRA.cloud(c,240+(t*6)%60,50,.45,3);CRA.cloud(c,880-(t*4)%40,62,.34,5);
  tag(c,'지표',80,112,'#fff',26,'rgba(27,38,52,.9)');
}
concept5('sc-foli','#flCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){underground(c,t);var d=Math.sin(t*2.5)*6;
    CR5.rock(c,560,450,150,'sandstone');
    CR5.arrow(c,560,190+d,560,285+d,'#4db4ff',18);CR5.arrow(c,560,710-d,560,615-d,'#4db4ff',18);CR5.arrow(c,290+d,450,375+d,450,'#4db4ff',12);CR5.arrow(c,830-d,450,745-d,450,'#4db4ff',12);
    for(var i=0;i<10;i++){var u=(t*.3+i/10)%1,x=230+hs(i)*660,y=730-u*170;c.strokeStyle='rgba(255,170,80,'+(1-u)+')';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+14,y-16,x,y-32);c.quadraticCurveTo(x-14,y-48,x,y-60);c.stroke()}
    tag(c,'높은 압력',760,240,'#9fd3ff',32,'rgba(10,20,32,.95)');tag(c,'높은 열',930,640,'#ffb36b',32,'rgba(30,14,8,.95)')}
  else if(s===2){wood(c,620,W,H);CR5.rock(c,220,400,150,'mudstone');CR5.rock(c,880,400,160,'schist');CR5.arrow(c,420,400,680,400,'#ffd60a',18);
    tag(c,'열과 압력',550,356,'#ffd60a',34,'rgba(20,14,10,.95)');tag(c,'처음 암석',220,590,'#fff',32,'rgba(27,38,52,.95)');tag(c,'변성암',880,590,'#7cf29a',34,'rgba(16,30,22,.95)');
    tag(c,'녹아서 마그마가 되지 않아요',560,110,'#fff',34,'rgba(27,38,52,.95)');tag(c,'고체인 채로 바뀌어요',560,710,'#ffd60a',36,'rgba(20,14,10,.95)')}
  else if(s===3){
    /* 눌리기 전후의 광물 방향 */
    var u=cl1((t%6)/3.2,0,1),sq=1-.42*u;
    function flakes(cx,cy,al,sy){c.save();c.beginPath();c.ellipse(cx,cy,200/Math.sqrt(sy),200*sy,0,0,TAU);var g=c.createRadialGradient(cx-70,cy-70,20,cx,cy,260);g.addColorStop(0,'#c9a874');g.addColorStop(1,'#7a5c3c');c.fillStyle=g;c.fill();c.clip();
      var k=1/Math.sqrt(sy);for(var i=0;i<46;i++){var a=hs(i*7)*3.14159,r=Math.sqrt(hs(i*3))*180,th=hs(i*5)*TAU,px=r*Math.cos(th),py=r*Math.sin(th);
        /* 누르면 방향이 수평에 가까워짐 (가로로 늘어나고 세로로 줄어듦) */
        var ang=al===0?a:Math.atan2(Math.sin(a)*(1-.9*al),Math.cos(a));
        c.save();c.translate(cx+px*k,cy+py*sy);c.rotate(ang);var f=c.createLinearGradient(0,-8,0,8);f.addColorStop(0,'#8fa6c8');f.addColorStop(1,'#2c3a5c');c.fillStyle=f;c.beginPath();c.ellipse(0,0,25,7,0,0,TAU);c.fill();c.strokeStyle='rgba(235,245,255,.6)';c.lineWidth=1.5;c.stroke();c.restore()}
      c.restore()}
    flakes(250,390,0,1);flakes(800,390,u,sq);CR5.arrow(c,480,390,545,390,'#ffd60a',14);
    var top=390-200*sq;CR5.board(c,800,top-22,440,34,true);CR5.board(c,800,390+200*sq+22,440,34,true);
    CR5.arrow(c,800,top-118,800,top-48,'#4db4ff',16);CR5.arrow(c,800,390+200*sq+118,800,390+200*sq+48,'#4db4ff',16);
    tag(c,'광물 방향이 제각각',250,664,'#fff',32,'rgba(27,38,52,.95)');tag(c,'누른 방향에 수직으로',800,724,'#ffd60a',32,'rgba(20,14,10,.95)')}
  else if(s===4){wood(c,650,W,H);CR5.rock(c,300,390,220,'gneiss');CR5.lens(c,820,370,230,'gneiss');CR5.ring(c,820,370,230);
    for(var j=0;j<3;j++){var yy=292+j*78;c.strokeStyle='#ffd60a';c.lineWidth=5;c.setLineDash([16,12]);c.lineDashOffset=-t*24;c.beginPath();c.moveTo(640,yy);c.lineTo(1000,yy);c.stroke()}c.setLineDash([]);
    tag(c,ok(1)?'엽리 (눌려서 생긴 줄무늬)':'눌려서 생긴 줄무늬',820,672,'#ffd60a',34,'rgba(20,14,10,.96)');tag(c,'편마암',300,610,'#fff',34,'rgba(27,38,52,.95)')}
  else{wood(c,650,W,H);
    c.save();c.beginPath();c.arc(290,330,220,0,TAU);c.clip();strata(c,66,108,448,444);var vg=c.createRadialGradient(220,250,20,290,330,230);vg.addColorStop(0,'rgba(255,255,255,.12)');vg.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=vg;c.fillRect(70,110,440,440);c.restore();CR5.ring(c,290,330,220);CR5.lens(c,830,330,220,'gneiss');CR5.ring(c,830,330,220);
    for(var q=0;q<12;q++){var yv=(t*.35+q/12)%1;CR5.arrow(c,130+q*29,40+yv*40,130+q*29,62+yv*40,'rgba(233,201,138,'+(1-yv)+')',4)}
    CR5.arrow(c,830,24,830,86,'#4db4ff',14);CR5.arrow(c,830,636,830,574,'#4db4ff',14);
    tag(c,'층리 · 쌓여서',290,612,'#9fd3ff',36,'rgba(10,20,32,.95)');tag(c,'엽리 · 눌려서',830,682,'#ffd60a',36,'rgba(20,14,10,.95)')}
});

/* ---------- 개념 · 원래 암석 → 변성암 ---------- */
concept5('sc-types','#tyCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),Y=[102,286,470,654];
  function cell(x,y,type,name,col){CR5.rock(c,x,y-8,78,type,{shadow:false});tag(c,name,x,y+74,col||'#fff',27,'rgba(10,16,26,.95)')}
  function q(x,y){c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.ellipse(x,y-8,86,66,0,0,TAU);c.fill();label(c,'?',x,y+14,'#ffd60a',70,'center',900)}
  Y.forEach(function(y){rr(c,14,y-90,1092,178,20,'rgba(255,255,255,.05)')});
  var rows=[['sandstone','사암','quartzite','규암',2],['limestone','석회암','marble','대리암',3]];
  rows.forEach(function(r,i){var y=Y[i];cell(150,y,r[0],r[1]);CR5.arrow(c,278,y-8,440,y-8,'#ffd60a',12);if(s>=i+1)cell(580,y,r[2],ok(r[4])?r[3]:'?','#ffd60a');else q(580,y)});
  var y=Y[2];cell(150,y,'mudstone','이암');CR5.arrow(c,278,y-8,440,y-8,'#ffd60a',12);
  if(s>=3){cell(580,y,'schist','편암','#ffd60a');CR5.arrow(c,700,y-8,850,y-8,'#ff8a5c',12);cell(970,y,'gneiss',ok(4)?'편마암':'?','#ffd60a');tag(c,'열·압력이 더 높으면',776,y-52,'#ffb36b',22,'rgba(30,14,8,.95)')}else{q(580,y)}
  y=Y[3];cell(150,y,'granite','화강암');CR5.arrow(c,278,y-8,440,y-8,'#ffd60a',12);if(s>=4)cell(580,y,'gneiss','편마암','#ffd60a');else q(580,y);
  if(s===5){CR5.lens(c,930,Y[0]+88,150,'quartzite',{span:.7});CR5.ring(c,930,Y[0]+88,150);tag(c,'엽리 없음',930,Y[0]+262,'#9fd3ff',30,'rgba(10,20,32,.95)');
    spot(c,t,[[492,Y[0]-90,190,362],[492,Y[2]-90,612,362],[765,20,330,362]],'#dfe8f2')}
  else spot(c,t,[[14,Y[s-1]-90,1092,178]],['#9fd3ff','#7cf29a','#ffd60a','#ffb4a8'][s-1]);
});

/* ---------- 개념 · 세 갈래 ---------- */
concept5('sc-three','#thCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),X=[190,560,930],T=['화성암','퇴적암','변성암'],R=['granite','cong','gneiss'];
  wood(c,668,W,H);
  X.forEach(function(x,i){rr(c,x-175,20,350,720,24,'rgba(8,14,24,.65)');tag(c,T[i],x,72,'#fff',40,'rgba(39,54,74,.98)');CR5.rock(c,x,200,110,R[i]);CR5.lens(c,x,430,130,R[i]);CR5.ring(c,x,430,130)});
  /* 만들어진 과정 */
  var d=Math.sin(t*3)*4;
  if(s<=3){
  /* 마그마 방울 · 쌓인 층 · 눌리는 암석 */
  c.save();var mg=c.createRadialGradient(X[0],628,10,X[0],628,96);mg.addColorStop(0,'rgba(255,150,50,.6)');mg.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=mg;c.beginPath();c.arc(X[0],628,96,0,TAU);c.fill();
  c.beginPath();for(var i=0;i<=40;i++){var a=i*TAU/40,k=1+.08*Math.sin(a*3+t*1.4)+.05*Math.sin(a*5-t);i?c.lineTo(X[0]+Math.cos(a)*74*k,628+Math.sin(a)*40*k):c.moveTo(X[0]+Math.cos(a)*74*k,628+Math.sin(a)*40*k)}var lg=c.createRadialGradient(X[0]-20,615,6,X[0],628,80);lg.addColorStop(0,'#ffe680');lg.addColorStop(.45,'#ff8a1e');lg.addColorStop(1,'#8e2408');c.fillStyle=lg;c.fill();c.clip();for(i=0;i<9;i++){c.fillStyle='rgba(60,20,10,.55)';c.beginPath();c.ellipse(X[0]-66+hs(i*3)*132+Math.sin(t+i)*6,596+hs(i*7)*66,6+9*hs(i),3+5*hs(i*5),hs(i)*3,0,TAU);c.fill()}c.restore();
  c.save();rr(c,X[1]-84,586,168,86,14);c.clip();strata(c,X[1]-84,586,168,86);c.restore();
  CR5.rock(c,X[2],628,54,'gneiss',{shadow:false});CR5.arrow(c,X[2],556+d,X[2],588+d,'#4db4ff',10);CR5.arrow(c,X[2],700-d,X[2],668-d,'#4db4ff',10);}
  tag(c,'마그마가 식어서',X[0],710,'#ffb36b',27,'rgba(30,14,8,.95)');tag(c,'쌓이고 굳어서',X[1],710,'#e9c98a',27,'rgba(30,22,10,.95)');tag(c,'열·압력으로 변해서',X[2],726,'#9fd3ff',27,'rgba(10,20,32,.95)');
  if(s<=3)spot(c,t,[[X[s-1]-175,20,350,730]],['#ffb36b','#e9c98a','#9fd3ff'][s-1]);
  else{X.forEach(function(x){c.strokeStyle='#ffd60a';c.lineWidth=5;c.beginPath();c.ellipse(x,430,146,146,0,0,TAU);c.stroke()});tag(c,'색보다 만들어진 흔적을 찾아요',560,628,'#ffd60a',40,'rgba(20,14,10,.97)')}
});

/* ---------- 개념 · 자원 ---------- */
var LAND=null;
function landImg(){if(LAND)return LAND;return LAND=CRA.pix(1120,520,function(px,py,O){
    var warp=(CRA.f2(px*.006,py*.004,4)-.5)*50,y=py+warp,col;
    if(py<14+8*CRA.n2(px*.08,2)){var g=CRA.f2(px*.18,py*.18,3);col=[52+60*g,100+74*g,38+32*g];O[0]=col[0];O[1]=col[1];O[2]=col[2];return}
    col=y<70?CRA.mix([104,72,46],[140,104,68],y/70):y<200?[154,128,98]:y<300?[126,112,100]:y<410?[148,126,104]:[104,96,92];
    var b=y/58,bn=Math.floor(b),edge=b-bn,band=CRA.hash(bn,9);
    var gr=CRA.f2(px*.05,py*.09,4),fine=CRA.n2(px*.32,py*.32),e=CRA.f2(px*.03+1.5,py*.06,4)-CRA.f2(px*.03,py*.06+1.5,4);
    var f=(.9+.18*gr+e*.9+(fine-.5)*.14)*(.88+.22*band);if(edge<.06&&y>70)f*=.66;else if(edge<.14&&y>70)f*=1.14;
    var bwid=70+80*CRA.hash(bn,31),bx=(px+CRA.hash(bn,57)*200+(CRA.n2(py*.09,bn)-.5)*9)/bwid,bf=bx-Math.floor(bx),bt=CRA.hash(Math.floor(bx),bn+77);
    if(y>70){f*=.92+.16*bt;if(bf*bwid<2.2&&CRA.hash(Math.floor(bx),bn+5)>.28)f*=.62;else if(bf*bwid<5)f*=1.1}
    f*=1-.3*CRA.ss(260,520,py);O[0]=col[0]*f;O[1]=col[1]*f;O[2]=col[2]*f})}
function pit(c,t,depth,green){
  var sg=c.createLinearGradient(0,0,0,240);sg.addColorStop(0,'#2f6aa8');sg.addColorStop(1,'#c3e0f0');c.fillStyle=sg;c.fillRect(0,0,1120,760);CRA.cloud(c,250+(t*6)%50,90,.55,3);
  ridge(c,0,100,1120,150);
  c.drawImage(landImg(),0,240,1120,520);
  var steps=5,i,y;
  function path(){c.beginPath();c.moveTo(180,236);for(i=0;i<=steps;i++){y=240+depth*i/steps;c.lineTo(180+i*52,y);c.lineTo(180+(i+1)*52,y)}for(i=steps;i>=0;i--){y=240+depth*i/steps;c.lineTo(940-(i+1)*52,y);c.lineTo(940-i*52,y)}c.lineTo(940,236);c.closePath()}
  c.save();path();c.clip();
  if(!green){var g=c.createLinearGradient(0,240,0,240+depth+20);g.addColorStop(0,'#9d8a74');g.addColorStop(.5,'#5a4c40');g.addColorStop(1,'#2c241e');c.fillStyle=g;c.fillRect(150,236,830,depth+40);
    c.globalAlpha=.35;c.drawImage(landImg(),150,236,830,depth+60);c.globalAlpha=1}
  else{var g2=c.createLinearGradient(0,240,0,240+depth+20);g2.addColorStop(0,'#7fae52');g2.addColorStop(1,'#33571f');c.fillStyle=g2;c.fillRect(150,236,830,depth+40);
    for(var k=0;k<1500;k++){var gx=190+hs(k)*740,gy=242+hs(k*3)*(depth+8),v=hs(k*5);c.strokeStyle='rgb('+(56+80*v|0)+','+(100+96*v|0)+','+(36+30*v|0)+')';c.lineWidth=1.6+hs(k*11);c.beginPath();c.moveTo(gx,gy+7);c.quadraticCurveTo(gx,gy-2,gx+(hs(k*9)-.5)*10,gy-6-6*hs(k*13));c.stroke()}}
  c.restore();
  c.strokeStyle=green?'rgba(200,232,150,.7)':'#d3bb95';c.lineWidth=4;path();c.stroke();
}
var TREE={};
function treeImg(seed){if(TREE[seed])return TREE[seed];return TREE[seed]=CRA.pix(240,270,function(px,py,O){
    var x=(px-120)/120,y=(py-116)/110,n=CRA.f2(px*.035+seed*9,py*.035,5),n2=CRA.f2(px*.09+seed,py*.09+3,3),r=Math.hypot(x/.96,y/.94)+(n-.5)*.9+(n2-.5)*.35;
    if(r>.92){ if(py>170&&Math.abs(px-120)<9+(py-170)*.09){var l=.75+.45*(1-(px-106)/28)+.3*(CRA.n2(px*.3,py*.05)-.5);O[0]=104*l;O[1]=74*l;O[2]=48*l;return} return false}
    /* 잎 뭉치마다 위왼쪽이 밝게 */
    var cl2=CRA.f2(px*.04+seed*3,py*.04,3),dx=CRA.f2(px*.04+seed*3+.16,py*.04+.2,3)-cl2,lit=cl1(.86-x*.28-y*.42+dx*3.6+(CRA.n2(px*.22,py*.22)-.5)*.42,.34,1.5);
    var col=CRA.mix([44,90,38],[104,148,56],CRA.ss(.38,.66,n2));O[0]=col[0]*lit;O[1]=col[1]*lit;O[2]=col[2]*lit;O[3]=255*CRA.ss(.92,.86,r)})}
function tree(c,x,y,s){var im=treeImg(1+((x*7)|0)%3);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(x+8*s,y+1,26*s,5*s,0,0,TAU);c.fill();c.imageSmoothingQuality='high';c.drawImage(im,x-40*s,y-90*s,80*s,90*s)}
/* 캐는 자리의 광석: 구덩이 바닥(floor)보다 아래에 남은 것만 그림 → 캐낼수록 줄어듦 */
function ore(c,floor){for(var i=0;i<34;i++){var x=448+hs(i*3)*224,y=400+(i/34)*215+hs(i*5)*14;if(y>floor+16)CR5.rock(c,x,y,23,'chalco',{seed:(i%5)+40,shadow:false})}}
function truck(c,x,y){c.fillStyle='#e0a32a';c.beginPath();c.moveTo(x-62,y-44);c.lineTo(x+20,y-44);c.lineTo(x+10,y-12);c.lineTo(x-52,y-12);c.closePath();c.fill();rr(c,x+26,y-40,38,30,6,'#d9801f');c.fillStyle='#bfe3f5';c.fillRect(x+44,y-35,16,12);c.fillStyle='#4a4f58';c.fillRect(x-58,y-14,120,8);[-40,-6,44].forEach(function(dx){dot(c,x+dx,y,13,'#15181d');dot(c,x+dx,y,5,'#9aa4b0')})}

concept5('sc-res','#rsCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){var L=[['glass','석영 · 유리',200,190],['pencil','흑연 · 연필심',560,190],['wire','구리 · 전선',920,190],['bridge','석회암 · 시멘트',200,520],['stairs','화강암 · 계단',560,520],['column','대리암 · 조각',920,520]];
    wood(c,690,W,H);L.forEach(function(p){rr(c,p[2]-170,p[3]-150,340,310,22,'rgba(255,255,255,.08)');CR5.thing(c,p[0],p[2],p[3]-20,t);tag(c,p[1],p[2],p[3]+128,'#fff',30,'rgba(27,38,52,.95)')})}
  else if(s===2){var u=Math.min(1,(t%13)/11),floor=420+160*u;pit(c,t,floor-240,false);ore(c,floor);truck(c,940+((t*60)%150),238);
    tag(c,'땅속의 광석',560,706,'#ffd60a',32,'rgba(20,14,10,.95)');tag(c,'캐낼수록 줄어들어요',560,60,'#fff',36,'rgba(27,38,52,.95)')}
  else if(s===3){
    var P=[[560,160,'쓰던 물건'],[900,430,'모으기'],[560,640,'녹여서 금속 되찾기'],[220,430,'새 물건']];
    CR5.thing(c,'wire',560,160,t);CRA.table(c,820,470,170,34);CR5.thing(c,'wire',905,430,t);
    var mg=c.createRadialGradient(560,620,10,560,620,120);mg.addColorStop(0,'#ffd27a');mg.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=mg;c.beginPath();c.arc(560,620,120,0,TAU);c.fill();CRA.layer(c,560,620,0,56,'outer');CR5.thing(c,'wire',220,430,t);
    [[690,190,860,330],[850,520,690,620],[430,630,270,530],[260,330,420,190]].forEach(function(a,i){CR5.arrow(c,a[0],a[1],a[2],a[3],'#7cf29a',14);var u2=(t*.5+i*.25)%1;dot(c,a[0]+(a[2]-a[0])*u2,a[1]+(a[3]-a[1])*u2,11,'#ffd60a')});
    P.forEach(function(p,i){tag(c,p[2],p[0],[62,536,724,536][i],'#fff',32,'rgba(27,38,52,.95)')});tag(c,'재활용',560,400,'#7cf29a',48,'rgba(16,30,22,.95)')}
  else{pit(c,t,250,true);[[232,286,.7],[300,370,.9],[372,452,1.1],[470,488,1.5],[560,492,1.2],[646,486,1.6],[742,458,1.1],[822,372,1],[890,292,.8],[60,246,1.5],[138,244,1.1],[990,244,1.4],[1068,246,1]].forEach(function(p){tree(c,p[0],p[1],p[2])});
    CRA.gull(c,320+Math.sin(t*.5)*40,120,1.4,t,0);tag(c,'흙을 덮고 식물을 심어 되살려요',560,700,'#7cf29a',36,'rgba(16,30,22,.95)')}
});

/* ---------- 표지: 강가의 휘어진 줄무늬 바위 (글자·화살표 없음) ---------- */
COVER=function(c,W,H,t){
  var sg=c.createLinearGradient(0,0,0,760);sg.addColorStop(0,'#1d4f8c');sg.addColorStop(1,'#b9dbef');c.fillStyle=sg;c.fillRect(0,0,W,H);
  CRA.cloud(c,1150+(t*9)%90,130,.62,3);CRA.cloud(c,780+(t*5)%60,100,.4,9,.9);CRA.cloud(c,1780-(t*6)%70,96,.48,5);
  ridge(c,0,330,W,400);
  river(c,0,720,W,H-720,t);
  outcrop(c,960,190,990,620);
  stones(c,[[1040,808,52],[1150,836,30],[1340,818,66],[1500,842,36],[1690,826,74],[1862,838,46]]);
  river(c,0,852,W,H-852,t+5);
  CRA.gull(c,1010+Math.sin(t*.5)*40,300,1.6,t,0);CRA.gull(c,880+Math.sin(t*.4+1)*30,380,1.1,t,1.3);
  var sh=c.createLinearGradient(0,0,960,0);sh.addColorStop(0,'rgba(5,10,20,1)');sh.addColorStop(.56,'rgba(5,10,20,.93)');sh.addColorStop(1,'rgba(5,10,20,0)');c.fillStyle=sh;c.fillRect(0,0,960,H);
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#223349');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
 function(c,w,h,t){endBg(c,w,h);CR5.rock(c,96,128,66,'mudstone');CR5.rock(c,398,128,74,'gneiss');CR5.arrow(c,190,128,300,128,'#ffd60a',9);var d=Math.sin(t*3)*4;CR5.arrow(c,248,44+d,248,96+d,'#4db4ff',9);CR5.arrow(c,248,214-d,248,162-d,'#4db4ff',9);
   label(c,'녹지 않고 성질이 변해요',w/2,h-20,'#ffd60a',25,'center',900)},
 function(c,w,h,t){endBg(c,w,h);[['sandstone','quartzite','규암',50],['limestone','marble','대리암',142],['mudstone','gneiss','편마암',234]].forEach(function(p){CR5.rock(c,80,p[3],40,p[0],{shadow:false});CR5.arrow(c,140,p[3],196,p[3],'#ffd60a',7);CR5.rock(c,262,p[3],46,p[1],{shadow:false});label(c,p[2],404,p[3]+10,'#fff',29,'center',800)})},
 function(c,w,h,t){endBg(c,w,h);CR5.thing(c,'glass',100,120,t);CR5.thing(c,'wire',372,120,t);c.strokeStyle='#7cf29a';c.lineWidth=8;c.lineCap='round';var a=t*1.2;c.beginPath();c.arc(236,120,40,a,a+4.6);c.stroke();var ex=236+40*Math.cos(a+4.6),ey=120+40*Math.sin(a+4.6),ta=a+4.6+1.57;CR5.arrow(c,ex-Math.cos(ta)*6,ey-Math.sin(ta)*6,ex+Math.cos(ta)*20,ey+Math.sin(ta)*20,'#7cf29a',8);
   label(c,'유한하니 아껴 쓰고 다시 써요',w/2,h-20,'#ffd60a',25,'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,3,1.4);if(k===0){EndFx.flow(c,[[0.274*w,0.167*h],[0.392*w,0.167*h]],t,1.4,'#ffffff');EndFx.ring(c,0.523*w,0.157*h,0.101*w,t)}if(k===1){EndFx.flow(c,[[0.274*w,0.470*h],[0.392*w,0.470*h]],t,1.4,'#ffffff');EndFx.ring(c,0.523*w,0.463*h,0.101*w,t)}if(k===2){EndFx.flow(c,[[0.274*w,0.777*h],[0.392*w,0.777*h]],t,1.4,'#ffffff');EndFx.ring(c,0.527*w,0.767*h,0.097*w,t)}});
