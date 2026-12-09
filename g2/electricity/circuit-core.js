/* ============================================================
   전기 3차시 「전류와 전압」 · 전기 회로 모형 (교사용·학생용 공통 물리)
   window.EECirc.createCircuit()
   약속
   - 원자핵(+)은 제자리 · 움직이는 것은 자유 전자(−)뿐 · 전자 개수는 늘거나 줄지 않는다
   - 스위치가 열려 있으면 전자는 제자리 근처에서 불규칙하게 움직일 뿐 한 방향으로 흐르지 않는다
   - 스위치를 닫으면 전자가 전지의 (−)극에서 나와 회로를 돌아 (+)극 쪽으로 일정하게 이동한다 (전지가 전자를 계속 밀어 줌)
   - 전류의 방향은 전자의 이동 방향과 반대다 (화살표는 scene 에서 켜야만 그려진다)
   - 전자의 이동 속도는 눈에 보이도록 실제보다 훨씬 크게 그린다
   ============================================================ */
(function(){
var W=1120,H=760;
function cl(v,a,b){return v<a?a:v>b?b:v}
function sm(u){u=cl(u,0,1);return u*u*(3-2*u)}
function randn(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*v)}
var FONT='Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c,s,x,y,col,px,al,wt){c.fillStyle=col;c.font=(wt||700)+' '+px+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillText(s,x,y)}
function arr(c,x1,y1,x2,y2,col,w){
  w=w||7;var L=Math.hypot(x2-x1,y2-y1);if(L<3)return;
  var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.5,Math.max(13,w*2.5)),hw=h*.52,bx=x2-ux*h,by=y2-uy*h;
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(bx,by);c.stroke();
  c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(bx-uy*hw,by+ux*hw);c.lineTo(bx+uy*hw,by-ux*hw);c.fill();
}
function pill(c,s,x,y,col,px){
  c.font='700 '+px+'px '+FONT;var w=c.measureText(s).width+28,hh=px*1.6;
  c.beginPath();c.roundRect(x-w/2,y-hh*.72,w,hh,hh/2);c.fillStyle='rgba(12,16,24,.88)';c.fill();
  c.strokeStyle=col;c.globalAlpha*=.75;c.lineWidth=2;c.stroke();c.globalAlpha/=.75;txt(c,s,x,y,col,px);
}

