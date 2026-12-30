/* ============================================================
   전기 5차시 · 옴의 법칙 · 물질의 저항 (교사용·학생용 공통 물리)
   window.EEOhm5.createLab()   : 전원 장치 + 저항기(끌어서 끼우기) + 전류계·전압계 + 전압-전류 그래프
   window.EEOhm5.createSlope() : 전압-전류 그래프의 직선을 끌어서 기울기(저항)를 바꾸기
   window.EEOhm5.createMat()   : 여러 물질을 끌어서 회로의 빈 곳에 끼우고 전류를 비교 + 물질 속 확대
   window.EEOhm5.createWire()  : (도전) 도선의 길이·굵기를 끌어서 바꾸기
   ※ ohm-core.js(window.EEOhm)를 먼저 불러와야 한다 (그래프 그리기를 같이 쓴다)
   약속
   - 옴의 법칙 I = V / R  (R 은 물질·모양으로 정해지는 값이라 전압을 바꿔도 변하지 않는다)
   - 기록하기를 눌러야 그래프에 점이 찍힌다 · 전압 0 V 일 때 전류 0 A 인 원점은 자동으로 찍는다
   - 도선 속에서 움직이는 것은 전자(−)뿐, 원자(+)는 제자리에서 떨기만 한다 · 전자 수는 보존된다
   - 전지·전구·저항기 안에는 전자도 원자핵도 그리지 않는다
   - 물질별 저항은 비교하기 좋게 정한 모형값이다
   ============================================================ */
