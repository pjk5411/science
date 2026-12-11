/* ============================================================
   전기 1차시 「마찰 전기」 · 장면 그림과 시뮬레이션
   - 빗과 머리카락(도입) · 빨대 실험(해 보기, 직접 드래그) · 원자 모형 · 전기력 그림
   - 표지(COVER)는 모션그래픽, 정리(sc-end)는 카드마다 canvas.endc 모션그래픽
   ============================================================ */

try{
/* 1. 도입 · 빗과 머리카락 (단순화한 두상 + 굵기가 줄어드는 머리카락 다발) */
(function(){
  var cv=$('#brushCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var phase=-1,charge=0,parts=[];
  var HX=340,HY=386,R=172;
  var NL=6,LK=[],msg=$('#brushMsg');
  function ease(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
  function combAt(u){var e=ease(u);return [652-e*30,320+e*212,1.34+e*0.24]}
  function cubic(p0,p1,p2,p3,s){var m=1-s,a=m*m*m,b=3*m*m*s,d=3*m*s*s,f=s*s*s;
    return [a*p0[0]+b*p1[0]+d*p2[0]+f*p3[0],a*p0[1]+b*p1[1]+d*p2[1]+f*p3[1]]}
  function cubicD(p0,p1,p2,p3,s){var m=1-s;
    return [3*m*m*(p1[0]-p0[0])+6*m*s*(p2[0]-p1[0])+3*s*s*(p3[0]-p2[0]),
            3*m*m*(p1[1]-p0[1])+6*m*s*(p2[1]-p1[1])+3*s*s*(p3[1]-p2[1])]}
  function lock(i,bend,cp){
    var u=i/(NL-1),th=-Math.PI*0.62+u*(Math.PI*0.54);
    var ax=HX+Math.cos(th)*R*0.985,ay=HY+Math.sin(th)*R*0.985;
    var c1=[ax+Math.cos(th)*34,ay+Math.sin(th)*34];
    var tx=HX+150+62*u,ty=HY-96+250*u;
    if(bend>0){
      var dx=cp[0]-tx,dy=cp[1]-ty,dl=Math.hypot(dx,dy)||1,reach=Math.max(0,1-dl/430);
      tx+=dx/dl*reach*bend*118;ty+=dy/dl*reach*bend*118;
    }
    return {A:[ax,ay],c1:c1,c2:[tx-96,ty-26],C:[tx,ty],u:u};
  }
  function shape(L,w0,w1){
    var n=18,left=[],right=[];
    for(var i=0;i<=n;i++){
      var s=i/n,p=cubic(L.A,L.c1,L.c2,L.C,s),d=cubicD(L.A,L.c1,L.c2,L.C,s);
      var dl=Math.hypot(d[0],d[1])||1,nx=-d[1]/dl,ny=d[0]/dl;
      var w=(w0+(w1-w0)*s)/2;
      left.push([p[0]+nx*w,p[1]+ny*w]);right.push([p[0]-nx*w,p[1]-ny*w]);
    }
    return [left,right];
  }
  function fillLock(L,w0,w1,fill,edge){
    var s=shape(L,w0,w1),l=s[0],r=s[1];
    c.beginPath();c.moveTo(l[0][0],l[0][1]);
    for(var i=1;i<l.length;i++)c.lineTo(l[i][0],l[i][1]);
    for(var j=r.length-1;j>=0;j--)c.lineTo(r[j][0],r[j][1]);
    c.closePath();c.fillStyle=fill;c.fill();
    if(edge){c.strokeStyle=edge;c.lineWidth=1.5;c.lineJoin='round';c.stroke()}
  }
  function combGeo(cx,cy,len,ang){
    c.save();c.translate(cx,cy);c.rotate(ang);
    c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=18;c.shadowOffsetY=6;
    var g=c.createLinearGradient(0,-22,0,22);
    g.addColorStop(0,'#f4f8fd');g.addColorStop(.42,'#d6e1ee');g.addColorStop(1,'#93a7bc');
    rr(c,-len/2,-22,len,44,17,g);
    c.shadowBlur=0;c.shadowOffsetY=0;
    c.strokeStyle='rgba(8,16,26,.45)';c.lineWidth=2;c.beginPath();c.roundRect(-len/2,-22,len,44,17);c.stroke();
    c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=2.6;c.beginPath();c.moveTo(-len/2+18,-12);c.lineTo(len/2-18,-12);c.stroke();
    var n=18,tw=(len-40)/n;
    for(var i=0;i<n;i++){
      var x=-len/2+20+i*tw;
      rr(c,x+tw*.14,20,tw*.5,50,6,'#c7d4e3');
      c.strokeStyle='rgba(8,16,26,.35)';c.lineWidth=1.2;c.beginPath();c.roundRect(x+tw*.14,20,tw*.5,50,6);c.stroke();
    }
    c.strokeStyle='rgba(63,169,255,.0)';c.restore();
  }
  function l2w(cx,cy,ang,lx,ly){var ca=Math.cos(ang),sa=Math.sin(ang);return [cx+lx*ca-ly*sa,cy+lx*sa+ly*ca]}
  function draw(){
    c.clearRect(0,0,W,H);
    var bg=c.createLinearGradient(0,0,W*.55,H);
    bg.addColorStop(0,'#08111b');bg.addColorStop(.55,'#0a1521');bg.addColorStop(1,'#0c1a28');
    c.fillStyle=bg;c.fillRect(0,0,W,H);
    var gl=c.createRadialGradient(300,120,20,300,120,620);
    gl.addColorStop(0,'rgba(80,150,220,.10)');gl.addColorStop(1,'rgba(80,150,220,0)');
    c.fillStyle=gl;c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.022)';c.lineWidth=1;
    for(var gx=0;gx<W;gx+=96){c.beginPath();c.moveTo(gx,0);c.lineTo(gx,H);c.stroke()}
    for(var gy=0;gy<H;gy+=96){c.beginPath();c.moveTo(0,gy);c.lineTo(W,gy);c.stroke()}
    /* 목 · 어깨 */
    var sg=c.createLinearGradient(0,500,0,780);
    sg.addColorStop(0,'#1b2836');sg.addColorStop(1,'#141e28');
    rr(c,118,542,444,252,102,sg);
    c.fillStyle='#1d2a38';c.beginPath();c.roundRect(HX-54,HY+104,108,124,34);c.fill();
    /* 두상 실루엣 */
    var hg=c.createLinearGradient(HX-R,HY-R,HX+R*.6,HY+R);
    hg.addColorStop(0,'#2b3d50');hg.addColorStop(.55,'#22323f');hg.addColorStop(1,'#17222c');
    c.beginPath();c.arc(HX,HY,R,0,6.2832);c.fillStyle=hg;c.fill();
    c.strokeStyle='rgba(150,192,238,.28)';c.lineWidth=2.6;c.stroke();
    /* 뒤통수를 덮는 머리카락 */
    c.save();c.beginPath();c.arc(HX,HY,R-1,0,6.2832);c.clip();
    var hc=c.createLinearGradient(HX-R,HY-R,HX+R,HY+R);
    hc.addColorStop(0,'#5b4531');hc.addColorStop(.55,'#45321f');hc.addColorStop(1,'#332416');
    c.beginPath();c.ellipse(HX-4,HY-26,R*1.16,R*1.12,0,0,6.2832);c.fillStyle=hc;c.fill();
    c.restore();
    c.beginPath();c.arc(HX,HY,R,Math.PI*0.08,Math.PI*0.92);c.strokeStyle='rgba(214,176,136,.35)';c.lineWidth=2.4;c.stroke();
    /* 머리카락 덩어리(아래) */
    var cp=combAt(phase<0?0:phase);
    var bend=phase<0?0:ease(Math.min(1,phase*1.2))*0.5;
    if(phase>=1)bend=0.5+0.5*Math.min(1,charge);
    for(var i0=0;i0<NL;i0++)LK[i0]=lock(i0,bend,cp);
    for(var im=0;im<NL;im++)fillLock(LK[im],64,26,'#2c2015',null);
    /* 가닥 */
    for(var k=0;k<NL;k++){
      var base=(k%2===0)?'#503a27':'#45311f';
      fillLock(LK[k],74,30,base,'rgba(168,132,98,.22)');
      dot(c,LK[k].C[0],LK[k].C[1],15,base);
    }
    /* 윤기 */
    var sheen=c.createRadialGradient(HX-30,HY-120,10,HX-10,HY-80,R*1.5);
    sheen.addColorStop(0,'rgba(255,226,190,.20)');sheen.addColorStop(1,'rgba(255,226,190,0)');
    c.save();c.beginPath();c.arc(HX,HY,R-1,0,6.2832);c.clip();c.fillStyle=sheen;c.fillRect(HX-R,HY-R,R*2,R*2);c.restore();
    /* 빗 */
    combGeo(cp[0],cp[1],250,cp[2]);
    /* 전자(−)가 머리카락 → 빗 */
    for(var p2=0;p2<parts.length;p2++){
      var q2=parts[p2],uu=(t-q2.t0)/0.62;
      if(uu<0||uu>1)continue;
      var x=q2.x0+(q2.x1-q2.x0)*uu,y=q2.y0+(q2.y1-q2.y0)*uu-52*Math.sin(Math.PI*uu);
      dot(c,x,y,11,'rgba(63,169,255,.16)');chg(c,x,y,9,-1,'#3FA9FF');
    }
    parts=parts.filter(function(q4){return t-q4.t0<0.64});
    /* 대전 표시 */
    if(charge>0.02){
      c.globalAlpha=Math.min(1,charge);
      for(var m=0;m<NL;m+=2){
        var pm=cubic(LK[m].A,LK[m].c1,LK[m].c2,LK[m].C,0.70);
        chg(c,pm[0],pm[1],10,1,'#FF6A3D');
      }
      for(var v=0;v<5;v++){var w2=l2w(cp[0],cp[1],cp[2],-92+v*46,2);chg(c,w2[0],w2[1],10,-1,'#3FA9FF')}
      c.globalAlpha=1;
      c.strokeStyle='rgba(63,169,255,'+(0.16+0.18*Math.sin(t*3))+')';c.lineWidth=1.8;c.setLineDash([4,7]);
      for(var v2=0;v2<5;v2++){var w3=l2w(cp[0],cp[1],cp[2],-80+v2*40,88);c.beginPath();c.moveTo(w3[0],w3[1]);c.lineTo(w3[0]-12,w3[1]-42);c.stroke()}
      c.setLineDash([]);
    }
    if(phase>=0&&phase<0.98&&Math.sin(t*22)>0.72){
      var sp=l2w(cp[0],cp[1],cp[2],10,84);
      c.strokeStyle='rgba(255,214,10,.9)';c.lineWidth=4;c.lineCap='round';
      c.beginPath();c.moveTo(sp[0]-14,sp[1]);c.lineTo(sp[0]+6,sp[1]+16);c.stroke();
      c.beginPath();c.moveTo(sp[0]+2,sp[1]-4);c.lineTo(sp[0]+18,sp[1]+10);c.stroke();
    }
    /* 이름표 */
    c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1.6;c.setLineDash([5,6]);
    c.beginPath();c.moveTo(206,214);c.lineTo(268,300);c.stroke();c.setLineDash([]);
    tag(c,'머리카락',158,196,'#E6C6A4',23);
    tag(c,'빗',cp[0]+96,cp[1]-24,'#CFE2F6',23);
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    if(phase>=0&&phase<1){
      var prev=phase;phase=Math.min(1,phase+dt/3.0);
      var cp0=combAt(phase);
      for(var k=Math.ceil(prev*22);k<Math.ceil(phase*22);k++){
        var L=LK[(k*4)%NL],pt=cubic(L.A,L.c1,L.c2,L.C,0.55+0.35*Math.random());
        parts.push({x0:pt[0],y0:pt[1],x1:cp0[0]-40+Math.random()*46,y1:cp0[1]+Math.random()*50,t0:t});
      }
      if(phase>=1)msg.textContent='빗에 (−)전자가 모였어요. 빗과 머리카락이 서로 끌어당겨요.';
    }
    if(phase>=1)charge=Math.min(1,charge+dt*1.2);
    draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  $('#brushGo').addEventListener('click',function(){
    phase=0;charge=0;parts=[];
    msg.textContent='빗이 머리카락 사이를 지나가며 전자를 가져가요…';
    go();
  });
  $('#brushRe').addEventListener('click',function(){
    phase=-1;charge=0;parts=[];
    msg.textContent='빗기 전에는 빗과 머리카락이 모두 전기적으로 중성이에요. 「빗으로 머리 빗기」를 눌러 보세요.';
    draw();
  });
  reg('sc-brush',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 1. 해 보기 · 빨대와 털가죽 — 손가락으로 직접 끄는 실시간 물리 */
(function(){
  var cv=$('#strawCv');if(!cv)return;
  var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var CX=470,CY=390,HL=280,TH=26;
  var theta=0,om=0;
  var redChg=0,furChg=0,blueChg=0;
  var fur={x:920,y:606,drag:false},blue={x:1024,y:236,drag:false};
  var lastFur={x:920,y:606},lastBlue={x:1024,y:236};
  var sparks=[],info=null,msg=$('#strawMsg');
  cv.style.touchAction='none';
  function say(s){if(msg.textContent!==s)msg.textContent=s}
  function endP(sign){return [CX+Math.cos(theta)*HL*sign,CY+Math.sin(theta)*HL*sign]}
  function redDist(x,y){
    var ux=Math.cos(theta),uy=Math.sin(theta),rx=x-CX,ry=y-CY;
    var proj=rx*ux+ry*uy, perp=Math.abs(-rx*uy+ry*ux);
    if(Math.abs(proj)>HL){
      var sgn=proj>0?1:-1,ex=CX+ux*HL*sgn,ey=CY+uy*HL*sgn;
      return Math.hypot(x-ex,y-ey);
    }
    return perp;
  }
  function blueDist(x,y){
    if(Math.abs(x-blue.x)>170)return 999;
    return Math.abs(y-blue.y)>170?999:Math.abs(x-blue.x);
  }
  function hitFur(x,y){return Math.abs(x-fur.x)<90&&Math.abs(y-fur.y)<76}
  function hitBlue(x,y){return Math.abs(x-blue.x)<38&&Math.abs(y-blue.y)<172}
  function toCv(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
  function physics(dt){
    var ux0=Math.cos(theta),uy0=Math.sin(theta),torque=0,best=null,Tmax=0;
    [{x:fur.x,y:fur.y,q:furChg,attract:true,name:'털가죽은 (+)전기'},
     {x:blue.x,y:blue.y,q:blueChg,attract:false,name:'파란 빨대는 (−)전기'}].forEach(function(o){
      if(o.q<=0.12||redChg<=0.05)return;
      var rx=o.x-CX,ry=o.y-CY;
      var proj=Math.max(-HL,Math.min(HL,rx*ux0+ry*uy0));
      var P=[CX+ux0*proj,CY+uy0*proj];
      var d=Math.hypot(o.x-P[0],o.y-P[1]);
      if(d>520)return;
      var dd=Math.max(70,d);
      var F=5.0e6*redChg*o.q/(dd*dd);
      var gx=(o.x-P[0])/dd,gy=(o.y-P[1])/dd;
      var fx=o.attract?gx:-gx, fy=o.attract?gy:-gy;
      var tq=(P[0]-CX)*fy-(P[1]-CY)*fx;
      torque+=tq*F;
      if(Math.abs(tq*F)>Tmax){Tmax=Math.abs(tq*F);best={P:P,fx:fx,fy:fy,F:F,attract:o.attract,name:o.name}}
    });
    var I=HL*HL/3;
    om+=(torque/I)*0.95*dt;
    om-=om*2.5*dt;
    theta+=om*dt;
    if(theta>1.02){theta=1.02;if(om>0)om=-om*0.18}
    if(theta<-1.02){theta=-1.02;if(om<0)om=-om*0.18}
    if(Math.abs(om)<0.004&&Math.abs(theta)<0.004){om=0;theta=0}
    return best;
  }
  function draw(){
    c.clearRect(0,0,W,H);
    var g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.028)';c.lineWidth=1;
    for(var i=0;i<7;i++){c.beginPath();c.moveTo(0,90+i*96);c.lineTo(W,90+i*96);c.stroke()}
    for(var j=0;j<12;j++){c.beginPath();c.moveTo(60+j*96,0);c.lineTo(60+j*96,H);c.stroke()}
    /* 통 · 빨대 */
    cupTop(c,CX,CY,128);
    strawBar(c,CX,CY,HL*2,TH,theta,'#E5483C',redChg>0.35?30:0);
    dot(c,CX,CY,6,'rgba(255,255,255,.75)');
    label(c,'플라스틱 통',CX,CY+168,'#8FB4D6',23);
    /* 빨대 위 (−)전하 */
    if(redChg>0.03){
      c.globalAlpha=Math.min(1,redChg*1.2);
      for(var k=1;k<=7;k++){
        var u=k/8,x=CX+Math.cos(theta)*HL*(u*2-1),y=CY+Math.sin(theta)*HL*(u*2-1);
        chg(c,x,y,11,-1,'#3FA9FF');
      }
      c.globalAlpha=1;
    }
    /* 양쪽 끝 강조 */
    [1,-1].forEach(function(sg){
      var E=endP(sg);
      c.strokeStyle='rgba(255,214,10,'+(0.20+(info&&info.attract?0.35:0))+')';c.lineWidth=3;
      c.beginPath();c.arc(E[0],E[1],26,0,6.2832);c.stroke();
    });
    /* 털가죽 */
    c.save();
    furPatch(c,fur.x,fur.y,168,128,t);
    if(furChg>0.05){
      c.globalAlpha=Math.min(1,furChg*1.3);
      for(var f=0;f<4;f++)chg(c,fur.x-42+f*28,fur.y-2,11,1,'#FF6A3D');
      c.globalAlpha=1;
    }
    c.restore();
    label(c,'털가죽',fur.x,fur.y+96,'#EDD3B4',25);
    /* 파란 빨대 */
    c.save();
    strawBar(c,blue.x,blue.y,300,22,Math.PI/2,'#2E6BE6',blueChg>0.35?24:0);
    if(blueChg>0.05){
      c.globalAlpha=Math.min(1,blueChg*1.3);
      for(var b=0;b<3;b++)chg(c,blue.x,blue.y-58+b*58,10,-1,'#3FA9FF');
      c.globalAlpha=1;
    }
    c.restore();
    label(c,'파란 빨대',Math.min(blue.x,W-80),blue.y+182,'#9FC4FF',25);
    /* 손가락으로 끌기 안내 */
    if(redChg<0.05&&!fur.drag){
      var pu=0.5+0.5*Math.sin(t*2.2);
      c.strokeStyle='rgba(255,214,10,'+(0.18+0.3*pu)+')';c.lineWidth=3;c.setLineDash([7,8]);
      c.beginPath();c.arc(fur.x,fur.y,104+8*pu,0,6.2832);c.stroke();c.setLineDash([]);
      label(c,'끌어서 빨대를 문질러요',fur.x,fur.y-118,'#FFD60A',22);
    }
    /* 문지른 자리 불꽃 */
    sparks.forEach(function(s){var a=Math.max(0,1-(t-s.t0)/0.34);if(a<=0)return;
      c.strokeStyle='rgba(255,214,10,'+a+')';c.lineWidth=3.4;c.lineCap='round';
      c.beginPath();c.moveTo(s.x-13,s.y);c.lineTo(s.x+8,s.y+15);c.stroke()});
    sparks=sparks.filter(function(s){return t-s.t0<0.36});
    /* 전기력 화살표 */
    if(info){
      var E2=info.P,L=Math.max(42,Math.min(158,info.F/230*124));
      var x1=E2[0]+info.fx*26,y1=E2[1]+info.fy*26,x2=E2[0]+info.fx*(26+L),y2=E2[1]+info.fy*(26+L);
      arrow(c,x1,y1,x2,y2,'#FFD60A',9);
      tag(c,info.attract?'인력':'척력',(x1+x2)/2+info.fx*44,(y1+y2)/2+info.fy*44,'#FFD60A',25);
      tag(c,info.attract?'다른 전기 → 끌어당김':'같은 전기 → 밀어냄',CX,CY+232,info.attract?'#FFD60A':'#64D2FF',24);
    }
    /* 대전 게이지 */
    function meter(x,title,v,col){
      rr(c,x,14,196,46,14,'rgba(255,255,255,.06)');
      label(c,title,x+12,33,col,16,'left');
      label(c,Math.round(v*100)+'%',x+184,33,col,16,'right');
      rr(c,x+12,39,172,7,3.5,'rgba(255,255,255,.12)');
      if(v>0)rr(c,x+12,39,Math.max(3,172*v),7,3.5,col);
    }
    meter(16,'털가죽 (+)',furChg,'#FF8A65');
    meter(226,'빨간 빨대 (−)',redChg,'#64D2FF');
    meter(436,'파란 빨대 (−)',blueChg,'#64D2FF');
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    /* 끌어서 문지르기 */
    if(fur.drag){
      var mv=Math.hypot(fur.x-lastFur.x,fur.y-lastFur.y);
      if(mv>0.6){
        if(redDist(fur.x,fur.y)<TH/2+44&&redChg<1){
          redChg=Math.min(1,redChg+mv*0.0019);
          furChg=Math.max(furChg,redChg);
          sparks.push({x:fur.x+8,y:fur.y-6,t0:t});
        }else if(blueDist(fur.x,fur.y)<76&&blueChg<1){
          blueChg=Math.min(1,blueChg+mv*0.0019);
          furChg=Math.max(furChg,blueChg);
          sparks.push({x:fur.x+8,y:fur.y-6,t0:t});
        }
      }
    }
    lastFur.x=fur.x;lastFur.y=fur.y;
    info=physics(dt);
    /* 안내 문구 */
    if(redChg<0.04)say('빨간 빨대를 털가죽으로 여러 번 문질러요. 털가죽을 끌어서 빨대 위를 왔다 갔다 해 보세요.');
    else if(fur.drag&&redChg<1&&redDist(fur.x,fur.y)<TH/2+44)say('문지르는 중… 문지를수록 전자가 털가죽에서 빨대로 옮겨 가요. (빨간 빨대 '+Math.round(redChg*100)+'%)');
    else if(info)say(info.name+' → 빨대가 '+(info.attract?'끌려와요':'밀려나요')+'. 가까이 댈수록 전기력이 세져요.');
    else if(redChg>0.04&&blueChg<0.04)say('빨대가 (−)전기로 대전됐어요. 털가죽을 빨대의 양쪽 끝에 가까이 대 보세요. 파란 빨대도 털가죽으로 문질러 대전시켜 봐요.');
    else if(blueChg>0.04)say('문지른 파란 빨대(같은 전기)를 빨간 빨대 끝에 가까이 대면 밀려나요 = 척력.');
    draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  cv.addEventListener('pointerdown',function(e){
    var p=toCv(e);
    if(hitFur(p.x,p.y)){fur.drag=true;cv.setPointerCapture(e.pointerId);e.preventDefault()}
    else if(hitBlue(p.x,p.y)){blue.drag=true;cv.setPointerCapture(e.pointerId);e.preventDefault()}
    else return;
    go();
  });
  cv.addEventListener('pointermove',function(e){
    var p=toCv(e);
    if(fur.drag){fur.x=Math.max(96,Math.min(W-96,p.x));fur.y=Math.max(120,Math.min(H-70,p.y))}
    if(blue.drag){blue.x=Math.max(90,Math.min(W-60,p.x));blue.y=Math.max(120,Math.min(H-96,p.y))}
  });
  function up(){fur.drag=false;blue.drag=false}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#strawRe').addEventListener('click',function(){
    redChg=furChg=blueChg=0;theta=0;om=0;info=null;sparks=[];fur.drag=blue.drag=false;
    fur.x=lastFur.x=920;fur.y=lastFur.y=606;blue.x=lastBlue.x=1024;blue.y=lastBlue.y=236;
    say('빨대를 먼저 털가죽으로 여러 번 문질러요.');go();
  });
  reg('sc-sim',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  go();
})();
}catch(e){console.warn(e)}

try{
/* 1. 원자 모형 · 손으로 끌어서 마찰하기 (원자핵 고정, 전자만 이동) */
(function(){
  var cv=$('#atomCv');if(!cv)return;
  var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var AYS=[222,372,522],LX0=280,RX0=840,HALF=165,BTOP=96,BBOT=620,ORB=62;
  var BASE=[-1.15,0.62,2.42];
  var MINSEP=260,NEAR=362,NEED=180;
  var fur={x:LX0,drag:false},straw={x:RX0,drag:false};
  var rub=0,gone=[null,null,null],fly=[],sparks=[],auto=null,msg=$('#atomMsg');
  function say(s){if(msg&&msg.textContent!==s)msg.textContent=s}
  function ease(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
  cv.style.touchAction='none';
  function orbit(x,y,ang){return [x+Math.cos(ang)*ORB,y+Math.sin(ang)*ORB]}
  function ePos(x,y,k,tt){return orbit(x,y,BASE[k]+tt*0.42)}
  function goneN(){var n=0;for(var i=0;i<3;i++)if(gone[i])n++;return n}
  function flyOf(i){for(var j=0;j<fly.length;j++)if(fly[j].i===i)return fly[j];return null}
  function nucleus(x,y){
    c.strokeStyle='rgba(255,106,61,.85)';c.lineWidth=2.4;c.setLineDash([5,5]);
    c.beginPath();c.arc(x,y,28,0,6.2832);c.stroke();c.setLineDash([]);
    c.fillStyle='rgba(255,106,61,.10)';c.beginPath();c.arc(x,y,28,0,6.2832);c.fill();
    chg(c,x,y-13,7,1,'#FF6A3D');chg(c,x-12,y+8,7,1,'#FF6A3D');chg(c,x+12,y+8,7,1,'#FF6A3D');
  }
  function boxShape(x,label2,col,fill,active){
    rr(c,x-HALF,BTOP,HALF*2,BBOT-BTOP,26,fill);
    c.strokeStyle=col;c.lineWidth=active?4:3;
    if(active)c.setLineDash([10,8]);
    c.beginPath();c.roundRect(x-HALF,BTOP,HALF*2,BBOT-BTOP,26);c.stroke();c.setLineDash([]);
    label(c,label2,x,64,'#DCE6F2',30);
  }
  function counter(x,plus,minus,total){
    var tt=total===0?'0':(total>0?'+':'−')+Math.abs(total);
    rr(c,x-130,636,260,50,24,'rgba(255,255,255,.06)');
    label(c,'(+) '+plus+' · (−) '+minus,x-56,668,'#E9F1FA',21);
    label(c,'= '+tt,x+88,668,total>0?'#FF8A65':total<0?'#64D2FF':'#a1a1a6',23);
  }
  function spark(x,y,n){
    for(var i=0;i<n;i++)sparks.push({x:x+(Math.random()-.5)*36,y:y+(Math.random()-.5)*120,
      vx:(Math.random()-.5)*120,vy:(Math.random()-.5)*120,t0:t});
  }
  function bolt(x,y,h){
    var a=0.3+0.4*Math.abs(Math.sin(t*12+y*0.01));
    c.save();
    c.globalAlpha=a*0.16;c.fillStyle='#FFD60A';
    c.beginPath();c.ellipse(x,y,22,h*0.52,0,0,6.2832);c.fill();
    c.globalAlpha=1;
    c.strokeStyle='rgba(255,214,10,'+a+')';c.lineWidth=3.4;c.lineCap='round';c.lineJoin='round';
    c.beginPath();c.moveTo(x,y-h/2);c.lineTo(x+8,y-h*0.18);c.lineTo(x-7,y+h*0.06);c.lineTo(x+6,y+h/2);c.stroke();
    c.restore();
  }
  function draw(){
    c.clearRect(0,0,W,H);
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1520');g.addColorStop(1,'#09101a');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    var sep=straw.x-fur.x,near=sep<=NEAR;
    boxShape(fur.x,'털가죽','rgba(196,150,104,.55)','rgba(139,98,57,.14)',fur.drag);
    boxShape(straw.x,'플라스틱 빨대','rgba(255,120,110,.5)','rgba(229,72,60,.10)',straw.drag);
    var n=goneN();
    /* 왼쪽 원자 */
    AYS.forEach(function(y,i){
      c.strokeStyle='rgba(140,190,240,.14)';c.lineWidth=2;c.setLineDash([5,8]);
      c.beginPath();c.arc(fur.x,y,ORB,0,6.2832);c.stroke();c.setLineDash([]);
      nucleus(fur.x,y);
      for(var k=0;k<3;k++){
        if(k===1&&gone[i])continue;
        var p=ePos(fur.x,y,k,t);chg(c,p[0],p[1],9,-1,'#3FA9FF');
      }
      if(gone[i]){
        c.strokeStyle='rgba(63,169,255,.55)';c.lineWidth=2;c.setLineDash([4,4]);
        c.beginPath();c.arc(gone[i][0],gone[i][1],11,0,6.2832);c.stroke();c.setLineDash([]);
        c.fillStyle='rgba(63,169,255,.06)';c.beginPath();c.arc(gone[i][0],gone[i][1],11,0,6.2832);c.fill();
      }
    });
    /* 오른쪽 원자 */
    AYS.forEach(function(y,i){
      c.strokeStyle='rgba(140,190,240,.14)';c.lineWidth=2;c.setLineDash([5,8]);
      c.beginPath();c.arc(straw.x,y,ORB,0,6.2832);c.stroke();c.setLineDash([]);
      nucleus(straw.x,y);
      for(var k=0;k<3;k++){var p=ePos(straw.x,y,k,t);chg(c,p[0],p[1],9,-1,'#3FA9FF')}
      var f=flyOf(i);
      if(f&&f.p>=1){
        var q=orbit(straw.x,y,-2.2+(t-f.tArr)*0.42);
        chg(c,q[0],q[1],9,-1,'#3FA9FF');
        c.strokeStyle='rgba(63,169,255,.3)';c.lineWidth=2;
        c.beginPath();c.arc(q[0],q[1],15,0,6.2832);c.stroke();
      }
    });
    /* 이동 중인 전자 */
    fly.forEach(function(f){
      if(f.p<=0||f.p>=1)return;
      var p=f.p,x=f.x0+(f.x1-f.x0)*p,y=f.y0+(f.y1-f.y0)*p-96*Math.sin(Math.PI*p);
      c.strokeStyle='rgba(63,169,255,.3)';c.lineWidth=3;c.setLineDash([3,7]);
      c.beginPath();c.moveTo(f.x0,f.y0);
      c.quadraticCurveTo((f.x0+f.x1)/2,(f.y0+f.y1)/2-96,f.x1,f.y1);c.stroke();c.setLineDash([]);
      dot(c,x,y,20,'rgba(63,169,255,.16)');chg(c,x,y,10,-1,'#3FA9FF');
    });
    /* 문지른 자리 불꽃 */
    sparks.forEach(function(s){
      var a=Math.max(0,1-(t-s.t0)/0.55);if(a<=0)return;
      var x=s.x+s.vx*(t-s.t0),y=s.y+s.vy*(t-s.t0);
      c.strokeStyle='rgba(255,214,10,'+a+')';c.lineWidth=3;c.lineCap='round';
      c.beginPath();c.moveTo(x-5,y-7);c.lineTo(x+3,y+5);c.stroke();
    });
    if(near){
      var mx=(fur.x+HALF+straw.x-HALF)/2;
      bolt(mx,300,96);bolt(mx,500,96);
    }
    /* 개수 · 합계 */
    counter(fur.x,9,9-n,n);
    counter(straw.x,9,9+n,-n);
    rr(c,388,700,344,46,23,'rgba(255,214,10,.10)');
    c.strokeStyle='rgba(255,214,10,.45)';c.lineWidth=2;c.beginPath();c.roundRect(388,700,344,46,23);c.stroke();
    label(c,'전체 전하량 합계 = 0',560,730,'#FFD60A',24);
    if(n>0){
      tag(c,'(+)전기',fur.x,126,'#FF8A65',23);
      tag(c,'(−)전기',straw.x,126,'#64D2FF',23);
    }
    /* 끌어서 문지르라는 안내 */
    if(n===0&&!fur.drag&&!straw.drag){
      var pu=0.5+0.5*Math.sin(t*2.2);
      c.strokeStyle='rgba(255,214,10,'+(0.10+0.18*pu)+')';c.lineWidth=2.5;c.setLineDash([8,10]);
      c.beginPath();c.roundRect(fur.x-HALF-10,BTOP-10,HALF*2+20,BBOT-BTOP+20,34);c.stroke();
      c.beginPath();c.roundRect(straw.x-HALF-10,BTOP-10,HALF*2+20,BBOT-BTOP+20,34);c.stroke();c.setLineDash([]);
      var gx0=fur.x+HALF+14,gx1=straw.x-HALF-14,mg=(gx0+gx1)/2;
      if(gx1-gx0>140){
        arrow(c,mg-12,360,gx0+4,360,'#FFD60A',6);
        arrow(c,mg+12,360,gx1-4,360,'#FFD60A',6);
        label(c,'끌어서 서로 비벼요',mg,330,'#FFD60A',22);
      }
    }
  }
  function rubMove(dx){
    var sep=straw.x-fur.x;
    if(sep>NEAR||gone[2])return;
    if(dx<=0.6)return;
    rub+=Math.min(70,dx);
    var n=goneN();
    if(rub>=NEED*(n+1))transfer();
    else if(Math.random()<0.28)spark((fur.x+straw.x)/2,240+Math.random()*300,1);
  }
  function transfer(){
    var i=-1;
    for(var j=0;j<3;j++)if(!gone[j]){i=j;break}
    if(i<0)return;
    var y=AYS[i],p=ePos(fur.x,y,1,t),tg=orbit(straw.x,y,-2.2);
    gone[i]=[p[0],p[1]];
    fly.push({i:i,p:0,x0:p[0],y0:p[1],x1:tg[0],y1:tg[1],tArr:0});
    spark((fur.x+straw.x)/2,y,5);
    say('문지르는 중… 전자가 털가죽에서 빨대로 1개 옮겨 갔어요. ('+goneN()+'/3)');
  }
  function guide(){
    var sep=straw.x-fur.x,n=goneN();
    if(sep>NEAR){
      if(n>0)say('털가죽 (+)9 · (−)'+(9-n)+' = +'+n+', 빨대 (+)9 · (−)'+(9+n)+' = −'+n+' — 떼어 놓아도 대전된 상태가 그대로 유지돼요.');
      else say('털가죽이나 빨대를 손으로 끌어 서로 비벼 보세요. 마찰 전에는 (+)전하 9개, (−)전하 9개로 중성이에요.');
      return;
    }
    if(n>=3)say('전자 3개가 모두 빨대로 옮겨 갔어요. 이제 두 물체를 떼어 놓아 보세요.');
    else say('문지르는 중… 문지를수록 전자가 털가죽에서 빨대로 하나씩 옮겨 가요. ('+n+'/3)');
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    if(auto){
      var at=t-auto.t0,sxp;
      if(at<0.5)sxp=auto.sx0+(auto.target-auto.sx0)*ease(at/0.5);
      else if(at<2.7)sxp=auto.target+Math.sin((at-0.5)/2.2*Math.PI*6)*56;
      else if(at<3.3)sxp=auto.target+(auto.sx0-auto.target)*ease((at-2.7)/0.6);
      else{sxp=auto.sx0;auto=null}
      var dx=Math.abs(sxp-straw.x);
      straw.x=Math.max(fur.x+MINSEP,Math.min(W-168,sxp));
      if(at<2.9)rubMove(dx);
    }
    fly.forEach(function(f){if(f.p<1){f.p=Math.min(1,f.p+dt/0.75);if(f.p>=1)f.tArr=t}});
    sparks=sparks.filter(function(s){return t-s.t0<0.56});
    guide();
    draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  function toCv(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
  cv.addEventListener('pointerdown',function(e){
    var p=toCv(e);if(p.y<BTOP-16||p.y>BBOT+16)return;
    var dL=Math.abs(p.x-fur.x),dR=Math.abs(p.x-straw.x),w=null;
    if(dL<=HALF&&dR<=HALF)w=dL<dR?'fur':'straw';
    else if(dL<=HALF)w='fur';
    else if(dR<=HALF)w='straw';
    if(!w)return;
    auto=null;
    if(w==='fur')fur.drag=true;else straw.drag=true;
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
    e.preventDefault();go();
  });
  cv.addEventListener('pointermove',function(e){
    var p=toCv(e);
    if(fur.drag){
      var nx=Math.max(168,Math.min(straw.x-MINSEP,p.x));
      rubMove(Math.abs(nx-fur.x));fur.x=nx;
    }else if(straw.drag){
      var nx2=Math.min(W-168,Math.max(fur.x+MINSEP,p.x));
      rubMove(Math.abs(nx2-straw.x));straw.x=nx2;
    }
  });
  function up(){fur.drag=false;straw.drag=false}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#atomRub').addEventListener('click',function(){
    if(auto)return;
    if(gone[2]){say('전자 3개가 모두 빨대로 옮겨 갔어요. 「처음으로」를 누르면 중성 상태로 돌아가요.');return}
    auto={t0:t,sx0:straw.x,fx0:fur.x,target:fur.x+284};
    go();
  });
  $('#atomRe').addEventListener('click',function(){
    fur.x=LX0;straw.x=RX0;fur.drag=straw.drag=false;
    rub=0;gone=[null,null,null];fly=[];sparks=[];auto=null;
    say('마찰 전에는 (+)전하와 (−)전하의 수가 같아 전기적으로 중성이에요. 털가죽이나 빨대를 손으로 끌어 비벼 보세요.');
    go();
  });
  reg('sc-atom',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  go();
})();



}catch(e){console.warn(e)}

try{
/* 9. 낱말 정리 · 인력 / 척력이 살아 움직이는 모션 (canvas) */
(function(){
  var cv=$('#defCv');if(!cv)return;
  var W=1060,H=360,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var R=46,CY=162;
  function panel(x,title){
    rr(c,x+2,2,516,H-8,22,'rgba(0,0,0,.035)');
    c.strokeStyle='rgba(0,0,0,.13)';c.lineWidth=2;c.beginPath();c.roundRect(x+2,2,516,H-8,22);c.stroke();
    label(c,title,x+260,52,'#3a3a3c',29);
  }
  function ball(x,y,s){
    var pos=s>0,col=pos?'#FF6A3D':'#2E6BE6';
    c.shadowColor=pos?'rgba(255,106,61,.26)':'rgba(46,107,230,.26)';c.shadowBlur=20;
    c.beginPath();c.arc(x,y,R,0,6.2832);c.fillStyle=pos?'#FFE3D9':'#DAE7FF';c.fill();c.shadowBlur=0;
    c.strokeStyle=col;c.lineWidth=5;c.stroke();
    c.strokeStyle=col;c.lineWidth=9;c.lineCap='round';
    c.beginPath();c.moveTo(x-26,y);c.lineTo(x+26,y);c.stroke();
    if(pos){c.beginPath();c.moveTo(x,y-26);c.lineTo(x,y+26);c.stroke()}
  }
  function draw(){
    c.clearRect(0,0,W,H);
    var u=0.5-0.5*Math.cos(t*Math.PI*2/3.6),v=0.5-0.5*Math.cos(t*Math.PI*2/3.6+Math.PI);
    /* 왼쪽 · 인력 */
    panel(0,'다른 종류의 전기');
    var cx1=260,dA=266-70*u,ax=cx1-dA/2,bx=cx1+dA/2;
    ball(ax,CY,-1);ball(bx,CY,1);
    var gapA=dA-2*R,lenA=Math.max(24,gapA/2-16);
    arrow(c,ax+R+8,CY,ax+R+8+lenA,CY,'#C4391B',8);
    arrow(c,bx-R-8,CY,bx-R-8-lenA,CY,'#C4391B',8);
    label(c,'인력 · 서로 끌어당김',cx1,322,'#C4391B',29);
    /* 오른쪽 · 척력 */
    panel(540,'같은 종류의 전기');
    var cx2=800,dB=200+66*v,lx=cx2-dB/2,rx=cx2+dB/2;
    ball(lx,CY,-1);ball(rx,CY,-1);
    var gapB=dB-2*R,lenB=Math.max(24,gapB/2-16);
    arrow(c,cx2-13,CY,cx2-13-lenB,CY,'#1A66D9',8);
    arrow(c,cx2+13,CY,cx2+13+lenB,CY,'#1A66D9',8);
    label(c,'척력 · 서로 밀어냄',cx2,322,'#1A66D9',29);
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  reg('sc-def',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  draw();go();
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
    var st=document.getElementById('dustHintStyle');
    if(!st){
      st=document.createElement('style');st.id='dustHintStyle';
      st.textContent='#sc-q-dust .dh{opacity:0;transition:opacity .55s ease,transform .55s cubic-bezier(.2,.8,.2,1)}'+
        '#sc-q-dust.show-ans .dh{opacity:1;transform:none}';
      document.head.appendChild(st);
    }
    function mark(x,y,sign){
      var col=sign>0?'#C4391B':'#1A73E8';
      var o='<circle cx="'+x+'" cy="'+y+'" r="19" fill="rgba(255,255,255,.82)" stroke="'+col+'" stroke-width="3.5"/>'+
        '<line x1="'+(x-9)+'" y1="'+y+'" x2="'+(x+9)+'" y2="'+y+'" stroke="'+col+'" stroke-width="4.5" stroke-linecap="round"/>';
      if(sign>0)o+='<line x1="'+x+'" y1="'+(y-9)+'" x2="'+x+'" y2="'+(y+9)+'" stroke="'+col+'" stroke-width="4.5" stroke-linecap="round"/>';
      return o;
    }
    var s2='';
    /* 빗자루 — 문제를 풀 때는 아무 표시 없는 깨끗한 그림 */
    s2+='<defs><clipPath id="dustBrushClip"><path d="M120 118 L280 118 L300 210 L100 210 Z"/></clipPath></defs>';
    s2+='<rect x="188" y="26" width="22" height="96" rx="10" fill="#A9784B"/>';
    s2+='<path d="M120 118 L280 118 L300 210 L100 210 Z" fill="#C9A227" stroke="#8a6a12" stroke-width="3"/>';
    s2+='<g clip-path="url(#dustBrushClip)">';
    for(var d=0;d<14;d++)s2+='<line x1="'+(112+d*15)+'" y1="118" x2="'+(100+d*16)+'" y2="212" stroke="#8a6a12" stroke-width="2.5"/>';
    s2+='</g>';
    s2+=TX(200,246,'빗자루','#EDD3B4',26);
    /* 먼지 입자 */
    for(var m=0;m<14;m++){var ang=m*0.9,r=90+(m%3)*34;
      s2+='<circle cx="'+(800+Math.cos(ang)*r)+'" cy="'+(140+Math.sin(ang)*r*0.8)+'" r="'+(7+m%3*3)+'" fill="#B9A38B"/>'}
    s2+=TX(800,246,'먼지','#C9B8A6',26);
    /* ↓ 정답 보기를 눌렀을 때만 나타나는 힌트 */
    s2+='<g class="dh" opacity="0" style="transition-delay:.02s">';
    s2+=mark(150,180,1)+mark(200,180,1)+mark(250,180,1);
    s2+='</g>';
    s2+='<g class="dh" opacity="0" style="transition-delay:.14s">';
    s2+=mark(752,150,-1)+mark(806,120,-1)+mark(856,156,-1);
    s2+='</g>';
    s2+='<g class="dh" opacity="0" style="transition-delay:.26s">'+AR(660,176,368,176,'#C4391B',8)+TX(514,150,'전기력(인력)','#C4391B',26)+'</g>';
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

/* ---------- 정리: 카드마다 도는 모션그래픽 (496×300) ---------- */
(function(){
  function bge(c,W,H){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c141d');g.addColorStop(1,'#0a1018');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.04)';c.lineWidth=1;
    for(var x=0;x<W;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}
    for(var y=0;y<H;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  }
  /* ① 마찰 — 문지르면 지직! 스파크 */
  var A=function(c,W,H,t){
    bge(c,W,H);
    var cy=150,rub=Math.sin(t*2.4)*26;
    var fx=140+rub;
    strawBar(c,312,cy,272,24,0,'#E5483C',0);
    furPatch(c,fx,cy,132,104,t);
    label(c,'털가죽',fx,238,'#EDD3B4',22);
    label(c,'빨대',312,238,'#FFB0A6',22);
    /* 지직! 번개 */
    var bx=fx+70,flick=0.55+0.45*Math.abs(Math.sin(t*11));
    c.save();
    c.globalAlpha=.13*flick;c.fillStyle='#FFD60A';
    c.beginPath();c.ellipse(bx,cy,32,56,0,0,6.2832);c.fill();
    c.globalAlpha=1;
    c.shadowColor='rgba(255,214,10,.85)';c.shadowBlur=16;
    c.strokeStyle='rgba(255,214,10,'+(0.55+0.45*flick)+')';c.lineWidth=5.5;c.lineJoin='round';c.lineCap='round';
    c.beginPath();c.moveTo(bx-6,cy-46);c.lineTo(bx+8,cy-22);c.lineTo(bx-8,cy-2);
    c.lineTo(bx+8,cy+20);c.lineTo(bx-5,cy+46);c.stroke();
    c.shadowBlur=0;c.strokeStyle='rgba(255,250,220,'+(0.5+0.5*flick)+')';c.lineWidth=2;
    c.beginPath();c.moveTo(bx-6,cy-46);c.lineTo(bx+8,cy-22);c.lineTo(bx-8,cy-2);
    c.lineTo(bx+8,cy+20);c.lineTo(bx-5,cy+46);c.stroke();
    /* 튀는 불똥 */
    for(var s=0;s<6;s++){
      var a=t*9+s*1.7,r2=32+34*Math.abs(Math.sin(t*3+s));
      c.globalAlpha=.35+.5*Math.abs(Math.sin(t*6+s));c.fillStyle='#FFE066';
      c.beginPath();c.arc(bx+Math.cos(a)*r2,cy+Math.sin(a)*r2,3.2,0,6.2832);c.fill();
    }
    c.globalAlpha=1;c.restore();
    /* 전하 */
    chg(c,fx-34,cy-18,10,1,'#FF6A3D');chg(c,fx+2,cy-18,10,1,'#FF6A3D');
    chg(c,272,cy,10,-1,'#3FA9FF');chg(c,312,cy,10,-1,'#3FA9FF');chg(c,352,cy,10,-1,'#3FA9FF');
  };
  /* ② 전자 이동 — 옮겨 간 만큼 개수가 실제로 바뀐다 */
  var Bf=function(c,W,H,t){
    bge(c,W,H);
    var fx=132,sx=364,ey=156;
    rr(c,fx-84,62,168,136,18,'rgba(139,98,57,.18)');
    c.strokeStyle='rgba(196,150,104,.65)';c.lineWidth=3;c.beginPath();c.roundRect(fx-84,62,168,136,18);c.stroke();
    rr(c,sx-84,62,168,136,18,'rgba(229,72,60,.12)');
    c.strokeStyle='rgba(255,120,110,.6)';c.lineWidth=3;c.beginPath();c.roundRect(sx-84,62,168,136,18);c.stroke();
    label(c,'털가죽',fx,232,'#EDD3B4',22);label(c,'빨대',sx,232,'#FFB0A6',22);
    /* (+)전하 3개씩 */
    [fx,sx].forEach(function(bx){for(var q=0;q<3;q++)chg(c,bx-34+q*34,88,9,1,'#FF6A3D')});
    var T=t%6.2,moved=0,flying=-1;
    if(T>=1.2&&T<1.8)flying=0;else if(T>=1.8)moved=1;
    if(T>=3.2&&T<3.8)flying=1;else if(T>=3.8)moved=2;
    var nF=3-moved-(flying>=0?1:0),nS=3+moved;
    for(var i=0;i<nF;i++)chg(c,fx+(i-(nF-1)/2)*30,ey,10,-1,'#3FA9FF');
    for(var j=0;j<nS;j++)chg(c,sx+(j-(nS-1)/2)*30,ey,10,-1,'#3FA9FF');
    label(c,'(−) '+nF+'개',fx,186,'#64D2FF',17);
    label(c,'(−) '+nS+'개',sx,186,'#64D2FF',17);
    /* 이동 중인 전자 */
    if(flying>=0){
      var u=(T-(flying===0?1.2:3.2))/0.6,
          x0=fx+30,y0=ey,x1=sx+60,y1=ey,
          x=x0+(x1-x0)*u,y=y0+(y1-y0)*u-26*Math.sin(Math.PI*u);
      dot(c,x,y,15,'rgba(63,169,255,.18)');chg(c,x,y,10,-1,'#3FA9FF');
    }
    label(c,'전체 전자 수는 그대로',248,272,'#8e8e93',18);
  };
  /* ③ 전기력 — 원과 글자가 겹치지 않게 */
  var ballC=function(c,x,y,r,sign,flash){
    var pos=sign>0,col=pos?'#FF8A65':'#64D2FF';
    c.beginPath();c.arc(x,y,r,0,6.2832);c.fillStyle=pos?'rgba(255,106,61,.14)':'rgba(63,169,255,.14)';c.fill();
    c.strokeStyle=col;c.lineWidth=4;c.stroke();
    c.strokeStyle=col;c.lineWidth=7;c.lineCap='round';
    c.beginPath();c.moveTo(x-r*.55,y);c.lineTo(x+r*.55,y);c.stroke();
    if(pos){c.beginPath();c.moveTo(x,y-r*.55);c.lineTo(x,y+r*.55);c.stroke()}
    if(flash>0){c.save();c.globalAlpha=flash*.9;c.strokeStyle='#FFE066';c.lineWidth=6;
      c.beginPath();c.arc(x,y,r+10+18*(1-flash),0,6.2832);c.stroke();c.restore()}
  };
  var Cf=function(c,W,H,t){
    bge(c,W,H);
    var cy=142,cx=248,r=40;
    var T=t%6.4,attract=T<3.2,p=(T%3.2)/3.2,osc=0.5-0.5*Math.cos(p*Math.PI*2);
    var flash=Math.max(0,1-(T%3.2)/0.3);
    var d=196+(attract?72:96)*osc,x1=cx-d/2,x2=cx+d/2;
    ballC(c,x1,cy,r,-1,0);
    ballC(c,x2,cy,r,attract?1:-1,flash);
    var gap=d-2*r,len=Math.max(20,gap/2-18);
    if(attract){
      arrow(c,x1+r+7,cy,x1+r+7+len,cy,'#FF8A65',7);
      arrow(c,x2-r-7,cy,x2-r-7-len,cy,'#FF8A65',7);
    }else{
      arrow(c,cx-12,cy,cx-12-len,cy,'#64D2FF',7);
      arrow(c,cx+12,cy,cx+12+len,cy,'#64D2FF',7);
    }
    label(c,attract?'인력':'척력',cx,72,attract?'#FF8A65':'#64D2FF',27);
    label(c,attract?'다른 전기 → 끌어당김':'같은 전기 → 밀어냄',cx,258,attract?'#FFD60A':'#64D2FF',24);
  };
  END=[A,Bf,Cf];


})();

/* ---------- 정리 카드: 누를 때마다 하나씩 순서대로 열기 ---------- */
(function(){
  var box=$('#endCards');if(!box)return;
  var cards=$$('.ec',box),shown=0;
  var st=document.createElement('style');
  st.textContent='#sc-end .ec.lock{opacity:.42}#sc-end .ec.nxt{opacity:1;animation:ecPulse 1.6s ease-in-out infinite}'+
    '@keyframes ecPulse{0%,100%{box-shadow:inset 0 0 0 2px rgba(255,214,10,.15)}50%{box-shadow:inset 0 0 0 3px rgba(255,214,10,.75)}}'+
    '#sc-end .ec{transition:opacity .4s,background .3s,box-shadow .4s}';
  document.head.appendChild(st);
  function paint(){
    cards.forEach(function(cd,i){
      var on=i<shown;
      if(on&&!cd.classList.contains('on')){cd.classList.add('on');var cv=cd.querySelector('canvas.endc');if(cv)cv.__t0=0}
      if(!on&&cd.classList.contains('on'))cd.classList.remove('on');
      cd.classList.toggle('nxt',i===shown);cd.classList.toggle('lock',i>shown);
    });
    var h=$('#endHint');if(h)h.textContent=shown>=cards.length?'세 장 모두 열었어요':'카드를 누르면 순서대로 열려요 ('+shown+' / '+cards.length+')';
  }
  box.addEventListener('click',function(e){if(!e.target.closest('.ec'))return;if(shown<cards.length){shown++;paint()}});
  window.END_ENTER=function(){shown=0;paint()};
  paint();
})();

runScenes();
