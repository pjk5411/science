/* ============================================================
   전기 1차시 「마찰 전기」 · 장면 그림과 시뮬레이션
   - 빗과 머리카락(도입) · 빨대 실험(해 보기) · 원자 모형 · 전기력 그림
   - 표지(COVER)와 정리(sc-end)는 한 화면에서 계속 순환하는 모션그래픽
   ============================================================ */

try{
/* 1. 도입 · 건조한 날 빗과 머리카락 */
(function(){
  var cv=$('#brushCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var rubT=-1,charge=0,bend=0,parts=[];
  var HX=290,HY=430,HR=170;            /* 머리 */
  var MOVE=[[700,300,-0.85],[560,360,-0.7],[430,460,0.0],[540,570,0.55],[672,486,0.2]];
  var msg=$('#brushMsg');
  function combPos(u){
    u=Math.max(0,Math.min(1,u));
    var seg=(MOVE.length-1)*u,i=Math.min(MOVE.length-2,Math.floor(seg)),f=seg-i,a=MOVE[i],b=MOVE[i+1];
    f=f*f*(3-2*f);
    return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];
  }
  /* 머리카락 한 올: 뿌리는 머리카락 덩어리 오른쪽 둘레, 끝은 오른쪽 아래로 */
  function strand(i,n){
    var u=i/(n-1),ang=-1.66+u*1.72;
    var bx=HX+HR*1.02*Math.cos(ang),by=HY-HR*0.10+HR*0.78*Math.sin(ang);
    var L=110+80*Math.sin(u*Math.PI);
    return [bx,by,bx+L*(0.62+0.55*u),by+L*(0.62+0.45*u)];
  }
  function draw(){
    c.clearRect(0,0,W,H);
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1420');g.addColorStop(1,'#111c2a');c.fillStyle=g;c.fillRect(0,0,W,H);
    /* 목·어깨 */
    rr(c,HX-190,HY+HR-46,380,300,80,'#2a3442');
    /* 얼굴 */
    var sk=c.createRadialGradient(HX-60,HY-50,20,HX,HY,HR);
    sk.addColorStop(0,'#f6cfa8');sk.addColorStop(1,'#dfab7c');
    c.beginPath();c.arc(HX,HY,HR,0,6.2832);c.fillStyle=sk;c.fill();
    /* 귀 */
    c.beginPath();c.ellipse(HX+HR-2,HY+16,19,28,0,0,6.2832);c.fillStyle='#e7b98f';c.fill();
    c.strokeStyle='rgba(120,70,40,.35)';c.lineWidth=3;c.stroke();
    /* 머리카락 덩어리 (얼굴 위, 위쪽을 덮음) */
    c.beginPath();c.ellipse(HX,HY-HR*0.10,HR*1.04,HR*0.78,0,Math.PI,Math.PI*2);c.closePath();c.fillStyle='#241a12';c.fill();
    c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=3;c.beginPath();c.ellipse(HX,HY-HR*0.10,HR*1.04,HR*0.78,0,Math.PI*1.02,Math.PI*1.98);c.stroke();
    /* 눈·입 */
    c.fillStyle='#3a2b22';c.beginPath();c.ellipse(HX-84,HY-6,10,7,0,0,6.2832);c.fill();
    c.strokeStyle='#b06a4a';c.lineWidth=4;c.lineCap='round';c.beginPath();c.arc(HX-64,HY+66,24,0.3,1.45);c.stroke();
    /* 빗의 자리 */
    var cp=combPos(rubT<0?0:rubT);
    /* 머리카락 올 */
    var n=20;
    for(var i=0;i<n;i++){
      var s=strand(i,n),bx=s[0],by=s[1],tx=s[2],ty=s[3];
      var dx=cp[0]-tx,dy=cp[1]-ty,dl=Math.hypot(dx,dy)||1;
      tx+=dx/dl*bend*88;ty+=dy/dl*bend*88;
      c.strokeStyle=i%3?'#241a13':'#3a2a1c';c.lineWidth=6.5-i%2*1.6;c.lineCap='round';
      c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo((bx+tx)/2+30,(by+ty)/2+10,tx,ty);c.stroke();
    }
    /* 빗 */
    comb(c,cp[0],cp[1],250,cp[2]);
    /* 문지르는 동안 전자가 머리카락에서 빗으로 */
    parts.forEach(function(p){
      var u=(t-p.t0)/0.55;if(u<0||u>1)return;
      var x=p.x0+(p.x1-p.x0)*u,y=p.y0+(p.y1-p.y0)*u-70*Math.sin(Math.PI*u);
      chg(c,x,y,10,-1,'#3FA9FF');
    });
    parts=parts.filter(function(p){return t-p.t0<0.6});
    /* 대전 표시 */
    if(charge>0.02){
      c.globalAlpha=Math.min(1,charge);
      for(var k=0;k<6;k++){var s2=strand(k*3+3,n);chg(c,s2[2]+12,s2[3]+6,13,1,'#FF6A3D')}
      for(var k2=0;k2<5;k2++){chg(c,cp[0]-64+k2*30,cp[1]+58,14,-1,'#3FA9FF')}
      c.globalAlpha=1;
    }
    /* 확대 inset */
    if(charge>0.3){
      var IX=880,IY=610,IR=130;
      c.save();c.globalAlpha=Math.min(1,(charge-0.3)/0.7);
      c.beginPath();c.arc(IX,IY,IR,0,6.2832);c.fillStyle='#0e1a26';c.fill();
      c.save();c.clip();
      rr(c,IX-IR,300,IR*2,420,0,'#101c28');
      rr(c,IX-40,IY-110,80,150,16,'#d3deea');
      c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=3;c.beginPath();c.roundRect(IX-40,IY-110,80,150,16);c.stroke();
      for(var q=0;q<3;q++){
        c.strokeStyle='#2b1f16';c.lineWidth=6;c.beginPath();
        c.moveTo(IX+150,IY+60+q*34);
        c.quadraticCurveTo(IX+60,IY+70+q*30,IX-2,IY+34+q*22);c.stroke();
        chg(c,IX-14,IY+34+q*22,12,1,'#FF6A3D');
      }
      chg(c,IX-2,IY-20,15,-1,'#3FA9FF');
      forceArrow(c,IX+84,IY+62,IX+48,IY+24,'인력');
      c.restore();
      c.strokeStyle='#d2d2d7';c.lineWidth=6;c.beginPath();c.arc(IX,IY,IR,0,6.2832);c.stroke();
      c.restore();
      c.strokeStyle='rgba(210,210,215,.35)';c.lineWidth=3;c.setLineDash([8,8]);
      c.beginPath();c.moveTo(cp[0]+60,cp[1]+40);c.lineTo(IX-IR+8,IY);c.stroke();c.setLineDash([]);
    }
    tag(c,'머리카락',HX+250,HY+150,'#FFB08A',24);
    tag(c,'빗',cp[0],cp[1]-58,'#BFD8F2',24);
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    if(rubT>=0&&rubT<1){
      var prev=rubT;rubT=Math.min(1,rubT+dt/2.1);
      for(var k=Math.ceil(prev*9);k<Math.ceil(rubT*9);k++){
        var s=strand((k*3)%18,20),cp=combPos(rubT);
        parts.push({x0:s[2],y0:s[3],x1:cp[0]+(Math.random()-.5)*60,y1:cp[1]+40+Math.random()*30,t0:t});
      }
      bend=Math.min(1,rubT*2.2);
      if(rubT>=1){charge=0;msg.textContent='빗에 전자가 모였어요. 이제 빗과 머리카락이 서로 끌어당겨요.'}
    }
    if(rubT>=1)charge=Math.min(1,charge+dt*1.4);
    draw();rf=requestAnimationFrame(loop);
  }
  $('#brushGo').addEventListener('click',function(){
    rubT=0;charge=0;bend=0;parts=[];
    msg.textContent='빗이 머리카락을 지나가며 문질러요…';
    if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}
  });
  $('#brushRe').addEventListener('click',function(){
    rubT=-1;charge=0;bend=0;parts=[];
    msg.textContent='빗기 전에는 빗과 머리카락이 모두 전기적으로 중성이에요. 「빗으로 머리 빗기」를 눌러 보세요.';
    draw();
  });
  reg('sc-brush',{enter:function(){run=true;lt=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 1. 해 보기 · 빨대와 털가죽 (위에서 본 모습) */
(function(){
  var cv=$('#strawCv');if(!cv)return;
  var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var CX=560,CY=380,CR=132,HL=300,TH=26;
  var theta=0,om=0;
  var redChg=0,blueChg=0,furChg=0;
  var mode='',redOn=false,blueOn=false;
  var fur={x:930,y:596,tx:930,ty:596},blue={x:1046,y:250,tx:1046,ty:250};
  var rubbing=0,rubWho='';
  var msg=$('#strawMsg');
  function leftEnd(){return [CX+HL*Math.cos(theta+Math.PI),CY+HL*Math.sin(theta+Math.PI)]}
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    var target=0;
    if(mode==='fur'&&redOn&&furChg>0)target=-0.40;
    if(mode==='blue'&&redOn&&blueOn)target=0.36;
    om+=(target-theta)*9*dt-3.1*om*dt;theta+=om*dt;
    if(theta>1.1){theta=1.1;om=0}
    if(theta<-1.1){theta=-1.1;om=0}
    fur.x+=(fur.tx-fur.x)*Math.min(1,dt*5);fur.y+=(fur.ty-fur.y)*Math.min(1,dt*5);
    blue.x+=(blue.tx-blue.x)*Math.min(1,dt*5);blue.y+=(blue.ty-blue.y)*Math.min(1,dt*5);
    if(rubbing>0){
      var prev=rubbing;rubbing=Math.max(0,rubbing-dt/1.4);
      if(prev>0&&rubbing===0){
        fur.tx=930;fur.ty=596;blue.tx=1046;blue.ty=250;
      }
      var u=1-prev,sw=Math.sin(u*Math.PI*7);
      if(rubWho==='red'){fur.x=CX+Math.cos(theta)*HL*0.45+sw*34;fur.y=CY+Math.sin(theta)*HL*0.45-58}
      else{blue.x=CX+Math.cos(theta)*HL*0.55+sw*30;blue.y=CY+Math.sin(theta)*HL*0.55-66}
    }
    c.clearRect(0,0,W,H);
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0d1a26');g.addColorStop(1,'#0a121c');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(var i=0;i<7;i++){c.strokeStyle='rgba(255,255,255,.03)';c.lineWidth=1;c.beginPath();c.moveTo(0,80+i*100);c.lineTo(W,80+i*100);c.stroke()}
    /* 통과 빨대 */
    cupTop(c,CX,CY,CR);
    strawBar(c,CX,CY,HL*2,TH,theta,'#E5483C',redChg>0.4?26:0);
    dot(c,CX,CY,7,'rgba(255,255,255,.7)');
    label(c,'플라스틱 통',CX,CY+CR+40,'#BFD8F2',24);
    if(redChg>0){
      c.globalAlpha=Math.min(1,redChg);
      for(var k=1;k<=7;k++){var u2=k/8,x=CX+Math.cos(theta)*HL*(u2*2-1),y=CY+Math.sin(theta)*HL*(u2*2-1);chg(c,x,y,13,-1,'#3FA9FF')}
      c.globalAlpha=1;
    }
    var L=leftEnd();
    if(mode)dot(c,L[0],L[1],16,'rgba(255,214,10,.25)');
    /* 털가죽 · 파란 빨대 */
    var furA=(mode==='fur'||(rubWho==='red'&&rubbing>0))?1:0.92;
    c.save();c.globalAlpha=furA;furPatch(c,fur.x,fur.y,170,130,t);
    if(furChg>0){c.globalAlpha=furA*Math.min(1,furChg);for(var k4=0;k4<5;k4++)chg(c,fur.x-48+k4*24,fur.y+28,12,1,'#FF6A3D')}
    c.globalAlpha=furA;label(c,'털가죽',fur.x,fur.y+96,'#EDD3B4',26);c.restore();
    var blueA=(mode==='blue'||(rubWho==='blue'&&rubbing>0))?1:0.88;
    c.save();c.globalAlpha=blueA;
    strawBar(c,blue.x,blue.y,300,22,Math.PI/2,'#2E6BE6',blueChg>0.4?22:0);
    if(blueChg>0){c.globalAlpha=blueA*Math.min(1,blueChg);for(var k5=-1;k5<=1;k5++)chg(c,blue.x+34,blue.y+k5*66,12,-1,'#3FA9FF')}
    c.globalAlpha=blueA;label(c,'파란색 빨대',Math.min(blue.x,W-96),blue.y+188,'#9FC4FF',26);c.restore();
    /* 전기력 화살표 */
    if(mode==='fur'&&redOn&&furChg>0){
      var dx=fur.x-L[0],dy=fur.y-L[1],dl=Math.hypot(dx,dy)||1;
      forceArrow(c,L[0]+dx/dl*26,L[1]+dy/dl*26,L[0]+dx/dl*118,L[1]+dy/dl*118,'인력');
    }
    if(mode==='blue'&&redOn&&blueOn){
      var dx2=L[0]-blue.x,dy2=L[1]-blue.y,dl2=Math.hypot(dx2,dy2)||1;
      forceArrow(c,L[0]+dx2/dl2*26,L[1]+dy2/dl2*26,L[0]+dx2/dl2*118,L[1]+dy2/dl2*118,'척력');
    }
    if(rubbing>0){
      var L3=leftEnd();
      for(var s=0;s<5;s++){var ax=L3[0]+(s-2)*30,ay=L3[1]-44;
        c.strokeStyle='rgba(255,214,10,'+(0.25+0.6*rubbing)+')';c.lineWidth=4;c.beginPath();c.moveTo(ax-14,ay);c.lineTo(ax+14,ay+16);c.stroke()}
    }
    rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  $('#rubRed').addEventListener('click',function(){
    go();redOn=true;redChg=0;furChg=0;rubWho='red';rubbing=1;mode='';
    msg.textContent='빨간색 빨대를 털가죽으로 여러 번 문질러요…';
    setTimeout(function(){redChg=1;furChg=1;msg.textContent='빨대가 (−)전기로 대전됐어요. 털가죽은 (+)전기가 됐어요.'},1300);
  });
  $('#rubBlue').addEventListener('click',function(){
    go();blueOn=true;blueChg=0;rubWho='blue';rubbing=1;mode='';
    msg.textContent='파란색 빨대도 털가죽으로 문질러요…';
    setTimeout(function(){blueChg=1;msg.textContent='파란색 빨대도 (−)전기로 대전됐어요. 이제 빨간색 빨대 끝에 가까이 대 보세요.'},1300);
  });
  $('#nearFur').addEventListener('click',function(){
    go();
    if(!redOn){msg.textContent='먼저 빨간색 빨대를 털가죽으로 문질러 대전시켜요.';return}
    mode='fur';blue.tx=1046;blue.ty=250;
    var L=leftEnd();fur.tx=L[0]-110;fur.ty=L[1]+135;
    msg.textContent='털가죽을 빨대의 왼쪽 끝에 가까이 가져가요.';
  });
  $('#nearBlue').addEventListener('click',function(){
    go();
    if(!redOn){msg.textContent='먼저 빨간색 빨대를 털가죽으로 문질러 대전시켜요.';return}
    if(!blueOn){msg.textContent='파란색 빨대도 먼저 털가죽으로 문질러 대전시켜요.';return}
    mode='blue';fur.tx=930;fur.ty=596;
    var L=leftEnd();blue.tx=L[0]-118;blue.ty=L[1]+96;
    msg.textContent='문지른 파란색 빨대를 왼쪽 끝에 가까이 가져가요.';
  });
  $('#strawRe').addEventListener('click',function(){
    redOn=blueOn=false;redChg=blueChg=furChg=0;mode='';rubbing=0;rubWho='';
    theta=om=0;fur.x=fur.tx=930;fur.y=fur.ty=596;blue.x=blue.tx=1046;blue.y=blue.ty=250;
    msg.textContent='빨대를 먼저 털가죽으로 여러 번 문질러요.';go();
  });
  reg('sc-sim',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  go();
})();
}catch(e){console.warn(e)}

try{
/* 1. 원자 모형 · 전자만 이동한다 */
(function(){
  var cv=$('#atomCv');if(!cv)return;
  var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var N=3,ATOMY=[250,415,580],LX=280,RX=840,RAD=72;
  var fly=[],prog=0,started=false;
  var msg=$('#atomMsg');
  var RING=50,POS=[[-90,1],[30,-1],[150,1]];
  function ringPos(cx,cy,deg){var rad=deg*Math.PI/180;return [cx+Math.cos(rad)*RING,cy+Math.sin(rad)*RING]}
  function atomBody(cx,cy){
    c.beginPath();c.arc(cx,cy,RAD,0,6.2832);c.fillStyle='rgba(255,255,255,.05)';c.fill();
    c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=2.5;c.stroke();
    [[0,-10],[10,7],[-10,7]].forEach(function(p){chg(c,cx+p[0],cy+p[1],10,1,'#FF6A3D')});
  }
  function draw(){
    c.clearRect(0,0,W,H);
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1620');g.addColorStop(1,'#0a1119');c.fillStyle=g;c.fillRect(0,0,W,H);
    rr(c,150,104,260,586,22,'rgba(139,98,57,.16)');
    c.strokeStyle='rgba(196,150,104,.6)';c.lineWidth=3;c.beginPath();c.roundRect(150,104,260,586,22);c.stroke();
    rr(c,710,104,260,586,22,'rgba(229,72,60,.12)');
    c.strokeStyle='rgba(255,120,110,.6)';c.lineWidth=3;c.beginPath();c.roundRect(710,104,260,586,22);c.stroke();
    label(c,'털가죽',280,78,'#EDD3B4',30);
    label(c,'플라스틱 빨대',840,78,'#FFB0A6',30);
    var arrived=0;fly.forEach(function(f){if(f.p>=1)arrived++});
    ATOMY.forEach(function(y,i){
      atomBody(LX,y);
      POS.forEach(function(e,k){
        if(k===1&&fly[i]&&fly[i].p>0)return;
        var q=ringPos(LX,y,e[0]);chg(c,q[0],q[1],10,-1,'#3FA9FF');
      });
    });
    ATOMY.forEach(function(y,i){
      atomBody(RX,y);
      POS.forEach(function(e){var q=ringPos(RX,y,e[0]);chg(c,q[0],q[1],10,-1,'#3FA9FF')});
      if(fly[i]&&fly[i].p>=1){var q2=ringPos(RX,y,-30-20*i);chg(c,q2[0],q2[1],10,-1,'#3FA9FF')}
    });
    fly.forEach(function(f){
      if(f.p<=0||f.p>=1)return;
      var a=ringPos(LX,ATOMY[f.i],30),b=ringPos(RX,ATOMY[f.i],-30-20*f.i),p=f.p;
      var x=a[0]+(b[0]-a[0])*p,y=a[1]+(b[1]-a[1])*p-80*Math.sin(Math.PI*p);
      dot(c,x,y,19,'rgba(63,169,255,.22)');chg(c,x,y,12,-1,'#3FA9FF');
    });
    label(c,'(+) 9 · (−) '+(9-arrived)+' = '+(arrived?'+'+(arrived):'0'),280,668,'#FF8A65',24);
    label(c,'(+) 9 · (−) '+(9+arrived)+' = '+(arrived?'−'+(arrived):'0'),840,668,'#64D2FF',24);
    if(arrived){
      tag(c,'(+)전기',280,158,'#FF8A65',24);
      tag(c,'(−)전기',840,158,'#64D2FF',24);
    }
    rr(c,400,700,320,46,23,'rgba(255,255,255,.06)');
    label(c,'전체 전하량 합계 = 0',560,731,'#FFD60A',24);
    if(started&&prog<0.9){
      for(var s=0;s<3;s++){var yy=ATOMY[s];
        c.strokeStyle='rgba(255,214,10,'+(0.85*(1-prog)+0.15)+')';c.lineWidth=6;c.lineCap='round';
        c.beginPath();c.moveTo(470,yy);c.lineTo(530,yy-20);c.lineTo(470,yy-40);c.stroke()}
    }
    if(started){
      ATOMY.forEach(function(y){
        [LX,RX].forEach(function(x){
          c.strokeStyle='rgba(255,106,61,.45)';c.lineWidth=2;c.setLineDash([5,5]);
          c.beginPath();c.arc(x,y,20,0,6.2832);c.stroke();c.setLineDash([]);
        });
      });
      tag(c,'원자핵(+)은 제자리에',560,42,'#FF8A65',24);
    }
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    if(started&&prog<1.8){
      prog=Math.min(1.8,prog+dt);
      fly.forEach(function(f,i){f.p=Math.max(0,Math.min(1,(prog-(0.15+i*0.22))/0.9))});
      if(prog>=1.8)msg.textContent='전자를 잃은 털가죽은 (+)전기, 전자를 얻은 빨대는 (−)전기로 대전됐어요.';
    }
    draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  $('#atomRub').addEventListener('click',function(){
    go();started=true;prog=0;fly=[];
    for(var i=0;i<N;i++)fly.push({i:i,p:0});
    msg.textContent='마찰하는 중… 전자만 빨대 쪽으로 이동해요.';
  });
  $('#atomRe').addEventListener('click',function(){
    started=false;prog=0;fly=[];
    msg.textContent='마찰 전에는 (+)전하와 (−)전하의 수가 같아 전기적으로 중성이에요.';go();
  });
  reg('sc-atom',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  go();
})();
}catch(e){console.warn(e)}

try{
/* 1. 정의 장면 · 인력 / 척력 그림 (SVG) */
(function(){
  var sv=$('#defSvg');if(!sv)return;
  function panel(x,title){
    return '<rect x="'+x+'" y="6" width="500" height="330" rx="18" fill="rgba(0,0,0,.03)" stroke="rgba(0,0,0,.12)" stroke-width="2"/>'+
      TX(x+250,48,title,'#6e6e73',26);
  }
  function ball(x,y,sign){
    var pos=sign>0,col=pos?'#FF6A3D':'#2E6BE6';
    return '<circle cx="'+x+'" cy="'+y+'" r="60" fill="'+(pos?'#FFE6DE':'#DCE9FF')+'" stroke="'+col+'" stroke-width="5"/>'+
      '<line x1="'+(x-30)+'" y1="'+y+'" x2="'+(x+30)+'" y2="'+y+'" stroke="'+col+'" stroke-width="9" stroke-linecap="round"/>'+
      (pos?'<line x1="'+x+'" y1="'+(y-30)+'" x2="'+x+'" y2="'+(y+30)+'" stroke="'+col+'" stroke-width="9" stroke-linecap="round"/>':'');
  }
  var s=panel(10,'다른 종류의 전기')+panel(550,'같은 종류의 전기');
  s+=ball(150,190,-1)+ball(370,190,1);
  s+=AR(214,150,306,150,'#C4391B',9)+AR(306,236,214,236,'#C4391B',9);
  s+=TX(260,296,'인력 · 서로 끌어당김','#C4391B',28);
  s+=ball(700,190,-1)+ball(920,190,-1);
  s+=AR(636,190,556,190,'#1A66D9',9)+AR(984,190,1064,190,'#1A66D9',9);
  s+=TX(810,296,'척력 · 서로 밀어냄','#1A66D9',28);
  sv.innerHTML=s;
})();
}catch(e){console.warn(e)}

try{
/* 확인 문제 그림 · 전자 이동 / 빗자루와 먼지 (SVG) */
(function(){
  var a=$('#qchSvg');
  if(a){
    var s='';
    s+='<rect x="40" y="26" width="380" height="200" rx="18" fill="rgba(139,98,57,.18)" stroke="rgba(196,150,104,.6)" stroke-width="3"/>';
    s+=TX(230,66,'털가죽','#EDD3B4',26);
    for(var i=0;i<3;i++){
      var cx=120+i*80;
      s+='<circle cx="'+cx+'" cy="150" r="26" fill="rgba(255,106,61,.18)" stroke="#FF6A3D" stroke-width="4"/>'+
        '<line x1="'+(cx-13)+'" y1="150" x2="'+(cx+13)+'" y2="150" stroke="#FF6A3D" stroke-width="6" stroke-linecap="round"/>'+
        '<line x1="'+cx+'" y1="137" x2="'+cx+'" y2="163" stroke="#FF6A3D" stroke-width="6" stroke-linecap="round"/>';
    }
    s+='<rect x="700" y="26" width="380" height="200" rx="18" fill="rgba(229,72,60,.12)" stroke="rgba(255,120,110,.6)" stroke-width="3"/>';
    s+=TX(890,66,'플라스틱 빨대','#FFB0A6',26);
    for(var j=0;j<3;j++){
      var dx=790+j*80;
      s+='<circle cx="'+dx+'" cy="150" r="26" fill="rgba(63,169,255,.18)" stroke="#3FA9FF" stroke-width="4"/>'+
        '<line x1="'+(dx-13)+'" y1="150" x2="'+(dx+13)+'" y2="150" stroke="#3FA9FF" stroke-width="6" stroke-linecap="round"/>';
    }
    for(var k=0;k<3;k++)s+=AR(430,116+k*26,690,116+k*26,'#3FA9FF',6);
    s+=TX(560,60,'전자(−)가 이동','#3FA9FF',28);
    a.innerHTML=s;
  }
  var b=$('#qdustSvg');
  if(b){
    var s2='';
    s2+='<rect x="188" y="26" width="22" height="96" rx="10" fill="#A9784B"/>';
    s2+='<path d="M120 118 L280 118 L300 210 L100 210 Z" fill="#C9A227" stroke="#8a6a12" stroke-width="3"/>';
    for(var d=0;d<12;d++)s2+='<line x1="'+(118+d*16)+'" y1="122" x2="'+(106+d*17)+'" y2="208" stroke="#8a6a12" stroke-width="2.5"/>';
    s2+=TX(200,246,'빗자루','#EDD3B4',26);
    for(var q=0;q<3;q++){var fx=150+q*46;
      s2+='<text x="'+fx+'" y="185" fill="#C4391B" font-size="34" font-weight="700" text-anchor="middle">+</text>'}
    for(var m=0;m<14;m++){var ang=m*0.9,r=90+(m%3)*34;
      s2+='<circle cx="'+(800+Math.cos(ang)*r)+'" cy="'+(140+Math.sin(ang)*r*0.8)+'" r="'+(7+m%3*3)+'" fill="#B9A38B"/>'}
    s2+=TX(800,246,'먼지','#C9B8A6',26);
    for(var n2=0;n2<3;n2++){var ddx=740+n2*52,ddy=112+n2*10;
      s2+='<text x="'+ddx+'" y="'+(ddy+14)+'" fill="#1A73E8" font-size="38" font-weight="700" text-anchor="middle">−</text>'}
    s2+=AR(660,170,360,170,'#C4391B',8)+TX(510,146,'전기력(인력)','#C4391B',26);
    b.innerHTML=s2;
  }
})();
}catch(e){console.warn(e)}

/* ---------- 표지 모션: 빗과 머리카락 ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var k=0;k<4;k++){var a=-.35+k*.2+.08*Math.sin(t*.4+k);c.save();c.translate(1560,-60);c.rotate(a);
    var lg=c.createLinearGradient(0,0,0,900);lg.addColorStop(0,'rgba(90,170,255,.14)');lg.addColorStop(1,'rgba(90,170,255,0)');
    c.fillStyle=lg;c.beginPath();c.moveTo(-26,0);c.lineTo(26,0);c.lineTo(120,900);c.lineTo(-120,900);c.fill();c.restore()}
  sparkles(c,W,H,t,50,'#8fd0ff',3);
  /* 빗 (크게, 비스듬히) */
  var CX=1450,CY=400,ANG=-0.34,LEN=520;
  comb(c,CX,CY,LEN,ANG);
  /* 빗살에 달라붙은 머리카락 */
  var n=24,ca=Math.cos(ANG),sa=Math.sin(ANG);
  for(var i=0;i<n;i++){
    var u=i/(n-1),lx=-LEN/2+26+u*(LEN-52),ly=74;
    var px=CX+lx*ca-ly*sa,py=CY+lx*sa+ly*ca;
    var sway=14*Math.sin(t*1.6+u*5);
    var tx=px-70-90*u+sway,ty=py+150+80*u;
    c.strokeStyle=i%3?'#2b1f15':'#3d2c1e';c.lineWidth=7-i%3*2;c.lineCap='round';
    c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px-30,py+90,tx,ty);c.stroke();
  }
  /* 빗에 모인 전하 · 머리카락 끝의 전하 */
  for(var q=0;q<6;q++){
    var lx2=-LEN/2+40+q*80,ly2=40;
    var qx=CX+lx2*ca-ly2*sa,qy=CY+lx2*sa+ly2*ca;
    c.globalAlpha=.55+.45*Math.sin(t*3+q);
    chg(c,qx,qy,13,-1,'#3FA9FF');
    c.globalAlpha=1;
  }
  for(var q2=0;q2<4;q2++){
    var lx3=-LEN/2+120+q2*100,ly3=150;
    var rx=CX+lx3*ca-ly3*sa-60,ry=CY+lx3*sa+ly3*ca+140;
    c.globalAlpha=.4+.3*Math.sin(t*2.4+q2);
    chg(c,rx,ry,12,1,'#FF6A3D');
    c.globalAlpha=1;
  }
  /* 불꽃 */
  for(var s2=0;s2<6;s2++){
    if(Math.sin(t*1.6+s2)>0.86){var sx=1080+34*s2,sy=560+22*s2;
      c.strokeStyle='rgba(255,214,10,.85)';c.lineWidth=4;c.beginPath();c.moveTo(sx-16,sy);c.lineTo(sx+10,sy+16);c.stroke()}
  }
  /* 바닥 그림자 */
  var sg=c.createLinearGradient(0,930,0,1010);sg.addColorStop(0,'rgba(0,0,0,.5)');sg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=sg;c.fillRect(1000,930,860,80);
};

/* ---------- 정리: 마찰 → 전자 이동 → 인력·척력 이 한 화면에서 순환 ---------- */
(function(){
  var cv=$('#endCv');if(!cv)return;
  var W=1680,H=520,c=hiDPI(cv,W,H),rf=0,run=false,t0=0;
  var CYCLE=15;
  function caption(txt,sub){
    c.fillStyle='rgba(255,255,255,.05)';c.beginPath();c.roundRect(40,16,1600,78,18);c.fill();
    label(c,txt,70,68,'#FFD60A',34,'left');
    if(sub)label(c,sub,70,128,'#a1a1a6',23,'left');
  }
  function stageA(c,t){          /* ① 마찰 */
    var rub=Math.sin(t*2.2),sh=46*rub;
    var furX=700+sh,strawX=1010;
    strawBar(c,strawX,340,470,30,0,'#E5483C',0);
    furPatch(c,furX,340,190,140,t);
    var cx=furX+80;
    for(var i=0;i<4;i++){var a=0.3+0.5*Math.abs(Math.sin(t*6+i));
      c.strokeStyle='rgba(255,214,10,'+a+')';c.lineWidth=5;
      c.beginPath();c.moveTo(cx-30+i*24,268);c.lineTo(cx-14+i*24,362);c.stroke()}
    label(c,'털가죽',furX,452,'#EDD3B4',28);label(c,'빨대',strawX,452,'#FFB0A6',28);
    for(var k=0;k<3;k++)chg(c,furX-30+k*30,320,12,1,'#FF6A3D');
    for(var k2=0;k2<3;k2++)chg(c,strawX-120+k2*46,340,12,-1,'#3FA9FF');
  }
  function stageB(c,t){          /* ② 전자 이동 */
    var furX=400,strawX=1080,cy=330;
    rr(c,furX-140,190,280,240,24,'rgba(139,98,57,.18)');
    c.strokeStyle='rgba(196,150,104,.7)';c.lineWidth=3;c.beginPath();c.roundRect(furX-140,190,280,240,24);c.stroke();
    rr(c,strawX-140,190,280,240,24,'rgba(229,72,60,.14)');
    c.strokeStyle='rgba(255,120,110,.7)';c.lineWidth=3;c.beginPath();c.roundRect(strawX-140,190,280,240,24);c.stroke();
    label(c,'털가죽',furX,466,'#EDD3B4',28);label(c,'빨대',strawX,466,'#FFB0A6',28);
    [furX,strawX].forEach(function(bx){
      for(var q=0;q<3;q++)chg(c,bx-46+q*46,cy-64,12,1,'#FF6A3D');
    });
    for(var q2=0;q2<3;q2++)chg(c,furX-46+q2*46,cy+54,12,-1,'#3FA9FF');
    for(var q3=0;q3<3;q3++)chg(c,strawX-46+q3*46,cy+54,12,-1,'#3FA9FF');
    var ph=(t%3)/3;
    for(var e=0;e<3;e++){
      var u=(ph+e*0.16)%1;
      if(u<0.02||u>0.98)continue;
      var x=furX+130+(strawX-130-(furX+130))*u,y=cy+8*e+30*Math.sin(Math.PI*u);
      dot(c,x,y,18,'rgba(63,169,255,.2)');chg(c,x,y,13,-1,'#3FA9FF');
    }
    arrow(c,furX+170,cy+104,strawX-180,cy+104,'rgba(63,169,255,.45)',4);
    label(c,'전자(−)만 이동',(furX+strawX)/2,cy+142,'#64D2FF',26);
    label(c,'(+)전기',furX,176,'#FF8A65',24);
    label(c,'(−)전기',strawX,176,'#64D2FF',24);
  }
  function stageC(c,t){          /* ③ 인력 / 척력 */
    var attract=t<2.5;
    var d=attract?(350-60*Math.min(1,t/2.2)):(300+90*Math.min(1,(t-2.5)/2.2));
    var x1=840-d/2,x2=840+d/2,cy=320;
    var rightSign=attract?1:-1;
    c.beginPath();c.arc(x1,cy,66,0,6.2832);c.fillStyle='rgba(63,169,255,.10)';c.fill();
    chg(c,x1,cy,66,-1,'#3FA9FF');
    c.beginPath();c.arc(x2,cy,66,0,6.2832);c.fillStyle=attract?'rgba(255,106,61,.10)':'rgba(63,169,255,.10)';c.fill();
    chg(c,x2,cy,66,rightSign,attract?'#FF6A3D':'#3FA9FF');
    if(attract){forceArrow(c,x1+84,cy,x1+158,cy,'인력');forceArrow(c,x2-84,cy,x2-158,cy,'인력')}
    else{forceArrow(c,x1-84,cy,x1-158,cy,'척력');forceArrow(c,x2+84,cy,x2+158,cy,'척력')}
    label(c,attract?'다른 전기 → 끌어당김':'같은 전기 → 밀어냄',840,cy+150,attract?'#FFD60A':'#64D2FF',30);
  }
  function frame(ts){
    if(!run)return;
    if(!t0)t0=ts;
    var t=(ts-t0)/1000,p=t%CYCLE,st=Math.floor(p/5),lt=p%5;
    c.clearRect(0,0,W,H);
    var bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0a0f16');bg.addColorStop(1,'#0d1420');c.fillStyle=bg;c.fillRect(0,0,W,H);
    for(var i=0;i<3;i++){
      c.fillStyle=(i===st)?'#FFD60A':'rgba(255,255,255,.14)';
      c.beginPath();c.arc(1541+i*40,58,13,0,6.2832);c.fill();
      if(i===st)label(c,String(i+1),1541+i*40,65,'#000',17);
    }
    c.save();
    c.globalAlpha=Math.max(0,Math.min(1,Math.min(lt,5-lt)/0.45));
    if(st===0){caption('① 마찰','서로 다른 두 물체를 문지르면 물체가 전기를 띤다 (대전)');stageA(c,lt)}
    else if(st===1){caption('② 전자(−)만 이동','전자를 잃으면 (+)전기, 얻으면 (−)전기 · 전체 전하량은 그대로');stageB(c,lt)}
    else{caption('③ 전기력','다른 종류의 전기는 인력, 같은 종류의 전기는 척력');stageC(c,lt)}
    c.restore();
    rf=requestAnimationFrame(frame);
  }
  reg('sc-end',{enter:function(){run=true;t0=0;rf=requestAnimationFrame(frame)},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();

runScenes();