(function(){
var W=1120,H=760,FONT='Pretendard Variable, Pretendard, system-ui, sans-serif';
function cl(v,a,b){return v<a?a:v>b?b:v}
function randn(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*v)}
function txt(c,s,x,y,col,px,al,wt){c.fillStyle=col;c.font=(wt||700)+' '+px+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillText(s,x,y)}
function pill(c,s,x,y,col,px){
  c.font='700 '+px+'px '+FONT;var w=c.measureText(s).width+28,hh=px*1.6;
  c.beginPath();c.roundRect(x-w/2,y-hh*.72,w,hh,hh/2);c.fillStyle='rgba(12,16,24,.9)';c.fill();
  c.strokeStyle=col;c.globalAlpha*=.75;c.lineWidth=2;c.stroke();c.globalAlpha/=.75;txt(c,s,x,y,col,px);
}
function bg(c){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');c.fillStyle=g;c.fillRect(0,0,W,H)}
function meter(c,x,y,sym,val,unit,col){
  c.beginPath();c.arc(x,y,44,0,6.2832);var mg=c.createRadialGradient(x-10,y-12,4,x,y,46);mg.addColorStop(0,'#27384b');mg.addColorStop(1,'#141f2c');c.fillStyle=mg;c.fill();c.strokeStyle='rgba(190,215,240,.8)';c.lineWidth=4;c.stroke();
  txt(c,sym,x,y-16,'#9aa7b6',19,'center',700);txt(c,val,x,y+14,col,28,'center',700);txt(c,unit,x,y+34,col,16,'center',600);
}
/* 전자 (전류가 흐를 때만 이동 · 속도는 전류에 비례 · 전류와 반대 방향) */
function electrons(c,segs,ph,skip){
  var lens=segs.map(function(s){return Math.hypot(s[2]-s[0],s[3]-s[1])}),Lt=lens.reduce(function(a,b){return a+b},0),sp=34,n=Math.floor(Lt/sp);
  for(var i=0;i<n;i++){
    var u=(i*sp+ph)%Lt,k=0;while(u>lens[k]){u-=lens[k];k++}
    var sg=segs[k],f=u/lens[k],x=sg[0]+(sg[2]-sg[0])*f,y=sg[1]+(sg[3]-sg[1])*f;
    if(skip&&skip(x,y))continue;
    c.beginPath();c.arc(x,y,5.5,0,6.2832);c.fillStyle='rgba(63,169,255,.35)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2;c.stroke();
  }
}
function wireStroke(c,path){path();c.strokeStyle='rgba(176,200,226,.55)';c.lineWidth=22;c.stroke();path();c.strokeStyle='#17222f';c.lineWidth=16;c.stroke()}
function supply(c,V,handleX,drag,fixed){
  var TX0=70,TX1=240,TY=402;
  var bgd=c.createLinearGradient(0,230,0,520);bgd.addColorStop(0,'#2b3a4c');bgd.addColorStop(1,'#1f2b3a');
  c.beginPath();c.roundRect(40,230,230,290,22);c.fillStyle=bgd;c.fill();c.strokeStyle='rgba(190,215,240,.7)';c.lineWidth=4;c.stroke();
  txt(c,'전원 장치',155,266,'#E6EDF5',26);
  c.beginPath();c.roundRect(62,284,186,64,10);c.fillStyle='#0b1b14';c.fill();c.strokeStyle='rgba(124,255,178,.35)';c.lineWidth=2;c.stroke();
  txt(c,V.toFixed(1)+' V',155,334,'#7CFFB2',44,'center',700);
  if(fixed){txt(c,'전압 고정',155,TY+4,'#9aa7b6',24,'center',600);return}
  c.lineCap='round';
  c.strokeStyle='#0d1620';c.lineWidth=14;c.beginPath();c.moveTo(TX0,TY);c.lineTo(TX1,TY);c.stroke();
  c.strokeStyle='#6c8097';c.lineWidth=6;c.beginPath();c.moveTo(TX0,TY);c.lineTo(TX1,TY);c.stroke();
  c.strokeStyle='rgba(255,214,10,.9)';c.beginPath();c.moveTo(TX0,TY);c.lineTo(handleX,TY);c.stroke();
  for(var t=0;t<=6;t++){var tx=TX0+(TX1-TX0)*t/6;c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();c.moveTo(tx,TY+16);c.lineTo(tx,TY+24);c.stroke()}
  txt(c,'0',TX0,TY+46,'#9aa7b6',20,'center',600);txt(c,'6',TX1,TY+46,'#9aa7b6',20,'center',600);
  c.beginPath();c.arc(handleX,TY,19,0,6.2832);var hg=c.createRadialGradient(handleX-5,TY-6,2,handleX,TY,20);hg.addColorStop(0,'#fff6c9');hg.addColorStop(1,'#E9B200');c.fillStyle=drag?'#FFD60A':hg;c.fill();c.strokeStyle='rgba(60,40,0,.55)';c.lineWidth=3;c.stroke();
  txt(c,'전압 조절',155,TY-34,'#9aa7b6',21,'center',600);
}
function poles(c){
  c.beginPath();c.arc(270,300,11,0,6.2832);c.fillStyle='#0f1a26';c.fill();c.strokeStyle='#FF6A3D';c.lineWidth=3;c.stroke();txt(c,'+',270,306,'#FF6A3D',18);
  c.beginPath();c.arc(270,450,11,0,6.2832);c.fillStyle='#0f1a26';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=3;c.stroke();txt(c,'−',270,456,'#3FA9FF',20);
}

/* ---------- 저항기 그림 ---------- */
var RES=[5,10,20],RCOL={5:'#FF6FA8',10:'#64D2FF',20:'#30D158'},BAND={5:['#2ea043','#111','#d4a72c'],10:['#8a4f1f','#111','#111'],20:['#d83a2e','#111','#111']};
function resistor(c,cx,cy,r,o){
  o=o||{};c.save();
  if(o.alpha!=null)c.globalAlpha=o.alpha;
  if(o.lift){c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=18;c.shadowOffsetY=8}
  c.lineCap='round';
  c.strokeStyle='#9fb2c6';c.lineWidth=6;c.beginPath();c.moveTo(cx-(o.lead||66),cy);c.lineTo(cx+(o.lead||66),cy);c.stroke();
  var g=c.createLinearGradient(0,cy-20,0,cy+20);g.addColorStop(0,'#f0e2bf');g.addColorStop(1,'#c9b88e');
  c.beginPath();c.roundRect(cx-56,cy-20,112,40,16);c.fillStyle=g;c.fill();c.strokeStyle='rgba(60,45,20,.6)';c.lineWidth=2.5;c.stroke();
  c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;
  var b=BAND[r],xs=[-32,-12,8];
  for(var i=0;i<3;i++){c.fillStyle=b[i];c.fillRect(cx+xs[i]-4,cy-20,8,40)}
  c.fillStyle='#d4a72c';c.fillRect(cx+36-4,cy-20,8,40);
  c.restore();
  txt(c,r+' Ω',cx,cy-32,o.col||RCOL[r],o.px||26);
}

/* ============================================================
   1. 옴의 법칙 실험대
   ============================================================ */
function createLab(){
  var S,VMAX=6,IMAX=1.2,TX0=70,TX1=240,TY=402,SOCK=[470,300],TRAY=[[250,628],[400,628],[550,628]];
  function reset(){S={t:0,V:0,r:null,drag:null,pts:{5:[],10:[],20:[]},saw:{5:false,10:false,20:false},warn:0,warnMsg:'',rec:0,ph:0,pulse:0}}
  function R(){return S.r}
  function I(){return S.r?S.V/S.r:0}
  function setV(v){S.V=cl(Math.round(v*10)/10,0,VMAX)}
  function hx(){return TX0+(TX1-TX0)*S.V/VMAX}
  function warn(m){S.warn=2.4;S.warnMsg=m}
  function record(){
    if(!S.r)return 'noR';
    if(S.V<0.05)return 'zero';
    var arr=S.pts[S.r],V=S.V,I0=I();
    if(!arr.length)arr.push([0,0]);
    for(var i=0;i<arr.length;i++)if(Math.abs(arr[i][0]-V)<0.05){arr[i]=[V,I0];S.rec=1;return 'again'}
    arr.push([V,I0]);S.rec=1;check();return 'ok';
  }
  function check(){
    RES.forEach(function(r){var a=S.pts[r];if(a.length>=4){var vs=a.map(function(p){return p[0]});if(Math.max.apply(null,vs)-Math.min.apply(null,vs)>=2)S.saw[r]=true}});
  }
  function down(x,y){
    if(y>TY-60&&y<TY+60&&x>TX0-30&&x<TX1+30){S.drag={k:'v'};setV((x-TX0)/(TX1-TX0)*VMAX);return true}
    for(var i=0;i<3;i++){var r=RES[i],p=TRAY[i];
      if(S.r!==r&&Math.abs(x-p[0])<68&&Math.abs(y-p[1])<34){S.drag={k:'chip',r:r,x:x,y:y,from:'tray'};return true}}
    if(S.r&&Math.abs(x-SOCK[0])<68&&Math.abs(y-SOCK[1])<34){
      if(S.V>0.05){warn('먼저 전압을 0으로 낮춰요!');return false}
      S.drag={k:'chip',r:S.r,x:x,y:y,from:'sock'};S.r=null;return true}
    return false;
  }
  function move(x,y){
    if(!S.drag)return;
    if(S.drag.k==='v')setV((x-TX0)/(TX1-TX0)*VMAX);else{S.drag.x=x;S.drag.y=y}
  }
  function up(){
    var d=S.drag;S.drag=null;if(!d)return;
    if(d.k!=='chip')return;
    var near=Math.hypot(d.x-SOCK[0],d.y-SOCK[1])<110;
    if(near){
      if(S.V>0.05){warn('먼저 전압을 0으로 낮춘 뒤에 끼워요!');if(d.from==='sock')S.r=d.r}   // 전압이 걸린 채로는 바꾸지 않는다
      else S.r=d.r;
    }else if(d.from==='sock'){S.r=null}
  }
  function zero(){S.V=0}
  function place(r){if(S.V>0.05)return false;S.r=r;return true}
  function step(dt){S.t+=dt;S.ph+=dt*I()*220;S.pulse+=dt;if(S.warn>0)S.warn-=dt;S.rec=Math.max(0,S.rec-dt*2)}
  function draw(c){
    bg(c);
    var cur=I(),X0=SOCK[0]-90,X1=SOCK[0]+90;
    c.lineJoin='round';c.lineCap='round';
    wireStroke(c,function(){c.beginPath();c.moveTo(270,300);c.lineTo(X0,300);c.moveTo(X1,300);c.lineTo(620,300);c.lineTo(620,450);c.lineTo(270,450)});
    c.strokeStyle='rgba(176,200,226,.55)';c.lineWidth=8;
    c.beginPath();c.moveTo(X0,300);c.lineTo(X0,215);c.lineTo(455,215);c.moveTo(X1,300);c.lineTo(X1,215);c.lineTo(525,215);c.stroke();
    if(cur>0.005)electrons(c,[[270,450,620,450],[620,450,620,300],[620,300,X1,300],[X0,300,270,300]],S.ph);
    /* 빈 자리 */
    [X0,X1].forEach(function(x){c.beginPath();c.arc(x,300,10,0,6.2832);c.fillStyle='#8da2b8';c.fill();c.strokeStyle='rgba(20,30,45,.6)';c.lineWidth=3;c.stroke()});
    if(!S.r){
      var pu=.5+.5*Math.sin(S.pulse*4);
      c.save();c.setLineDash([10,8]);c.strokeStyle='rgba(255,214,10,'+(.45+.4*pu)+')';c.lineWidth=3;c.beginPath();c.roundRect(SOCK[0]-72,SOCK[1]-34,144,68,16);c.stroke();c.restore();
      if(S.V<=0.05)txt(c,'저항기를 끌어다 끼워요',SOCK[0],SOCK[1]+66,'#FFD60A',22,'center',600);
    }else resistor(c,SOCK[0],SOCK[1],S.r,{lead:90});
    meter(c,445,450,'A',cur.toFixed(2),'A','#7CFFB2');
    meter(c,490,185,'V',S.V.toFixed(1),'V','#FFE27A');
    supply(c,S.V,hx(),S.drag&&S.drag.k==='v');
    poles(c);
    /* 저항기 보관함 */
    txt(c,'저항기 (끌어서 회로에 끼워요)',400,562,'#9aa7b6',21,'center',600);
    for(var i=0;i<3;i++){
      var r=RES[i],p=TRAY[i],inUse=S.r===r||(S.drag&&S.drag.k==='chip'&&S.drag.r===r);
      if(inUse){c.save();c.setLineDash([8,7]);c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=2;c.beginPath();c.roundRect(p[0]-62,p[1]-24,124,48,14);c.stroke();c.restore();txt(c,r+' Ω',p[0],p[1]+7,'rgba(255,255,255,.3)',22,'center',600)}
      else resistor(c,p[0],p[1],r,{lead:62,px:22});
    }
    if(S.drag&&S.drag.k==='chip')resistor(c,S.drag.x,S.drag.y,S.drag.r,{lift:true,lead:62});
    if(S.warn>0){c.save();c.globalAlpha=Math.min(1,S.warn);pill(c,S.warnMsg,560,150,'#FFD60A',26);c.restore()}
    if(S.r&&S.V<0.05)txt(c,'전압이 0 이라서 전류가 흐르지 않아요',470,350,'rgba(220,228,238,.6)',21,'center',600);
    if(!S.r&&S.V>0.05)txt(c,'회로가 끊겨 있어서 전류가 흐르지 않아요',470,366,'rgba(220,228,238,.6)',21,'center',600);
    /* 그래프 */
    c.beginPath();c.roundRect(668,96,424,540,22);c.fillStyle='rgba(255,255,255,.04)';c.fill();
    txt(c,'전압-전류 그래프',880,134,'#E6EDF5',26);
    O().drawGraph(c,730,184,320,310,{xmax:VMAX,ymax:IMAX,xstep:1,ystep:.2,fs:21,series:RES.map(function(r){return {col:RCOL[r],pts:S.pts[r]}})});
    var k=0;RES.forEach(function(r){if(S.pts[r].length){pill(c,r+' Ω',760+k*120,606,RCOL[r],20);k++}});
    if(!S.pts[5].length&&!S.pts[10].length&&!S.pts[20].length)txt(c,'[기록하기]를 누르면 점이 찍혀요',890,350,'rgba(220,228,238,.55)',22);
    c.beginPath();c.roundRect(40,H-86,W-80,56,16);c.fillStyle='rgba(8,14,22,.78)';c.fill();
    txt(c,'전압 V = '+S.V.toFixed(1)+' V   ·   저항 R = '+(S.r?S.r+' Ω':'(없음)')+'   ·   전류 I = '+cur.toFixed(2)+' A',64,H-49,'#E6EDF5',23,'left');
  }
  function info(){
    return {V:S.V,I:I(),r:S.r,drag:!!S.drag,n:{5:Math.max(0,S.pts[5].length-1),10:Math.max(0,S.pts[10].length-1),20:Math.max(0,S.pts[20].length-1)},
      pts:{5:S.pts[5].slice(),10:S.pts[10].slice(),20:S.pts[20].slice()},saw:{5:S.saw[5],10:S.saw[10],20:S.saw[20]}};
  }
  reset();
  return {W:W,H:H,reset:reset,down:down,move:move,up:up,step:step,draw:draw,info:info,setV:setV,zero:zero,place:place,record:record,_dbg:function(){return S}};
}
function O(){return window.EEOhm}

/* ============================================================
   2. 그래프 직선 끌기 : 6 V 일 때의 전류를 끌어 올리고 내리면 직선의 기울기가 바뀌고 R = V÷I 가 계산된다
   ============================================================ */
function createSlope(o){
  o=o||{};
  var S,GX=170,GY=80,GW=800,GH=520,XM=6,YM=2.4;
  function reset(){S={I6:o.i6!=null?o.i6:0.6,drag:false,moved:false,t:0,seen:{lo:false,hi:false}}}
  function X(v){return GX+GW*v/XM}function Y(i){return GY+GH-GH*i/YM}
  function setI(i){S.I6=cl(Math.round(i*20)/20,0.2,2.4);var r=6/S.I6;if(r>=15)S.seen.hi=true;if(r<=6)S.seen.lo=true}
  function down(x,y){if(Math.hypot(x-X(6),y-Y(S.I6))<46){S.drag=true;S.moved=true;return true}return false}
  function move(x,y){if(S.drag)setI((GY+GH-y)/GH*YM)}
  function up(){S.drag=false}
  function step(dt){S.t+=dt}
  function draw(c){
    bg(c);
    var R=6/S.I6,I6=S.I6;
    O().drawGraph(c,GX,GY,GW,GH,{xmax:XM,ymax:YM,xstep:1,ystep:.4,fs:28,series:[]});
    /* 직선 */
    c.lineCap='round';c.strokeStyle=R<7?RCOL[5]:R<14?RCOL[10]:RCOL[20];c.lineWidth=7;c.beginPath();c.moveTo(X(0),Y(0));c.lineTo(X(6),Y(I6));c.stroke();
    /* 1 V 늘 때 늘어나는 전류 (기울기) */
    var a=2,b=3,ia=I6*a/6,ib=I6*b/6;
    c.setLineDash([8,8]);c.strokeStyle='rgba(255,214,10,.85)';c.lineWidth=3;c.beginPath();c.moveTo(X(a),Y(ia));c.lineTo(X(b),Y(ia));c.lineTo(X(b),Y(ib));c.stroke();c.setLineDash([]);
    pill(c,'전압 1 V 늘면',(X(a)+X(b))/2,Y(ia)+44,'#FFD60A',22);
    pill(c,'전류 +'+(I6/6).toFixed(2)+' A',X(b)+112,(Y(ia)+Y(ib))/2+8,'#FFD60A',22);
    /* 기준 눈금 : 5·10·20 Ω 에 맞을 때 이름표 */
    RES.forEach(function(r){if(Math.abs(6/r-I6)<0.026){pill(c,r+' Ω 저항기와 같아요',X(6)-120,Y(I6)-48,RCOL[r],24)}});
    /* 손잡이 */
    var hx=X(6),hy=Y(I6),pu=S.moved?0:.5+.5*Math.sin(S.t*4);
    c.beginPath();c.arc(hx,hy,22+pu*6,0,6.2832);var hg=c.createRadialGradient(hx-6,hy-6,2,hx,hy,22);hg.addColorStop(0,'#fff6c9');hg.addColorStop(1,'#E9B200');c.fillStyle=S.drag?'#FFD60A':hg;c.fill();c.strokeStyle='rgba(60,40,0,.55)';c.lineWidth=3;c.stroke();
    txt(c,'↕',hx,hy+8,'#4a3200',24);
    if(!S.moved)txt(c,'끌어서 위아래로 움직여 봐요',hx-10,hy-96,'#FFD60A',24,'right',600);
    /* 계산 */
    pill(c,'6 V ÷ '+I6.toFixed(2)+' A = '+(Math.round(R*10)/10)+' Ω',X(3),GY-26,'#E6EDF5',28);
  }
  function info(){return {I6:S.I6,R:6/S.I6,moved:S.moved,seen:S.seen,drag:S.drag}}
  reset();
  return {W:W,H:H,reset:reset,down:down,move:move,up:up,step:step,draw:draw,info:info,setI:setI,_dbg:function(){return S}};
}

/* ============================================================
   3. 물질의 저항 : 물질을 끌어서 회로의 빈 곳에 끼우면 전류 · 전구 밝기 · 물질 속 모습이 달라진다
   ============================================================ */
/* Rm 은 비교하기 좋게 정한 모형값(Ω) · 0 이면 금속 수준, null 이면 전류가 흐르지 않음 · ne = 자유롭게 움직이는 전자 수(모형) */
var MATS=[
  {id:'clip',name:'철 클립',grp:'도체',Rm:0.2,ne:16,col:'#aab6c4'},
  {id:'copper',name:'구리선',grp:'도체',Rm:0.1,ne:20,col:'#d8803f'},
  {id:'lead',name:'연필심',grp:'도체',Rm:6,ne:8,col:'#555d68'},
  {id:'si',name:'규소 조각',grp:'반도체',Rm:45,ne:3,col:'#7d8fb3'},
  {id:'eraser',name:'지우개',grp:'부도체',Rm:null,ne:0,col:'#ff9fb8'},
  {id:'glass',name:'유리 막대',grp:'부도체',Rm:null,ne:0,col:'#9fd8f0'}
];
var GRPCOL={'도체':'#64D2FF','반도체':'#FFD60A','부도체':'#FF6FA8'};
function matIcon(c,m,cx,cy,s,alpha){
  c.save();c.translate(cx,cy);c.scale(s,s);if(alpha!=null)c.globalAlpha=alpha;c.lineCap='round';c.lineJoin='round';
  if(m.id==='clip'){
    c.strokeStyle='#b9c4d1';c.lineWidth=5;c.beginPath();c.moveTo(-14,-18);c.lineTo(-14,14);c.arc(-8,14,6,Math.PI,0,true);c.lineTo(-2,-10);c.arc(4,-10,6,Math.PI,0);c.lineTo(10,18);c.arc(16,18,6,Math.PI,0,true);c.lineTo(22,-14);c.stroke();
    c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.6;c.beginPath();c.moveTo(-14,-18);c.lineTo(-14,10);c.stroke();
  }else if(m.id==='copper'){
    c.strokeStyle='#d8803f';c.lineWidth=7;c.beginPath();c.moveTo(-30,8);c.bezierCurveTo(-18,-20,-6,22,6,-6);c.bezierCurveTo(14,-22,24,6,32,-8);c.stroke();
    c.strokeStyle='rgba(255,220,180,.6)';c.lineWidth=2;c.stroke();
  }else if(m.id==='lead'){
    c.beginPath();c.roundRect(-32,-9,64,18,5);c.fillStyle='#454c56';c.fill();c.strokeStyle='#2b3037';c.lineWidth=2.4;c.stroke();
    c.fillStyle='rgba(255,255,255,.22)';c.fillRect(-28,-6,56,4);
  }else if(m.id==='si'){
    c.beginPath();c.moveTo(-26,6);c.lineTo(-12,-18);c.lineTo(14,-20);c.lineTo(28,2);c.lineTo(12,20);c.lineTo(-14,18);c.closePath();c.fillStyle='#7d8fb3';c.fill();c.strokeStyle='#3d4a68';c.lineWidth=2.4;c.stroke();
    c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.6;c.beginPath();c.moveTo(-12,-18);c.lineTo(0,0);c.lineTo(28,2);c.moveTo(0,0);c.lineTo(-14,18);c.stroke();
  }else if(m.id==='eraser'){
    c.beginPath();c.roundRect(-28,-15,56,30,6);c.fillStyle='#ff9fb8';c.fill();c.strokeStyle='#b85a78';c.lineWidth=2.4;c.stroke();
    c.fillStyle='#5b7bd6';c.fillRect(-28,-15,18,30);
  }else{
    c.beginPath();c.roundRect(-32,-8,64,16,8);c.fillStyle='rgba(159,216,240,.45)';c.fill();c.strokeStyle='#9fd8f0';c.lineWidth=2.6;c.stroke();
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(-24,-3);c.lineTo(20,-3);c.stroke();
  }
  c.restore();
}
function createMat(){
  var S,SOCK=[410,300],TRAY=MATS.map(function(m,i){return [112+i*98,632]}),VF=3,RB=5;
  var micro=null;
  function reset(){S={t:0,m:null,drag:null,tried:[],cur:{},ph:0,warn:0,pulse:0};micro=null;rebuildMicro()}
  function matOf(id){for(var i=0;i<MATS.length;i++)if(MATS[i].id===id)return MATS[i];return null}
  function I(){var m=matOf(S.m);if(!m)return 0;return m.Rm==null?0:VF/(RB+m.Rm)}
  function ICalc(m){return m.Rm==null?0:VF/(RB+m.Rm)}
  /* 확대 모형 */
  var MW=424,MH=214,at=[],el=[],drift=0;
  function rebuildMicro(){
    at=[];el=[];var m=matOf(S.m);if(!m)return;
    var nx=6,ny=3,sx=MW/nx,sy=MH/ny;
    for(var j=0;j<ny;j++)for(var i=0;i<nx;i++)at.push({x:(i+.5)*sx,y:(j+.5)*sy,ph:Math.random()*6.28,b1:Math.random()*6.28});
    for(var k=0;k<m.ne;k++){var ex,ey,ok,tr=0;do{ex=Math.random()*MW;ey=14+Math.random()*(MH-28);ok=true;for(var q=0;q<at.length;q++)if(Math.hypot(ex-at[q].x,ey-at[q].y)<24){ok=false;break}}while(!ok&&++tr<60);el.push({x:ex,y:ey,vy:randn()*20,fl:0})}
  }
  function place(id){
    var m=matOf(id);if(!m)return;S.m=id;rebuildMicro();
    if(S.tried.indexOf(id)<0){S.tried.push(id)}
    S.cur[id]=ICalc(m);
  }
  function down(x,y){
    for(var i=0;i<MATS.length;i++){var p=TRAY[i];
      if(S.m!==MATS[i].id&&Math.abs(x-p[0])<46&&Math.abs(y-p[1])<40){S.drag={id:MATS[i].id,x:x,y:y,from:'tray'};return true}}
    if(S.m&&Math.abs(x-SOCK[0])<74&&Math.abs(y-SOCK[1])<40){S.drag={id:S.m,x:x,y:y,from:'sock'};S.m=null;rebuildMicro();return true}
    return false;
  }
  function move(x,y){if(S.drag){S.drag.x=x;S.drag.y=y}}
  function up(){
    var d=S.drag;S.drag=null;if(!d)return;
    if(Math.hypot(d.x-SOCK[0],d.y-SOCK[1])<120)place(d.id);
  }
  function step(dt){
    S.t+=dt;S.pulse+=dt;var cur=I();S.ph+=dt*cur*260;if(S.warn>0)S.warn-=dt;
    var vd=cur*330,sv=0;
    el.forEach(function(e){
      e.x+=(vd+randn()*34)*dt;e.y+=e.vy*dt;e.vy+=(randn()*40-e.vy)*dt*3;e.fl=Math.max(0,e.fl-dt*3);
      if(e.x>MW)e.x-=MW;if(e.x<0)e.x+=MW;
      if(e.y<12){e.y=12;e.vy=Math.abs(e.vy)}if(e.y>MH-12){e.y=MH-12;e.vy=-Math.abs(e.vy)}
      for(var i=0;i<at.length;i++){var A=at[i],dx=e.x-A.x,dy=e.y-A.y,d=Math.hypot(dx,dy);
        if(d<20){var u=d||.01;e.x=A.x+dx/u*20;e.y=A.y+dy/u*20;e.fl=1}}
      sv+=vd;
    });
  }
  function drawMicro(c,ox,oy){
    var m=matOf(S.m);
    c.beginPath();c.roundRect(ox,oy,MW,MH,14);c.fillStyle='#0f1a26';c.fill();c.strokeStyle='rgba(176,200,226,.7)';c.lineWidth=4;c.stroke();
    if(!m){txt(c,'물질을 끼우면 속 모습이 나타나요',ox+MW/2,oy+MH/2+8,'rgba(220,228,238,.55)',22);return}
    c.save();c.beginPath();c.roundRect(ox,oy,MW,MH,14);c.clip();c.translate(ox,oy);
    var t=S.t,bound=(m.ne===0);
    at.forEach(function(A){var x=A.x+Math.sin(t*5+A.ph)*1.6,y=A.y+Math.cos(t*4.3+A.ph)*1.6;
      c.beginPath();c.arc(x,y,9,0,6.2832);c.fillStyle='rgba(255,106,61,.26)';c.fill();c.strokeStyle='#FF6A3D';c.lineWidth=2.2;c.stroke();
      c.lineCap='round';c.lineWidth=2.6;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.moveTo(x,y-4);c.lineTo(x,y+4);c.stroke();
      if(bound){for(var k=0;k<2;k++){var a=A.b1+t*2.2+k*3.1416,bx=x+Math.cos(a)*19,by=y+Math.sin(a)*19;
        c.beginPath();c.arc(bx,by,5,0,6.2832);c.fillStyle='rgba(63,169,255,.38)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2;c.stroke()}}
    });
    el.forEach(function(e){
      if(e.fl>.02){c.beginPath();c.arc(e.x,e.y,8+14*(1-e.fl),0,6.2832);c.strokeStyle='rgba(255,214,10,'+(.7*e.fl)+')';c.lineWidth=2.5;c.stroke()}
      c.beginPath();c.arc(e.x,e.y,6,0,6.2832);c.fillStyle='rgba(63,169,255,.38)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2.2;c.stroke();
      c.lineCap='round';c.lineWidth=2.2;c.beginPath();c.moveTo(e.x-3,e.y);c.lineTo(e.x+3,e.y);c.stroke()});
    c.restore();
    txt(c,'(−)극 쪽',ox+8,oy+MH+24,'#3FA9FF',18,'left',700);txt(c,'(+)극 쪽',ox+MW-8,oy+MH+24,'#FF6A3D',18,'right',700);
  }
  function draw(c){
    bg(c);
    var m=matOf(S.m),cur=I(),X0=SOCK[0]-85,X1=SOCK[0]+85,BX=580;
    c.lineJoin='round';c.lineCap='round';
    wireStroke(c,function(){c.beginPath();c.moveTo(270,300);c.lineTo(X0,300);c.moveTo(X1,300);c.lineTo(580,300);c.lineTo(580,332);c.moveTo(580,418);c.lineTo(580,450);c.lineTo(270,450)});
    if(cur>0.002)electrons(c,[[270,450,580,450],[580,450,580,418],[580,332,580,300],[580,300,X1,300],[X0,300,270,300]],S.ph,function(x,y){return Math.hypot(x-580,y-375)<52});
    [X0,X1].forEach(function(x){c.beginPath();c.arc(x,300,10,0,6.2832);c.fillStyle='#8da2b8';c.fill();c.strokeStyle='rgba(20,30,45,.6)';c.lineWidth=3;c.stroke()});
    /* 시험할 자리 */
    if(!m){
      var pu=.5+.5*Math.sin(S.pulse*4);
      c.save();c.setLineDash([10,8]);c.strokeStyle='rgba(255,214,10,'+(.45+.4*pu)+')';c.lineWidth=3;c.beginPath();c.roundRect(SOCK[0]-70,SOCK[1]-34,140,68,16);c.stroke();c.restore();
      txt(c,'물질을 끌어다 끼워요',SOCK[0],SOCK[1]+66,'#FFD60A',22,'center',600);
    }else{
      c.strokeStyle='#9fb2c6';c.lineWidth=6;c.beginPath();c.moveTo(X0,300);c.lineTo(X1,300);c.stroke();
      matIcon(c,m,SOCK[0],SOCK[1],1.5);
      txt(c,m.name,SOCK[0],SOCK[1]-42,'#E6EDF5',24);
    }
    /* 전구 (유리는 불투명하게) */
    var b=cl(cur/0.6,0,1);
    c.save();c.shadowColor='rgba(255,214,10,'+(.9*b)+')';c.shadowBlur=60*b;
    c.beginPath();c.arc(BX,375,46,0,6.2832);c.fillStyle='#17222f';c.fill();
    var gr=c.createRadialGradient(BX-14,360,5,BX,375,50);gr.addColorStop(0,'rgba(255,248,200,'+(.3+.7*b)+')');gr.addColorStop(1,'rgba(255,196,40,'+(.1+.5*b)+')');
    c.beginPath();c.arc(BX,375,46,0,6.2832);c.fillStyle=gr;c.fill();c.restore();
    c.beginPath();c.arc(BX,375,46,0,6.2832);c.strokeStyle='rgba(220,232,245,.8)';c.lineWidth=4;c.stroke();
    c.strokeStyle=b>.3?'#fff':'#c9a36a';c.lineWidth=4;c.beginPath();c.moveTo(BX,332);c.lineTo(BX,358);c.lineTo(BX-13,375);c.lineTo(BX-4,368);c.lineTo(BX+4,380);c.lineTo(BX+13,372);c.lineTo(BX,392);c.lineTo(BX,418);c.stroke();
    txt(c,'전구',BX+10,452,'#C9D3DE',24,'left');
    meter(c,SOCK[0],450,'A',cur.toFixed(2),'A','#7CFFB2');
    supply(c,VF,0,false,true);poles(c);
    /* 보관함 */
    txt(c,'물질 (끌어서 회로에 끼워요)',340,562,'#9aa7b6',21,'center',600);
    MATS.forEach(function(mm,i){var p=TRAY[i],use=S.m===mm.id||(S.drag&&S.drag.id===mm.id);
      c.beginPath();c.roundRect(p[0]-45,p[1]-40,90,80,12);c.fillStyle=use?'rgba(255,255,255,.03)':'rgba(255,255,255,.07)';c.fill();
      if(!use){matIcon(c,mm,p[0],p[1]-12,.9)}
      txt(c,mm.name,p[0],p[1]+31,use?'rgba(255,255,255,.3)':'#dfe7f0',18,'center',600)});
    if(S.drag)matIcon(c,matOf(S.drag.id),S.drag.x,S.drag.y,1.5);
    /* 확대 모습 */
    c.beginPath();c.roundRect(652,96,440,540,22);c.fillStyle='rgba(255,255,255,.04)';c.fill();
    txt(c,'물질 속을 확대해서 보면',872,130,'#E6EDF5',24);
    drawMicro(c,664,146);
    if(m){
      txt(c,m.ne===0?'전자가 원자에 붙잡혀 있어요':'자유롭게 움직이는 전자 '+(m.ne>=12?'많음':m.ne>=6?'조금':'아주 적음'),872,414,'#cfd8e2',20,'center',600)}
    /* 전류 비교 (쌓임) */
    txt(c,'전류 비교',672,448,'#E6EDF5',22,'left');
    S.tried.forEach(function(id,i){
      var mm=matOf(id),v=S.cur[id],y=458+i*28,bw=250;
      txt(c,mm.name,672,y+19,'#cfd8e2',18,'left',600);
      c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.roundRect(790,y+3,bw,18,6);c.fill();
      c.fillStyle='#64D2FF';c.beginPath();c.roundRect(790,y+3,Math.max(v>0?6:0,bw*v/0.65),18,6);c.fill();
      txt(c,v.toFixed(2)+' A',790+bw+8,y+19,'#E6EDF5',17,'left',600);
    });
    c.beginPath();c.roundRect(40,H-86,W-80,56,16);c.fillStyle='rgba(8,14,22,.78)';c.fill();
    txt(c,'전압 3.0 V (고정)   ·   전류 I = '+cur.toFixed(2)+' A'+(m?'   ·   '+m.name:'')+'    ※ 저항 값은 모형값',64,H-49,'#E6EDF5',23,'left');
  }
  function info(){
    var m=matOf(S.m);
    return {m:S.m,name:m?m.name:null,grp:m?m.grp:null,I:I(),tried:S.tried.slice(),cur:Object.assign({},S.cur),drag:!!S.drag,
      groups:S.tried.map(function(id){return matOf(id).grp}).filter(function(g,i,a){return a.indexOf(g)===i})}
  }
  reset();
  return {W:W,H:H,MATS:MATS,reset:reset,down:down,move:move,up:up,step:step,draw:draw,info:info,place:place,_dbg:function(){return S}};
}

/* ============================================================
   4. (도전 · 교육과정 밖) 도선의 길이와 굵기 : 끌어서 바꾸면 저항과 전류가 달라진다 (같은 물질, 같은 전압 3 V)
   R = k × 길이 ÷ 굵기(단면적) 의 모형. 숫자는 비교하기 위한 모형값
   ============================================================ */
function createWire(){
  var S,X0=200,TOPY=420,LMIN=160,LMAX=520,TMIN=40,TMAX=190,K=18,VF=3;
  var at=[],el=[],dim='';
  function reset(){S={L:360,T:90,drag:null,ph:0,t:0,moved:false};seed()}
  function Rv(){return K*(S.L/360)/(S.T/90)}
  function Iv(){return VF/Rv()}
  function seed(){
    at=[];el=[];dim=S.L+'x'+S.T;var sp=36,nx=Math.max(2,Math.round(S.L/sp)),ny=Math.max(1,Math.round(S.T/sp)),sx=S.L/nx,sy=S.T/ny;
    for(var j=0;j<ny;j++)for(var i=0;i<nx;i++)at.push({x:(i+.5)*sx,y:(j+.5)*sy,ph:Math.random()*6.28});
    var ne=Math.round(at.length*.9);
    for(var k=0;k<ne;k++){var ex,ey,ok,tr=0;do{ex=Math.random()*S.L;ey=8+Math.random()*(S.T-16);ok=true;for(var q=0;q<at.length;q++)if(Math.hypot(ex-at[q].x,ey-at[q].y)<18){ok=false;break}}while(!ok&&++tr<60);el.push({x:ex,y:ey,vy:randn()*20,fl:0})}
  }
  function top(){return TOPY-S.T/2}
  function down(x,y){
    if(Math.hypot(x-(X0+S.L),y-TOPY)<44){S.drag='L';S.moved=true;return true}
    if(Math.hypot(x-(X0+S.L/2),y-top())<44){S.drag='T';S.moved=true;return true}
    return false;
  }
  function move(x,y){
    if(S.drag==='L'){var nl=cl(Math.round((x-X0)/20)*20,LMIN,LMAX);if(nl!==S.L){S.L=nl;seed()}}
    else if(S.drag==='T'){var nt=cl(Math.round((TOPY-y)*2/10)*10,TMIN,TMAX);if(nt!==S.T){S.T=nt;seed()}}
  }
  function up(){S.drag=null}
  function step(dt){
    S.t+=dt;var cur=Iv();S.ph+=dt*cur*200;var vd=cur*160;
    el.forEach(function(e){
      e.x+=(vd+randn()*30)*dt;e.y+=e.vy*dt;e.vy+=(randn()*36-e.vy)*dt*3;
      if(e.x>S.L)e.x-=S.L;if(e.x<0)e.x+=S.L;if(e.y<8){e.y=8;e.vy=Math.abs(e.vy)}if(e.y>S.T-8){e.y=S.T-8;e.vy=-Math.abs(e.vy)}
      for(var i=0;i<at.length;i++){var A=at[i],dx=e.x-A.x,dy=e.y-A.y,d=Math.hypot(dx,dy);if(d<17){var u=d||.01;e.x=A.x+dx/u*17;e.y=A.y+dy/u*17}}
    });
  }
  function draw(c){
    bg(c);
    var t0=top();
    /* 도선 몸통 */
    c.beginPath();c.roundRect(X0,t0,S.L,S.T,16);c.fillStyle='#0f1a26';c.fill();c.strokeStyle='rgba(176,200,226,.75)';c.lineWidth=5;c.stroke();
    c.save();c.beginPath();c.roundRect(X0,t0,S.L,S.T,16);c.clip();c.translate(X0,t0);
    at.forEach(function(A){var x=A.x+Math.sin(S.t*5+A.ph)*1.5,y=A.y+Math.cos(S.t*4.3+A.ph)*1.5;
      c.beginPath();c.arc(x,y,8,0,6.2832);c.fillStyle='rgba(255,106,61,.26)';c.fill();c.strokeStyle='#FF6A3D';c.lineWidth=2;c.stroke();
      c.lineCap='round';c.lineWidth=2.4;c.beginPath();c.moveTo(x-3.5,y);c.lineTo(x+3.5,y);c.moveTo(x,y-3.5);c.lineTo(x,y+3.5);c.stroke()});
    el.forEach(function(e){c.beginPath();c.arc(e.x,e.y,5.5,0,6.2832);c.fillStyle='rgba(63,169,255,.38)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2;c.stroke();
      c.lineCap='round';c.lineWidth=2;c.beginPath();c.moveTo(e.x-2.8,e.y);c.lineTo(e.x+2.8,e.y);c.stroke()});
    c.restore();
    txt(c,'(−)극 쪽',X0,TOPY+TMAX/2+34,'#3FA9FF',22,'left');txt(c,'(+)극 쪽',X0+S.L,TOPY+TMAX/2+34,'#FF6A3D',22,'right');
    /* 길이·굵기 표시선 */
    c.strokeStyle='#FFD60A';c.lineWidth=3;c.beginPath();c.moveTo(X0,TOPY+TMAX/2+64);c.lineTo(X0+S.L,TOPY+TMAX/2+64);c.stroke();
    c.beginPath();c.moveTo(X0,TOPY+TMAX/2+54);c.lineTo(X0,TOPY+TMAX/2+74);c.moveTo(X0+S.L,TOPY+TMAX/2+54);c.lineTo(X0+S.L,TOPY+TMAX/2+74);c.stroke();
    pill(c,'길이',X0+S.L/2,TOPY+TMAX/2+112,'#FFD60A',24);
    pill(c,'굵기(단면적)',X0-80,TOPY,'#64D2FF',22);
    /* 손잡이 */
    function knob(x,y,s,on){c.beginPath();c.arc(x,y,20,0,6.2832);var g=c.createRadialGradient(x-5,y-5,2,x,y,20);g.addColorStop(0,'#fff6c9');g.addColorStop(1,'#E9B200');c.fillStyle=on?'#FFD60A':g;c.fill();c.strokeStyle='rgba(60,40,0,.55)';c.lineWidth=3;c.stroke();txt(c,s,x,y+8,'#4a3200',22)}
    knob(X0+S.L,TOPY,'↔',S.drag==='L');knob(X0+S.L/2,t0,'↕',S.drag==='T');
    if(!S.moved)txt(c,'노란 손잡이를 끌어 보세요',440,200,'#FFD60A',26,'center',600);
    /* 판 */
    c.beginPath();c.roundRect(760,96,330,300,22);c.fillStyle='rgba(255,255,255,.04)';c.fill();
    txt(c,'같은 물질 · 같은 전압 3 V',925,136,'#cfd8e2',22);
    txt(c,'저항 R = '+(Math.round(Rv()*10)/10)+' Ω',925,208,'#FF9F6B',34);
    txt(c,'전류 I = '+Iv().toFixed(2)+' A',925,268,'#7CFFB2',34);
    c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.roundRect(790,300,270,26,8);c.fill();c.fillStyle='#7CFFB2';c.beginPath();c.roundRect(790,300,Math.max(8,270*Iv()/1.6),26,8);c.fill();
    txt(c,'※ 저항 값은 모형값, 전자는 크게 그렸어요',925,364,'rgba(220,228,238,.6)',17,'center',600);
  }
  function info(){return {L:S.L,T:S.T,R:Rv(),I:Iv(),moved:S.moved,drag:S.drag}}
  reset();
  return {W:W,H:H,reset:reset,down:down,move:move,up:up,step:step,draw:draw,info:info,_dbg:function(){return S}};
}

window.EEOhm5={createLab:createLab,createSlope:createSlope,createMat:createMat,createWire:createWire,MATS:MATS,RCOL:RCOL,GRPCOL:GRPCOL,resistor:resistor,matIcon:matIcon};
})();