function createCircuit(){
  /* ----- 모양 : 사각형 고리 (반시계 방향으로 u 가 늘어남) ----- */
  var X0=190,X1=930,Y0=210,Y1=570,LX=X1-X0,LY=Y1-Y0,L=2*(LX+LY);
  var BAT0=1930,BAT1=2090;               // 전지 몸통이 있는 u 범위 (왼쪽 세로 도선)
  var SWX0=520,SWX1=600,GAP0=1100+(X1-SWX1),GAP1=1100+(X1-SWX0);   // 스위치 틈 (윗도선) — u 범위
  var BULBY=390,WH=22;                   // 전구 높이 · 도선 반폭
  var N=54;                              // 자유 전자 수 (고정)
  function pos(u){
    u=((u%L)+L)%L;
    if(u<LX)return [X0+u,Y1,0,-1];                    // 아래 도선 →  (법선: 위쪽 = 고리 안쪽)
    if(u<LX+LY)return [X1,Y1-(u-LX),-1,0];            // 오른쪽 위로 (법선: 왼쪽 = 안쪽)
    if(u<2*LX+LY)return [X1-(u-LX-LY),Y0,0,1];        // 윗도선 ←  (법선: 아래쪽 = 안쪽)
    return [X0,Y0+(u-2*LX-LY),1,0];                   // 왼쪽 아래로 (법선: 오른쪽 = 안쪽)
  }
  var S,el=[],nuc=[];
  function build(){
    el=[];nuc=[];
    for(var i=0;i<N;i++){
      var u=(i+.5)*L/N;
      el.push({u:u,oa:0,oc:(i%2?1:-1)*6,pa:randn()*10,pc:0});
    }
    for(var j=0;j<N;j++){
      var v=j*L/N;
      if(v>BAT0-14&&v<BAT1+14)continue;            // 전지 몸통 속은 그리지 않음
      if(v>GAP0-26&&v<GAP1+26)continue;            // 스위치 부분
      nuc.push({u:v,c:(j%2?1:-1)*12});
    }
  }
  function reset(){
    S={t:0,closed:false,swK:0,plusTop:true,bat:0,kc:0,vel:0,bright:0,showE:0,showI:0,tE:0,tI:0,hud:true,atoms:1,bg:true,labels:true,
       openT:0,closeT:0,flipT:0,firstDir:0,saw:{open:false,closed:false,flipped:false},maxV:0,flipN:0};
    build();
  }
  var VMAX=62;                                    // 화면에서 전자가 이동하는 빠르기(px/초) — 실제보다 훨씬 크게
  function dirOf(){return S.plusTop?1:-1}
  function setClosed(b){
    if(b===S.closed)return;S.closed=b;
    if(!b){                                         // 열 때: 스위치 날 위에 있던 전자는 가까운 끝으로 옮긴다 (보이는 자리는 그대로, 천천히 이동)
      el.forEach(function(e){
        var ue=e.u+e.oa;
        if(ue>GAP0&&ue<GAP1){var nu=(ue-GAP0<GAP1-ue)?GAP0-2:GAP1+2;e.oa+=ue-nu;e.u=nu-0}   // 보이는 위치 유지
      });
    }
  }
  function toggle(){setClosed(!S.closed)}
  function flip(){S.plusTop=!S.plusTop;S.flipN++}
  function setArrows(e,i){S.tE=e?1:0;S.tI=i?1:0}
  function setHud(b){S.hud=!!b}
  function setAtoms(a){S.atoms=cl(a,0,1)}
  function setLook(o){if(o.hud!=null)S.hud=!!o.hud;if(o.bg!=null)S.bg=!!o.bg;if(o.labels!=null)S.labels=!!o.labels}
  function down(x,y){
    if(Math.hypot(x-(SWX0+SWX1)/2,y-Y0)<78){toggle();return true}
    if(x>X0-62&&x<X0+62&&y>BAT0-1840+Y0-4&&y<BAT1-1840+Y0+4){flip();return true}
    return false;
  }
  function move(){}
  function up(){}
  function step(dt){
    S.t+=dt;
    S.swK+=((S.closed?1:0)-S.swK)*Math.min(1,dt*9);
    S.bat+=((S.plusTop?0:1)-S.bat)*Math.min(1,dt*7);
    S.kc+=((S.closed?1:0)-S.kc)*Math.min(1,dt*3.2);
    var tv=S.closed?dirOf()*VMAX:0;
    S.vel+=(tv-S.vel)*Math.min(1,dt*(S.closed?7:6));
    S.bright+=((S.closed?1:0)-S.bright)*Math.min(1,dt*4);
    S.showE+=(S.tE-S.showE)*Math.min(1,dt*5);S.showI+=(S.tI-S.showI)*Math.min(1,dt*5);
    var open=!S.closed;
    el.forEach(function(e){
      e.u+=S.vel*dt;
      e.oa+=(-e.oa*4)*dt+30*Math.sqrt(dt)*randn();
      e.oc+=(-e.oc*5)*dt+20*Math.sqrt(dt)*randn();
      e.oc=cl(e.oc,-WH+12,WH-12);
      e.oa=cl(e.oa,-34,34);
      if(open){                                     // 열려 있으면 스위치 틈으로 들어가지 못한다
        var ue=((e.u+e.oa)%L+L)%L;
        if(ue>GAP0&&ue<GAP1){var edge=(ue-GAP0<GAP1-ue)?GAP0:GAP1;e.oa+=edge-ue}
      }
    });
    if(open&&S.t>0){S.openT+=dt;if(S.openT>=1.2)S.saw.open=true}
    var f=Math.abs(S.vel)/VMAX;
    if(S.closed&&f>.92){
      S.closeT+=dt;if(S.firstDir===0&&S.closeT>.4)S.firstDir=dirOf();
      if(S.closeT>=1.2)S.saw.closed=true;
      if(S.firstDir!==0&&dirOf()!==S.firstDir){S.flipT+=dt;if(S.flipT>=1.2)S.saw.flipped=true}
    }
    S.maxV=Math.max(S.maxV,f);
  }
  /* ----- 그리기 ----- */
  function wirePath(c,skipGap){
    c.beginPath();
    if(!skipGap){c.moveTo(X0,Y1);c.lineTo(X1,Y1);c.lineTo(X1,Y0);c.lineTo(X0,Y0);c.lineTo(X0,Y1);return}
    c.moveTo(SWX0,Y0);c.lineTo(X0,Y0);c.lineTo(X0,Y1);c.lineTo(X1,Y1);c.lineTo(X1,Y0);c.lineTo(SWX1,Y0);
  }
  function drawEl(c,x,y,r,a){
    c.save();c.globalAlpha*=a;
    c.beginPath();c.arc(x,y,r,0,6.2832);c.fillStyle='rgba(63,169,255,.30)';c.fill();
    c.strokeStyle='#3FA9FF';c.lineWidth=2.2;c.stroke();
    c.lineCap='round';c.lineWidth=2.6;c.beginPath();c.moveTo(x-r*.5,y);c.lineTo(x+r*.5,y);c.stroke();c.restore();
  }
  function drawNuc(c,x,y,r){
    c.beginPath();c.arc(x,y,r,0,6.2832);c.fillStyle='rgba(255,106,61,.26)';c.fill();
    c.strokeStyle='#FF6A3D';c.lineWidth=2;c.stroke();c.lineCap='round';c.lineWidth=2.4;
    c.beginPath();c.moveTo(x-r*.5,y);c.lineTo(x+r*.5,y);c.moveTo(x,y-r*.5);c.lineTo(x,y+r*.5);c.stroke();
  }
  function draw(c){
    /* 배경 */
    if(S.bg){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.028)';c.lineWidth=1;
    for(var i=0;i<9;i++){c.beginPath();c.moveTo(0,70+i*96);c.lineTo(W,70+i*96);c.stroke()}
    for(var j=0;j<12;j++){c.beginPath();c.moveTo(40+j*96,0);c.lineTo(40+j*96,H);c.stroke()}}
    /* 도선(속이 빈 금속관) */
    c.lineJoin='round';c.lineCap='butt';
    wirePath(c,true);c.strokeStyle='rgba(176,200,226,.70)';c.lineWidth=2*WH+6;c.stroke();
    wirePath(c,true);c.strokeStyle='#17222f';c.lineWidth=2*WH-2;c.stroke();
    /* 스위치 틈 : 도선 끝 마개 */
    [SWX0,SWX1].forEach(function(x,k){
      c.beginPath();c.arc(x,Y0,WH+4,0,6.2832);c.fillStyle='#8da2b8';c.fill();c.strokeStyle='rgba(20,30,45,.6)';c.lineWidth=3;c.stroke();
      c.beginPath();c.arc(x,Y0,9,0,6.2832);c.fillStyle='#d5e0ec';c.fill();
    });
    /* 원자핵 (제자리) */
    c.save();c.globalAlpha*=S.atoms;nuc.forEach(function(n){var p=pos(n.u),nx=p[0]+p[2]*n.c,ny=p[1]+p[3]*n.c;if(Math.hypot(nx-X1,ny-BULBY)<72)return;drawNuc(c,nx,ny,7.5)});c.restore();
    /* 전구 유리 + 불빛 */
    var b=S.bright;
    if(b>.01){
      var gl=c.createRadialGradient(X1,BULBY,10,X1,BULBY,190);gl.addColorStop(0,'rgba(255,224,110,'+(.62*b)+')');gl.addColorStop(.45,'rgba(255,200,70,'+(.22*b)+')');gl.addColorStop(1,'rgba(255,200,70,0)');
      c.fillStyle=gl;c.beginPath();c.arc(X1,BULBY,190,0,6.2832);c.fill();
    }
    c.beginPath();c.arc(X1,BULBY,64,0,6.2832);c.fillStyle='#17222f';c.fill();            // 유리 안쪽은 비치지 않게 불투명하게
    c.beginPath();c.arc(X1,BULBY,64,0,6.2832);
    c.fillStyle='rgba(190,225,255,'+(.10+.30*b)+')';c.fill();
    c.strokeStyle='rgba(205,232,255,.85)';c.lineWidth=5;c.stroke();
    c.beginPath();c.arc(X1-20,BULBY-22,40,3.5,4.6);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=5;c.lineCap='round';c.stroke();
    /* 전구 필라멘트(빛남) */
    c.beginPath();c.moveTo(X1-18,BULBY+34);c.lineTo(X1-18,BULBY+4);c.lineTo(X1-6,BULBY-14);c.lineTo(X1+6,BULBY+4);c.lineTo(X1+18,BULBY-14);c.lineTo(X1+18,BULBY+34);
    c.strokeStyle='rgba(255,'+Math.round(190+60*b)+','+Math.round(90+120*b)+',1)';c.lineWidth=4+3*b;c.lineJoin='round';c.stroke();
    /* 전지 */
    var bx=X0,by0=Y0+BAT0-1840,by1=Y0+BAT1-1840,bw=96;
    c.save();
    var bg=c.createLinearGradient(bx-bw/2,0,bx+bw/2,0);bg.addColorStop(0,'#2b3a4c');bg.addColorStop(.5,'#3c4f66');bg.addColorStop(1,'#243142');
    c.beginPath();c.roundRect(bx-bw/2,by0+14,bw,by1-by0-28,16);c.fillStyle=bg;c.fill();c.strokeStyle='rgba(190,215,240,.75)';c.lineWidth=4;c.stroke();
    var topSign=S.plusTop?1:-1,botSign=-topSign;
    function cap(y,sign,up){
      var col=sign>0?'#FF6A3D':'#3FA9FF';
      if(sign>0){c.beginPath();c.roundRect(bx-20,up?by0:by1-14,40,14,5);c.fillStyle='#b9c6d4';c.fill();c.strokeStyle='rgba(20,30,45,.5)';c.lineWidth=2;c.stroke()}   // 튀어나온 쪽 = (+)극 · 납작한 쪽 = (−)극
      c.beginPath();c.arc(bx,y,22,0,6.2832);c.fillStyle='#0f1a26';c.fill();c.strokeStyle=col;c.lineWidth=4;c.stroke();
      c.lineCap='round';c.lineWidth=5;c.beginPath();c.moveTo(bx-10,y);c.lineTo(bx+10,y);if(sign>0){c.moveTo(bx,y-10);c.lineTo(bx,y+10)}c.stroke();
    }
    cap(by0+46,topSign,true);cap(by1-46,botSign,false);
    c.restore();
    /* 전자 */
    c.save();c.globalAlpha*=S.atoms;
    el.forEach(function(e){
      var p=pos(e.u+e.oa),x=p[0]+p[2]*e.oc,y=p[1]+p[3]*e.oc;
      var uu=((e.u+e.oa)%L+L)%L;
      if(uu>BAT0-6&&uu<BAT1+6)return;                          // 전지 속 : 그리지 않음
      if(Math.hypot(x-X1,y-BULBY)<70)return;                   // 전구 속 : 그리지 않음
      drawEl(c,x,y,9,1);
    });
    c.restore();
    /* 스위치 날 */
    var ang=-(1-S.swK)*.58;
    c.save();c.translate(SWX0,Y0);c.rotate(ang);
    c.beginPath();c.roundRect(-4,-9,SWX1-SWX0+10,18,8);
    var sg=c.createLinearGradient(0,-9,0,9);sg.addColorStop(0,'#e8eef5');sg.addColorStop(1,'#8fa3b8');c.fillStyle=sg;c.fill();c.strokeStyle='rgba(20,30,45,.55)';c.lineWidth=2.5;c.stroke();
    c.restore();
    c.beginPath();c.arc(SWX0,Y0,6,0,6.2832);c.fillStyle='#46586d';c.fill();
    /* 이름표 */
    if(S.labels){txt(c,'스위치',(SWX0+SWX1)/2,Y0-78,'#C9D3DE',26);
    txt(c,'전구',X1+100,BULBY+8,'#C9D3DE',26,'left');
    txt(c,'전지',X0-78,(by0+by1)/2+8,'#C9D3DE',26,'right')}
    /* 화살표 (장면에서 켠 경우에만) */
    var dir=dirOf();
    if(S.showE>.01){                                  /* 전자: 윗도선 안쪽(고리 안)에서 전자가 가는 쪽 */
      c.save();c.globalAlpha=S.showE;
      var ey=Y0+62;
      arr(c,dir>0?X1-250:X0+250,ey,dir>0?X0+250:X1-250,ey,'#64D2FF',9);
      pill(c,'전자의 이동 방향',(X0+X1)/2,ey+48,'#64D2FF',24);
      c.restore();
    }
    if(S.showI>.01){                                  /* 전류: 같은 윗도선 바깥쪽에서, 전자와 반대쪽 */
      c.save();c.globalAlpha=S.showI;
      var iy=Y0-62;
      arr(c,dir>0?X0+250:X1-250,iy,dir>0?X1-250:X0+250,iy,'#FFD60A',9);
      pill(c,'전류의 방향',(X0+X1)/2,iy-26,'#FFD60A',24);
      c.restore();
    }
    /* 아래 안내줄 */
    if(S.hud){
      c.beginPath();c.roundRect(40,H-86,W-80,56,16);c.fillStyle='rgba(8,14,22,.78)';c.fill();
      txt(c,'원자핵(+)은 제자리 · 움직이는 것은 자유 전자(−)뿐 · 전자 '+N+'개 그대로',64,H-49,'#E6EDF5',22,'left');
      txt(c,'전자 속도는 실제보다 크게',W-64,H-49,'rgba(220,228,238,.75)',21,'right');
    }
  }
  function info(){
    return {closed:S.closed,plusTop:S.plusTop,dir:dirOf(),v:Math.abs(S.vel)/VMAX,bright:S.bright,
      electrons:el.length,saw:{open:S.saw.open,closed:S.saw.closed,flipped:S.saw.flipped},flips:S.flipN,
      drift:el.length?S.vel:0};
  }
  reset();
  return {W:W,H:H,reset:reset,down:down,move:move,up:up,step:step,draw:draw,info:info,
    toggle:toggle,flip:flip,setClosed:setClosed,setArrows:setArrows,setHud:setHud,setAtoms:setAtoms,setLook:setLook,
    _dbg:function(){return {S:S,el:el,nuc:nuc}}};
}
window.EECirc={createCircuit:createCircuit};
})();
