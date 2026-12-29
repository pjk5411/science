/* ============================================================
   태양계 9차시 · 천체 망원경 관측
   - 굴절 망원경: 대물렌즈가 빛을 모아 초점(상)을 만들고, 접안렌즈가 그 상을 확대
   - 초점이 안 맞으면 천체가 퍼진 원반(착란원)으로 보임 → 같은 그림을 원반 모양으로 겹쳐 그려 흐리게 함
   - 태양: 대물렌즈 지름 ÷ 눈동자 지름의 제곱만큼 더 많은 빛이 눈으로 들어감 (70 mm ÷ 3 mm → 수백 배)
   - 경통 그림자: 지름 D, 길이 L 인 통이 태양 방향과 δ 만큼 어긋나면 그림자 길이 ≈ L·sinδ + D·cosδ (δ = 0 이면 지름 D 인 원)
   - 달이 뜨고 지는 시각(대략): 음력 1일 ≈ 06시 뜸 / 18시 짐, 하루 지날 때마다 약 50분씩 늦어짐 (뜬 뒤 약 12시간 동안 하늘에)
   - 그림의 크기·시야 배율은 모형이에요
   ============================================================ */
function tubeH(c,x0,x1,y,R,col){var g=c.createLinearGradient(0,y-R,0,y+R);g.addColorStop(0,'#f5f5f7');g.addColorStop(.5,col||'#d1d1d6');g.addColorStop(1,'#8e8e93');c.fillStyle=g;c.beginPath();c.roundRect(x0,y-R,x1-x0,2*R,10);c.fill()}
function mkSprite(w,h,fn){var cv2=document.createElement('canvas'),c2=hiDPI(cv2,w,h);fn(c2,w,h);return {cv:cv2,w:w,h:h}}

try{coverAnim(function(c,t,u){var S=window.SA;S.stars(c,1920,1080,t,300,91,0);
  S.body(c,'sa',1500,400,130+50*u,t,-2.2,{tilt:-.32});
  var jx=1760,jy=665,jr=56;S.body(c,'ju',jx,jy,jr,t,-2.2);[[-190,-3],[-110,2],[160,-5],[250,3]].forEach(function(m,i){var a=m[0]*Math.cos(t*(.5+i*.15)+i)*.18+m[0]*.82;c.fillStyle='#fff';c.beginPath();c.arc(jx+a,jy+m[1],4,0,6.2832);c.fill()});
  S.moon(c,1150,655,70,Math.PI*.64)})}catch(e){console.warn(e)}

try{
/* 9. 망원경 부품: 눌러서 알아보기 */
(function(){var cv=$('#ptCv');if(!cv)return;var W=1680,H=620,TH=-.42,OX=380,OY=430,L=520,TR=36,CT=Math.cos(TH),SN=Math.sin(TH);
  var found={},order=[],cur=null,hov=null;
  function ps(x,y){return [OX+x*CT-y*SN,OY+x*SN+y*CT]}
  function pl(px,py){var dx=px-OX,dy=py-OY;return [dx*CT+dy*SN,-dx*SN+dy*CT]}
  var AH=ps(250,TR+14),MX=AH[0],MY=AH[1],GY=592,LEG=[[MX-150,GY],[MX+150,GY],[MX+24,GY-8]],LR=[[MX-16,MY+82],[MX+16,MY+82],[MX+4,MY+82]];
  var P={
    obj:{n:'대물렌즈',col:'#64D2FF',t:['망원경 앞쪽의 큰 렌즈예요.','천체에서 온 빛을 모아서','작고 밝은 상을 만들어요.','클수록 어두운 천체도 봐요.'],box:[L-34,-TR-14,L+16,TR+14],lp:[L,-TR-12],lo:[26,-56],al:'left'},
    eye:{n:'접안렌즈',col:'#FFD60A',t:['눈을 대고 들여다보는 렌즈예요.','대물렌즈가 만든 상을','확대해서 눈으로 볼 수 있게 해요.'],box:[-104,26,-62,108],lp:[-83,90],lo:[-60,-10],al:'right'},
    tube:{n:'경통',col:'#30D158',t:['렌즈들을 감싸는 긴 통이에요.','대물렌즈와 접안렌즈 사이의','거리를 일정하게 잡아 주고','빛이 새어 들지 않게 해요.'],box:[-6,-TR,L-34,TR],lp:[380,TR],lo:[50,64],al:'left'},
    fnd:{n:'파인더',col:'#FF9F0A',t:['경통 위에 붙은 작은 망원경이에요.','시야가 넓어서 천체를 쉽게 찾고','경통을 그쪽으로 겨눌 수 있어요.'],box:[70,-92,320,-50],lp:[180,-92],lo:[-70,-70],al:'right'},
    foc:{n:'초점 조절 나사',col:'#BF5AF2',t:['접안렌즈를 앞뒤로 움직이는 나사예요.','돌리면서 보면 상이 흐릿했다가','또렷해지는 곳을 찾을 수 있어요.'],box:[-52,-24,-2,58],lp:[-26,56],lo:[-30,100],al:'right'},
    zen:{n:'천정 미러',col:'#FF6482',t:['빛의 길을 90°로 꺾어 주는 거울이에요.','높이 뜬 천체를 볼 때','고개를 덜 꺾고 편하게 볼 수 있어요.'],box:[-108,-24,-58,26],lp:[-108,-4],lo:[-52,-48],al:'right'},
    mnt:{n:'가대',col:'#5E9BFF',t:['경통을 받치고 위아래·좌우로','돌려서 천체를 겨누게 해 줘요.','고정하면 그 방향을 유지해요.'],wp:[MX+44,MY+30],lo:[56,-4],al:'left'},
    tri:{n:'삼각대',col:'#8DE0B0',t:['망원경 전체를 땅 위에 세워 줘요.','다리를 단단히 펴 두어야','흔들림 없이 또렷하게 볼 수 있어요.'],wp:[MX+85,(MY+82+GY)/2],lo:[50,16],al:'left'}
  };
  var KEYS=['obj','eye','tube','fnd','foc','zen','mnt','tri'];
  function dseg(px,py,a,b){var vx=b[0]-a[0],vy=b[1]-a[1],u=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy))),x=a[0]+u*vx,y=a[1]+u*vy;return Math.hypot(px-x,py-y)}
  function inb(x,y,b){return x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]}
  function hit(px,py){var q=pl(px,py),x=q[0],y=q[1];
    if(Math.hypot(x+26,y-34)<26||inb(x,y,P.foc.box))return 'foc';
    if(inb(x,y,P.eye.box))return 'eye';if(inb(x,y,P.zen.box))return 'zen';if(inb(x,y,P.fnd.box))return 'fnd';if(inb(x,y,P.obj.box))return 'obj';if(inb(x,y,P.tube.box))return 'tube';
    if(inb(x,y,[180,TR,330,TR+16])||(px>=MX-46&&px<=MX+46&&py>=MY-4&&py<=MY+88))return 'mnt';
    for(var i=0;i<3;i++)if(dseg(px,py,LR[i],LEG[i])<17)return 'tri';
    return null}
  function rr(c,x,y,w,h,r,f,s,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||2;c.stroke()}}
  function drawTel(c,t){
    /* 땅 */ c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=3;c.beginPath();c.moveTo(40,GY+8);c.lineTo(960,GY+8);c.stroke();
    /* 삼각대 다리 */ c.lineCap='round';[2,0,1].forEach(function(i){c.strokeStyle=i===2?'#5a5a60':'#8a8a92';c.lineWidth=i===2?12:16;c.beginPath();c.moveTo(LR[i][0],LR[i][1]);c.lineTo(LEG[i][0],LEG[i][1]);c.stroke()});
    c.fillStyle='#3a3a3e';c.beginPath();c.ellipse(MX+4,MY+84,32,9,0,0,6.2832);c.fill();
    /* 가대 */ rr(c,MX-14,MY+56,28,30,6,'#48484a');var g=c.createLinearGradient(MX-44,0,MX+44,0);g.addColorStop(0,'#6a6a70');g.addColorStop(.5,'#8a8a92');g.addColorStop(1,'#4a4a50');rr(c,MX-44,MY-4,88,62,12,g);
    c.fillStyle='#2c2c2e';c.beginPath();c.arc(MX-24,MY+30,9,0,6.2832);c.fill();c.beginPath();c.arc(MX+24,MY+30,9,0,6.2832);c.fill();
    /* 경통 쪽 (회전) */ c.save();c.translate(OX,OY);c.rotate(TH);
    rr(c,180,TR,150,14,3,'#48484a');
    /* 경통 */ var g2=c.createLinearGradient(0,-TR,0,TR);g2.addColorStop(0,'#f5f5f7');g2.addColorStop(.45,'#d9d9de');g2.addColorStop(1,'#8e8e93');rr(c,0,-TR,L-22,2*TR,6,g2);
    rr(c,L-110,-TR-9,92,2*TR+18,6,'#2c2c2e');   /* 후드(이슬막이) */
    rr(c,L-22,-TR-8,30,2*TR+16,5,'#3a3a3f');var lg=c.createLinearGradient(L+4,0,L+8,0);lg.addColorStop(0,'rgba(100,210,255,.2)');lg.addColorStop(1,'rgba(180,240,255,.85)');rr(c,L+2,-TR-3,6,2*TR+6,3,lg);
    /* 파인더 */ rr(c,130,-TR-16,16,16,3,'#3a3a3c');rr(c,270,-TR-16,16,16,3,'#3a3a3c');var g3=c.createLinearGradient(0,-78,0,-54);g3.addColorStop(0,'#f2f2f7');g3.addColorStop(1,'#8e8e93');rr(c,90,-78,220,24,8,g3);rr(c,300,-84,16,36,5,'#2c2c2e');rr(c,70,-74,24,16,4,'#2c2c2e');
    c.fillStyle='rgba(150,220,255,.6)';c.fillRect(313,-76,3,20);
    /* 초점기 + 접안부 */ rr(c,-58,-14,60,28,3,'#c7c7cc');rr(c,-46,-24,42,48,6,'#2c2c2e');
    c.fillStyle='#3a3a3c';c.strokeStyle='#8e8e93';c.lineWidth=3;c.beginPath();c.arc(-26,34,19,0,6.2832);c.fill();c.stroke();for(var i=0;i<10;i++){var a=i*.628;c.beginPath();c.moveTo(-26+Math.cos(a)*12,34+Math.sin(a)*12);c.lineTo(-26+Math.cos(a)*19,34+Math.sin(a)*19);c.stroke()}
    rr(c,-108,-22,50,46,6,'#1c1c1e');c.strokeStyle='#8e8e93';c.lineWidth=2;c.beginPath();c.moveTo(-98,16);c.lineTo(-68,-14);c.stroke();rr(c,-110,-24,6,50,2,'#8e8e93');
    rr(c,-96,24,28,70,4,'#2c2c2e');for(i=0;i<4;i++){c.fillStyle='#48484a';c.fillRect(-96,34+i*13,28,4)}rr(c,-100,92,36,14,5,'#1c1c1e');rr(c,-90,103,16,5,2,'rgba(120,200,255,.7)');
    /* 선택 표시 */ var pp=cur&&P[cur];if(pp&&pp.box){c.strokeStyle=pp.col;c.lineWidth=4;c.shadowColor=pp.col;c.shadowBlur=14;c.beginPath();c.roundRect(pp.box[0]-4,pp.box[1]-4,pp.box[2]-pp.box[0]+8,pp.box[3]-pp.box[1]+8,10);c.stroke();c.shadowBlur=0}
    else if(hov&&P[hov]&&P[hov].box){c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=3;c.beginPath();c.roundRect(P[hov].box[0]-4,P[hov].box[1]-4,P[hov].box[2]-P[hov].box[0]+8,P[hov].box[3]-P[hov].box[1]+8,10);c.stroke()}
    /* 대물렌즈를 눌렀을 때: 빛이 모이는 모습 */
    if(cur==='obj'){var ys=[-30,-15,0,15,30];c.lineWidth=3;ys.forEach(function(y){c.strokeStyle='rgba(255,230,120,.85)';c.setLineDash([16,12]);c.lineDashOffset=-t*70;c.beginPath();c.moveTo(L+100,y);c.lineTo(L-4,y);c.stroke();c.strokeStyle='rgba(255,210,80,.95)';c.beginPath();c.moveTo(L-4,y);c.lineTo(-30,0);c.stroke()});c.setLineDash([]);
      c.fillStyle='rgba(255,240,170,.95)';c.beginPath();c.arc(-30,0,6,0,6.2832);c.fill();c.restore();ctx_t(c,'멀리서 온 빛이 나란히 들어와요',990,70,'#FFD60A',22,'right',600);ctx_t(c,'빛이 모이는 곳(상)',ps(-30,0)[0]-20,ps(-30,0)[1]+8,'#FFD60A',20,'right',600);c.save();c.translate(OX,OY);c.rotate(TH)}
    c.restore();
    if(cur==='mnt'){c.strokeStyle=P.mnt.col;c.lineWidth=4;c.shadowColor=P.mnt.col;c.shadowBlur=14;c.beginPath();c.roundRect(MX-50,MY-8,100,96,12);c.stroke();c.shadowBlur=0}
    if(cur==='tri'){c.strokeStyle=P.tri.col;c.lineWidth=22;c.globalAlpha=.35;[0,1,2].forEach(function(i){c.beginPath();c.moveTo(LR[i][0],LR[i][1]);c.lineTo(LEG[i][0],LEG[i][1]);c.stroke()});c.globalAlpha=1}}
  function anchor(k){var p=P[k];return p.wp?p.wp:ps(p.lp[0],p.lp[1])}
  function drawLabels(c){KEYS.forEach(function(k){if(!found[k])return;var p=P[k],a=anchor(k),lx=a[0]+p.lo[0],ly=a[1]+p.lo[1];
    c.strokeStyle=p.col;c.lineWidth=2.5;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(lx+(p.al==='left'?-6:6),ly-9);c.stroke();c.fillStyle=p.col;c.beginPath();c.arc(a[0],a[1],5,0,6.2832);c.fill();
    c.font='700 30px Pretendard Variable, system-ui';var w=c.measureText(p.n).width;c.fillStyle='rgba(0,0,0,.65)';c.fillRect(p.al==='left'?lx-4:lx-w-4,ly-30,w+8,38);ctx_t(c,p.n,lx,ly,p.col,30,p.al,700)})}
  function drawPanel(c){rr(c,1000,10,660,600,24,'#1c1c1e');ctx_t(c,'알아본 부품 '+order.length+' / 8',1034,62,'#a1a1a6',28,'left',700);
    for(var i=0;i<8;i++){c.fillStyle=i<order.length?P[order[i]].col:'rgba(255,255,255,.14)';c.beginPath();c.arc(1470+i*24,54,8,0,6.2832);c.fill()}
    if(!cur){ctx_t(c,'망원경 그림에서 궁금한 부분을',1034,190,'#f5f5f7',36,'left',700);ctx_t(c,'눌러 보세요.',1034,242,'#f5f5f7',36,'left',700);ctx_t(c,'이름과 하는 일이 나타나요.',1034,320,'#a1a1a6',30,'left',600);ctx_t(c,'모두 여덟 군데예요.',1034,364,'#a1a1a6',30,'left',600)}
    else{var p=P[cur];ctx_t(c,p.n,1034,148,p.col,62,'left',800);p.t.forEach(function(s,i){ctx_t(c,s,1034,222+i*50,'#f5f5f7',33,'left',600)})}
    var x=1034,y=462;order.forEach(function(k){var p=P[k];c.font='700 26px Pretendard Variable, system-ui';var w=c.measureText(p.n).width+30;if(x+w>1636){x=1034;y+=54}rr(c,x,y,w,44,22,null,p.col,3);ctx_t(c,p.n,x+15,y+31,p.col,26,'left',700);x+=w+12})}
  var A=anim('sc-parts',cv,W,H,function(c,t){c.clearRect(0,0,W,H);drawTel(c,t);drawLabels(c);drawPanel(c)});
  function pick(e){var p=cvXY(cv,e,W,H);return hit(p[0],p[1])}
  cv.addEventListener('pointerdown',function(e){var k=pick(e);if(k){cur=k;if(!found[k]){found[k]=1;order.push(k)}A.draw();e.preventDefault()}});
  cv.addEventListener('pointermove',function(e){var k=pick(e);if(k!==hov){hov=k;cv.style.cursor=k?'pointer':'default';A.draw()}});
})();
}catch(e){console.warn(e)}

try{
/* 9. 천체 찾기와 초점 맞추기 */
(function(){var cv=$('#fdCv');if(!cv)return;var S=window.SA,W=1680,H=580,SX=20,SY=60,SW=620,SH=470,FC=[890,300],FR=180,EC=[1400,280],ER=215,KF=3.6,KE=12;
  var q=S.R(5),stars=[];for(var i=0;i<130;i++)stars.push([q()*SW,q()*SH,q()*1.1+.5,q()]);
  var TG={moon:{n:'달',x:440,y:160,f0:62,res:'충돌구와 어두운 바다가 보여요.',ds:[]},ju:{n:'목성',x:150,y:340,f0:34,res:'줄무늬와 둘레의 작은 점(위성)이 보여요.',ds:[[270,120],[545,250]]},sa:{n:'토성',x:490,y:395,f0:80,res:'둥근 몸통 둘레의 고리가 보여요.',ds:[[210,330],[560,110]]}};
  var spr={moon:mkSprite(340,340,function(c,w,h){S.moon(c,170,170,150,Math.PI*.62)}),
    ju:mkSprite(540,260,function(c,w,h){S.body(c,'ju',270,130,44,0,-2.4);[[99,-3],[-135,4],[185,-6],[-205,7]].forEach(function(m){c.fillStyle='rgba(255,252,235,.95)';c.beginPath();c.arc(270+m[0],130+m[1],3.4,0,6.2832);c.fill()})}),
    sa:mkSprite(440,300,function(c,w,h){S.body(c,'sa',220,150,48,0,-2.4,{tilt:-.3})}),
    st:mkSprite(40,40,function(c,w,h){var g=c.createRadialGradient(20,20,0,20,20,18);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(235,242,255,.95)');g.addColorStop(1,'rgba(200,220,255,0)');c.fillStyle=g;c.fillRect(0,0,40,40)})};
  /* 달 표면 그림(moon-surface.png)이 늦게 로드되면 스프라이트를 다시 만든다 */
  window.addEventListener('sa-img',function(){spr.moon=mkSprite(340,340,function(c,w,h){S.moon(c,170,170,150,Math.PI*.62)})});
  var cur=null,ax=310,ay=260,drag=null,lp=null,done=[],dm={};
  var fcR=$('#fcR');
  function focus(){return +fcR.value}
  function blurR(){var d=Math.abs(focus()-TG[cur].f0);return d<=2.5?0:(d-1.5)*1.15}
  function dist(){var g=TG[cur];return Math.hypot(g.x-ax,g.y-ay)}
  function setAim(x,y){ax=Math.max(0,Math.min(SW,x));ay=Math.max(0,Math.min(SH,y))}
  /* 흐린 정도 b 만큼 퍼뜨려 그리기 (초점이 안 맞으면 점이 원반으로 퍼짐) */
  function defocus(c,s,x,y,sc,b){var N=[[0,0]];if(b>.8){[[.35,6],[.7,12],[1,18]].forEach(function(r,ri){for(var i=0;i<r[1];i++){var a=i*6.2832/r[1]+ri*.3;N.push([Math.cos(a)*b*r[0],Math.sin(a)*b*r[0]])}})}
    c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1/N.length;N.forEach(function(o){c.drawImage(s.cv,x-s.w*sc/2+o[0],y-s.h*sc/2+o[1],s.w*sc,s.h*sc)});c.restore()}
  var A=anim('sc-find',cv,W,H,function(c,t){c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);var g=cur?TG[cur]:null;
    /* ① 하늘 */ ctx_t(c,'① 맨눈으로 본 하늘',SX,40,'#d1d1d6',26,'left',700);c.save();c.beginPath();c.roundRect(SX,SY,SW,SH,18);c.clip();var bg=c.createLinearGradient(0,SY,0,SY+SH);bg.addColorStop(0,'#05070f');bg.addColorStop(1,'#101a33');c.fillStyle=bg;c.fillRect(SX,SY,SW,SH);
    stars.forEach(function(s){c.fillStyle='rgba(255,255,255,'+(.3+.4*s[3]*(.7+.3*Math.sin(t*1.4+s[3]*20)))+')';c.fillRect(SX+s[0],SY+s[1],s[2],s[2])});
    if(g){g.ds.forEach(function(d){S.glow(c,SX+d[0],SY+d[1],9,'rgba(210,225,255,.55)');c.fillStyle='#eaf0ff';c.beginPath();c.arc(SX+d[0],SY+d[1],2.8,0,6.2832);c.fill()});
      if(cur==='moon'){S.glow(c,SX+g.x,SY+g.y,34,'rgba(255,250,225,.4)');S.moon(c,SX+g.x,SY+g.y,10,Math.PI*.62)}else{S.glow(c,SX+g.x,SY+g.y,10,cur==='ju'?'rgba(255,240,205,.6)':'rgba(255,236,190,.6)');c.fillStyle=cur==='ju'?'#fff6e0':'#ffeec2';c.beginPath();c.arc(SX+g.x,SY+g.y,3,0,6.2832);c.fill()}
      /* 경통이 향한 곳 */ var X=SX+ax,Y=SY+ay;c.strokeStyle='#FF9F0A';c.lineWidth=2.5;c.beginPath();c.arc(X,Y,13,0,6.2832);c.moveTo(X-21,Y);c.lineTo(X-8,Y);c.moveTo(X+8,Y);c.lineTo(X+21,Y);c.moveTo(X,Y-21);c.lineTo(X,Y-8);c.moveTo(X,Y+8);c.lineTo(X,Y+21);c.stroke()}
    else{ctx_t(c,'관측할 천체를 먼저 골라요',SX+SW/2,SY+SH/2,'#a1a1a6',28,'center',700)}
    c.restore();ctx_t(c,g?'끌어서 경통이 향한 곳(주황 십자)을 옮겨요':'',SX+SW/2,SY+SH+28,'#FF9F0A',22,'center',700);
    /* ② 파인더 */ ctx_t(c,'② 파인더 (시야가 넓어요)',FC[0],40,'#d1d1d6',26,'center',700);c.save();c.beginPath();c.arc(FC[0],FC[1],FR,0,6.2832);c.clip();c.fillStyle='#070a14';c.fillRect(FC[0]-FR,FC[1]-FR,2*FR,2*FR);
    stars.forEach(function(s){var x=FC[0]+(s[0]-ax)*KF,y=FC[1]+(s[1]-ay)*KF;if(Math.abs(x-FC[0])>FR||Math.abs(y-FC[1])>FR)return;c.fillStyle='rgba(255,255,255,'+(.35+.45*s[3])+')';c.fillRect(x,y,s[2]*1.4,s[2]*1.4)});
    if(g){var items=g.ds.map(function(d){return [d[0],d[1],0]});items.push([g.x,g.y,1]);items.forEach(function(d){var x=FC[0]+(d[0]-ax)*KF,y=FC[1]+(d[1]-ay)*KF;if(d[2]&&cur==='moon'){S.moon(c,x,y,10*KF*.55,Math.PI*.62)}else{S.glow(c,x,y,14,'rgba(255,248,225,.55)');c.fillStyle='#fff7e6';c.beginPath();c.arc(x,y,4,0,6.2832);c.fill()}})}
    c.restore();c.strokeStyle='#3a3a3c';c.lineWidth=6;c.beginPath();c.arc(FC[0],FC[1],FR,0,6.2832);c.stroke();c.strokeStyle='rgba(255,70,70,.9)';c.lineWidth=2;c.beginPath();c.moveTo(FC[0]-FR+10,FC[1]);c.lineTo(FC[0]-18,FC[1]);c.moveTo(FC[0]+18,FC[1]);c.lineTo(FC[0]+FR-10,FC[1]);c.moveTo(FC[0],FC[1]-FR+10);c.lineTo(FC[0],FC[1]-18);c.moveTo(FC[0],FC[1]+18);c.lineTo(FC[0],FC[1]+FR-10);c.stroke();
    ctx_t(c,g?'파인더 안을 끌면 조금씩 옮겨요':'',FC[0],FC[1]+FR+34,'#a1a1a6',20,'center',600);
    /* ③ 접안렌즈 */ ctx_t(c,'③ 접안렌즈 (크게 보여요)',EC[0],40,'#d1d1d6',26,'center',700);c.save();c.beginPath();c.arc(EC[0],EC[1],ER,0,6.2832);c.clip();c.fillStyle='#020306';c.fillRect(EC[0]-ER,EC[1]-ER,2*ER,2*ER);
    var msg='',col='#a1a1a6',ok=false,near=false;
    if(g){var b=blurR(),dd=dist(),sc=1;near=dd<ER/KE+3;
      stars.forEach(function(s){var x=EC[0]+(s[0]-ax)*KE,y=EC[1]+(s[1]-ay)*KE;if(Math.hypot(x-EC[0],y-EC[1])>ER+30)return;defocus(c,spr.st,x,y,.5*(s[2]>1?1:.7),b*.8)});
      g.ds.forEach(function(d){var x=EC[0]+(d[0]-ax)*KE,y=EC[1]+(d[1]-ay)*KE;if(Math.hypot(x-EC[0],y-EC[1])>ER+60)return;defocus(c,spr.st,x,y,1.3,b)});
      var tx=EC[0]+(g.x-ax)*KE,ty=EC[1]+(g.y-ay)*KE;defocus(c,spr[cur],tx,ty,1,b);
      var dStar=null;g.ds.forEach(function(d){if(Math.hypot(d[0]-ax,d[1]-ay)<4)dStar=d});
      if(dd<5.2){if(b>0){msg='상이 흐릿해요. 초점 조절 나사를 돌려 봐요.';col='#FF9F0A'}else{ok=true;msg='또렷해요! '+g.res;col='#30D158'}}
      else if(dStar){if(b>0){msg='상이 흐릿해요. 초점 조절 나사를 돌려 봐요.';col='#FF9F0A'}else{msg='작은 점으로만 보여요. 행성이면 둥근 모양이 보여야 해요.';col='#FF6482'}}
      else if(near){msg='천체가 시야 가장자리에 걸렸어요. 가운데로 옮겨요.';col='#FF9F0A'}
      else{msg='접안렌즈에는 아직 보이지 않아요. 파인더로 찾아 경통을 옮겨요.'}}
    c.restore();c.strokeStyle='#3a3a3c';c.lineWidth=8;c.beginPath();c.arc(EC[0],EC[1],ER,0,6.2832);c.stroke();
    if(g){c.font='700 24px Pretendard Variable, system-ui';var words=msg.split(' '),ln='',ys=EC[1]+ER+36,lines=[];words.forEach(function(w){var tt=ln?ln+' '+w:w;if(c.measureText(tt).width>470&&ln){lines.push(ln);ln=w}else ln=tt});lines.push(ln);lines.forEach(function(s,i){ctx_t(c,s,EC[0],EC[1]+ER+30+i*30,col,24,'center',700)})}
    if(ok&&!dm[cur]){dm[cur]=1;done.push(cur);var el=$('#fdRes');el.innerHTML='<div style="display:flex;gap:12px;align-items:stretch"><b style="min-width:104px;align-self:center">결과 모음</b>'+done.map(function(k){return '<div style="flex:1;background:rgba(255,255,255,.1);border-radius:12px;padding:8px 14px;font-size:22px;line-height:1.35"><b>'+TG[k].n+'</b> '+TG[k].res+'</div>'}).join('')+'</div>'}
  });
  function setT(k){cur=k;var g=TG[k];ax=310;ay=260;fcR.value=6;$$('#fdT .btn').forEach(function(b){b.classList.toggle('sel',b.dataset.k===k)});A.draw()}
  $$('#fdT .btn').forEach(function(b){b.addEventListener('click',function(){setT(b.dataset.k)})});
  fcR.addEventListener('input',function(){A.draw()});
  cv.addEventListener('pointerdown',function(e){if(!cur)return;var p=cvXY(cv,e,W,H);if(p[0]>=SX&&p[0]<=SX+SW&&p[1]>=SY&&p[1]<=SY+SH){drag='sky';setAim(p[0]-SX,p[1]-SY)}else if(Math.hypot(p[0]-FC[0],p[1]-FC[1])<FR){drag='fnd';lp=p}if(drag){try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();A.draw()}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=cvXY(cv,e,W,H);if(drag==='sky')setAim(p[0]-SX,p[1]-SY);else{setAim(ax-(p[0]-lp[0])/KF,ay-(p[1]-lp[1])/KF);lp=p}A.draw()});
  function up(){drag=null}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
})();
}catch(e){console.warn(e)}

try{
/* 9. 태양을 망원경으로 보면 */
(function(){var cv=$('#swCv');if(!cv)return;var S=window.SA,W=1680,H=560,mode=null,t1=0;
  var YC=270,XO=520,XF=1060,XE=1140,EX=1330;
  var A=anim('sc-sunwhy',cv,W,H,function(c,t,dt){c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,W,H,t,60,93,0);if(mode)t1+=dt;
    S.glow(c,170,YC,160,'rgba(255,170,50,.35)');S.sun(c,170,YC,110,t,{noProm:1,noSpots:1,noCorona:1});
    /* 망원경 */ tubeH(c,XO,XE+40,YC,62);c.fillStyle='#2c2c2e';c.fillRect(XO-10,YC-70,20,140);c.fillStyle='#1c1c1e';c.beginPath();c.roundRect(XE,YC-26,60,52,6);c.fill();ctx_t(c,'대물렌즈',XO,YC+110,'#64D2FF',24,'center',700);ctx_t(c,'접안렌즈',XE+30,YC+110,'#FFD60A',24,'center',700);
    /* 눈 */ c.fillStyle='#f5f5f7';c.beginPath();c.ellipse(EX,YC,70,40,0,0,6.2832);c.fill();c.fillStyle='#4a7fd0';c.beginPath();c.arc(EX-6,YC,24,0,6.2832);c.fill();c.fillStyle='#050505';c.beginPath();c.arc(EX-6,YC,9,0,6.2832);c.fill();ctx_t(c,'눈',EX,YC+90,'#d1d1d6',24,'center',700);
    if(mode){var no=mode==='no',a1=.9,a2=no?.95:.035,dash=-t1*90,ys=[-52,-35,-17,0,17,35,52];
      if(!no){c.fillStyle='rgba(40,28,18,.92)';c.fillRect(XO-30,YC-68,16,136);c.strokeStyle='#c7c7cc';c.lineWidth=3;c.strokeRect(XO-30,YC-68,16,136);ctx_t(c,'태양 필터',XO-22,YC-84,'#FF9F0A',22,'center',700)}
      c.lineWidth=3;ys.forEach(function(y){c.setLineDash([18,14]);c.lineDashOffset=dash;c.strokeStyle='rgba(255,222,110,'+a1+')';c.beginPath();c.moveTo(284,YC+y);c.lineTo(XO-(no?0:32),YC+y);c.stroke();
        c.strokeStyle='rgba(255,'+(no?220:170)+','+(no?110:70)+','+a2+')';c.beginPath();c.moveTo(XO-(no?0:12),YC+y);c.lineTo(XF,YC);c.lineTo(XE,YC-y*.26);c.lineTo(EX-60,YC-y*.12);c.stroke()});c.setLineDash([]);
      if(no){var p=.6+.4*Math.sin(t1*6);S.glow(c,EX-60,YC,90,'rgba(255,255,230,'+(.75*p)+')');S.glow(c,XF,YC,46,'rgba(255,250,200,.9)');c.strokeStyle='#FF453A';c.lineWidth=7;c.beginPath();c.moveTo(EX+10,YC-120);c.lineTo(EX+50,YC-80);c.moveTo(EX+50,YC-120);c.lineTo(EX+10,YC-80);c.stroke();
        ctx_t(c,'위험! 눈이 다쳐요',W/2,468,'#FF453A',42,'center',800);ctx_t(c,'대물렌즈가 눈동자보다 수백 배 넓은 곳의 햇빛을 모아서 눈에 보내요.',W/2,512,'#f5f5f7',28,'center',700)}
      else{ctx_t(c,'필터가 모이기 전에 빛을 대부분 막아 줘요',W/2,468,'#30D158',38,'center',800);ctx_t(c,'필터는 눈 쪽이 아니라 대물렌즈 쪽에 · 안전하게 만든 태양 필터만 써요',W/2,512,'#f5f5f7',28,'center',700)}}
    else{ctx_t(c,'버튼을 눌러 햇빛이 어떻게 들어가는지 확인해요',W/2,490,'#a1a1a6',28,'center',700)}});
  $('#swNo').addEventListener('click',function(){mode='no';t1=0;A.draw()});$('#swFl').addEventListener('click',function(){mode='fl';t1=0;A.draw()});
})();
}catch(e){console.warn(e)}

try{
/* 9. 경통 그림자로 겨누기: 햇빛 속의 망원경 + 햇빛을 받는 흰 판. 경통이 태양을 향하면 판 위 그림자가 가장 짧아짐
   판 위 그림자의 끝점: 경통 앞·뒤 끝을 햇빛 방향으로 판에 옮긴 위치 (s = (Q−C)·n⊥) */
(function(){var cv=$('#shCv');if(!cv)return;var S=window.SA,W=720,H=560,sa=$('#shA'),A0=36*Math.PI/180,P=[270,215],LF=150,LB=45,C0,BH=125;
  function ln(c,x1,y1,x2,y2,col,w,d){c.strokeStyle=col;c.lineWidth=w;c.setLineDash(d||[]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([])}
  var A=anim('sc-sunhow',cv,W,H,function(c,t){c.clearRect(0,0,W,H);c.fillStyle='#0e0e11';c.fillRect(0,0,W,H);
    var d=+sa.value*Math.PI/180,r=[Math.cos(A0),Math.sin(A0)],nn=[-r[1],r[0]],ua=A0+d,u=[-Math.cos(ua),-Math.sin(ua)];
    var C=[P[0]+175*r[0],P[1]+175*r[1]],F=[P[0]+LF*u[0],P[1]+LF*u[1]],B=[P[0]-LB*u[0],P[1]-LB*u[1]];
    function sp(Q){return (Q[0]-C[0])*nn[0]+(Q[1]-C[1])*nn[1]}
    var sF=sp(F),sB=sp(B),dl=Math.abs(sF-sB),ok=dl<7;
    ctx_t(c,'햇빛 속의 망원경 (옆에서 본 모습)',W/2,30,'#d1d1d6',24,'center',700);
    /* 햇빛 */ for(var k=-5;k<=5;k++){var o=k*26,x0=P[0]-235*r[0]+nn[0]*o,y0=P[1]-235*r[1]+nn[1]*o;ln(c,x0,y0,x0+500*r[0],y0+500*r[1],'rgba(255,214,10,.2)',2)}
    S.sun(c,P[0]-250*r[0],P[1]-250*r[1],34,t,{noProm:1,noSpots:1,noCorona:1});ctx_t(c,'태양',P[0]-250*r[0],P[1]-250*r[1]-48,'#FFD60A',22,'center',700);
    ctx_t(c,'햇빛 →',560,130,'#FFD60A',22,'left',700);
    /* 삼각대 */ ln(c,P[0],P[1]+10,P[0]-60,425,'#6e6e73',9);ln(c,P[0],P[1]+10,P[0]+55,425,'#6e6e73',9);c.fillStyle='#48484a';c.beginPath();c.arc(P[0],P[1],13,0,6.2832);c.fill();ln(c,40,427,W-40,427,'rgba(255,255,255,.15)',2);
    /* 흰 판 */ var b1=[C[0]-nn[0]*BH,C[1]-nn[1]*BH],b2=[C[0]+nn[0]*BH,C[1]+nn[1]*BH];ln(c,b1[0],b1[1],b2[0],b2[1],'#e8e8df',9);ctx_t(c,'흰 판',b2[0]+14,b2[1]+8,'#e8e8df',22,'left',700);
    /* 그림자가 생기는 길 (경통 앞끝·뒤끝에서 햇빛 방향) */ var pf=[C[0]+sF*nn[0],C[1]+sF*nn[1]],pb=[C[0]+sB*nn[0],C[1]+sB*nn[1]];ln(c,F[0],F[1],pf[0],pf[1],'rgba(255,255,255,.5)',2,[6,6]);ln(c,B[0],B[1],pb[0],pb[1],'rgba(255,255,255,.5)',2,[6,6]);
    /* 경통 */ c.save();c.translate(P[0],P[1]);c.rotate(Math.atan2(u[1],u[0]));var g=c.createLinearGradient(0,-15,0,15);g.addColorStop(0,'#f5f5f7');g.addColorStop(1,'#8e8e93');c.fillStyle=g;c.beginPath();c.roundRect(-LB,-15,LB+LF,30,6);c.fill();c.fillStyle='#2c2c2e';c.fillRect(LF-8,-17,10,34);c.restore();
    ctx_t(c,'경통',(P[0]+F[0])/2+nn[0]*40-6,(P[1]+F[1])/2+nn[1]*40+8,'#30D158',22,'center',700);
    /* 판 위 그림자 */ ln(c,pb[0],pb[1],pf[0],pf[1],'#0a0a0c',11);c.lineCap='round';ln(c,pb[0],pb[1],pf[0],pf[1],'#0a0a0c',11);c.lineCap='butt';
    var mx=(pf[0]+pb[0])/2,my=(pf[1]+pb[1])/2;ctx_t(c,'경통 그림자',mx+nn[0]*0+26,my+54,'#FF9F0A',22,'left',700);ln(c,mx+26,my+42,mx+4,my+8,'#FF9F0A',2);
    /* 판을 햇빛 쪽에서 본 모습 */ c.fillStyle='#e8e8df';c.beginPath();c.roundRect(60,462,600,52,10);c.fill();ctx_t(c,'흰 판을 햇빛 쪽에서 본 모습 (그림자의 길이)',74,452,'#a1a1a6',20,'left',700);
    var cx=360+(sF+sB)/2*2.2,len=dl*2.2+16;c.fillStyle='#1c1c1e';c.beginPath();c.roundRect(cx-len/2,476,len,24,12);c.fill();
    ctx_t(c,ok?'그림자가 가장 짧아요 → 경통이 태양을 향했어요':'그림자가 길어요 → 막대를 움직여 가장 짧게 만들어요',W/2,546,ok?'#30D158':'#FF9F0A',26,'center',800)});
  sa.addEventListener('input',function(){A.draw()});
})();
}catch(e){console.warn(e)}

try{
/* 9. 관측 계획 */
(function(){var cv=$('#plCv');if(!cv)return;var S=window.SA,W=1680,H=560,sl=$('#plD'),open={moon:0,ju:0,sa:0},x0=50,x1=980,HR=(x1-x0)/12;
  function nm(d){return d<=1||d>=29?'삭 (안 보여요)':d<=5?'초승달':d<=9?'상현달 무렵':d<=13?'차오르는 볼록달':d<=16?'보름달':d<=20?'기우는 볼록달':d<=23?'하현달 무렵':'그믐달'}
  function ft(h){h=((h%24)+24)%24;var hh=Math.floor(h),mm=Math.round((h-hh)*60/10)*10;if(mm===60){hh++;mm=0}hh%=24;if(hh===0&&mm===0)return '자정';var pre=hh>=18&&hh<20?'저녁 ':hh>=20?'밤 ':hh===0?'밤 ':hh<6?'새벽 ':'아침 ';return pre+(hh%12||12)+'시'+(mm?' '+mm+'분':'')}
  var rows=[['moon','달',54],['ju','목성',216],['sa','토성',378]];
  var TX={moon:['충돌구와 어두운 바다가 보여요.','밝고 어두운 경계 근처에서','충돌구가 더 입체적으로 보여요.'],ju:['줄무늬(구름띠)가 보여요.','둘레에 작은 점 같은 위성이','네 개까지 보일 때가 있어요.'],sa:['둥근 몸통 둘레의 고리가 보여요.','가장 큰 위성 타이탄이','작은 점으로 보일 수 있어요.']};
  var A=anim('sc-plan',cv,W,H,function(c,t){c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,W,H,t,50,94,0);
    var d=+sl.value,ph=6.2832*(d-1)/29.53,rise=6+24*(d-1)/29.53,set=rise+12,lo=Math.max(18,rise),hi=Math.min(30,set),vis=hi>lo+.05,sh=0;
    if(!vis){var r2=rise-24,s2=set-24;lo=Math.max(18,r2);hi=Math.min(30,s2);vis=hi>lo+.05}
    S.moon(c,160,140,110,ph);ctx_t(c,'음력 '+d+'일',330,95,'#f5f5f7',52,'left',800);ctx_t(c,nm(d),330,150,'#FFD60A',40,'left',800);
    ctx_t(c,vis?'볼 수 있는 때: '+ft(lo)+' ~ '+ft(hi):'밤(저녁 6시~아침 6시)에는 보기 어려워요',330,208,vis?'#64D2FF':'#FF9F0A',32,'left',700);
    ctx_t(c,'달이 뜨고 지는 시각은 날짜마다 달라서, 관측 전에 확인해요 (시각은 대략)',330,250,'#a1a1a6',22,'left',600);
    /* 시간 막대 */ ctx_t(c,'밤 동안 (저녁 6시 → 아침 6시)',x0,336,'#d1d1d6',24,'left',700);var yb=360;c.fillStyle='#0d1530';c.beginPath();c.roundRect(x0,yb,x1-x0,52,10);c.fill();
    if(vis){var gx=c.createLinearGradient(x0+(lo-18)*HR,0,x0+(hi-18)*HR,0);gx.addColorStop(0,'rgba(255,214,10,.9)');gx.addColorStop(1,'rgba(255,214,10,.9)');c.fillStyle=gx;c.beginPath();c.roundRect(x0+(lo-18)*HR,yb,(hi-lo)*HR,52,10);c.fill();if((hi-lo)*HR>230)ctx_t(c,'달이 하늘에 있어요',x0+(lo-18)*HR+(hi-lo)*HR/2,yb+35,'#1d1d1f',24,'center',800);else ctx_t(c,'← 달이 하늘에 있어요',x0+(hi-18)*HR+14,yb+35,'#FFD60A',24,'left',800)}
    [[18,'저녁 6시'],[20,'8시'],[22,'10시'],[24,'자정'],[26,'새벽 2시'],[28,'4시'],[30,'아침 6시']].forEach(function(q){var x=x0+(q[0]-18)*HR;c.fillStyle='#8e8e93';c.fillRect(x-1,yb+52,2,10);ctx_t(c,q[1],x,yb+92,'#a1a1a6',22,q[0]===18?'left':q[0]===30?'right':'center',600)});
    ctx_t(c,'낮 · 해가 떠 있는 때는 보이지 않아요',x0,yb+140,'#6e6e73',20,'left',600);
    /* 오른쪽: 소형 망원경으로 보이는 것 (눌러서 확인) */ ctx_t(c,'소형 망원경으로 보면? (눌러 보세요)',1350,34,'#d1d1d6',24,'center',700);
    rows.forEach(function(r){var k=r[0],y=r[2],op=open[k];c.fillStyle='#1c1c1e';c.beginPath();c.roundRect(1040,y,620,150,18);c.fill();c.strokeStyle=op?'#FFD60A':'#3a3a3c';c.lineWidth=3;c.beginPath();c.roundRect(1040,y,620,150,18);c.stroke();
      if(k==='moon')S.moon(c,1115,y+75,44,Math.PI*.62);else if(k==='ju')S.body(c,'ju',1115,y+75,44,t,-2.4);else S.body(c,'sa',1118,y+75,29,t,-2.4,{tilt:-.3});
      ctx_t(c,r[1],1200,y+(op?42:86),'#f5f5f7',op?36:46,'left',800);if(op)TX[k].forEach(function(s,i){ctx_t(c,s,1200,y+76+i*29,'#d1d1d6',24,'left',600)});else ctx_t(c,'눌러서 보기',1440,y+84,'#8e8e93',22,'left',600)})});
  function upd(){$('#plDo').textContent=sl.value+'일';A.draw()}sl.addEventListener('input',upd);
  cv.addEventListener('pointerdown',function(e){var p=cvXY(cv,e,W,H);if(p[0]<1040||p[0]>1660)return;rows.forEach(function(r){var y=r[2];if(p[1]>=y&&p[1]<=y+150){open[r[0]]=open[r[0]]?0:1}});A.draw()});
  upd();
})();
}catch(e){console.warn(e)}

END=[
 function(c,w,h,t){c.fillStyle='#050608';c.fillRect(0,0,w,h);var S=window.SA;S.stars(c,w,h,t,40,96,0);
  tubeH(c,120,350,150,34);c.fillStyle='#2c2c2e';c.fillRect(110,112,12,76);c.fillStyle='#1c1c1e';c.fillRect(350,136,44,28);
  [-22,-11,0,11,22].forEach(function(y){c.setLineDash([12,9]);c.lineDashOffset=-t*50;c.strokeStyle='rgba(255,224,120,.85)';c.lineWidth=2.5;c.beginPath();c.moveTo(20,150+y);c.lineTo(116,150+y);c.stroke();c.setLineDash([]);c.strokeStyle='rgba(255,214,80,.9)';c.beginPath();c.moveTo(116,150+y);c.lineTo(346,150);c.stroke()});
  ctx_t(c,'대물렌즈',116,232,'#64D2FF',22,'center',700);ctx_t(c,'접안렌즈',372,232,'#FFD60A',22,'center',700);ctx_t(c,'빛을 모아 → 확대',w/2,280,'#f5f5f7',22,'center',700)},
 function(c,w,h,t){c.fillStyle='#050608';c.fillRect(0,0,w,h);var S=window.SA,u=(t%6)/6,ax=130-130*Math.min(1,u/.5)*.85,fin=Math.min(1,u/.5),b=u<.5?0:Math.max(0,16*(1-(u-.5)/.35));
  c.strokeStyle='#3a3a3c';c.lineWidth=5;c.beginPath();c.arc(120,130,80,0,6.2832);c.stroke();c.save();c.beginPath();c.arc(120,130,80,0,6.2832);c.clip();S.stars(c,240,260,t,30,97,0);S.glow(c,120+(1-fin)*60,130-(1-fin)*30,26,'rgba(255,240,200,.6)');c.fillStyle='#fff7e6';c.beginPath();c.arc(120+(1-fin)*60,130-(1-fin)*30,4,0,6.2832);c.fill();c.restore();
  c.strokeStyle='rgba(255,70,70,.8)';c.lineWidth=1.5;c.beginPath();c.moveTo(48,130);c.lineTo(102,130);c.moveTo(138,130);c.lineTo(192,130);c.moveTo(120,58);c.lineTo(120,112);c.moveTo(120,148);c.lineTo(120,202);c.stroke();
  ctx_t(c,'파인더로 찾기',120,246,'#FF9F0A',22,'center',700);
  c.strokeStyle='#3a3a3c';c.lineWidth=5;c.beginPath();c.arc(350,130,80,0,6.2832);c.stroke();c.save();c.beginPath();c.arc(350,130,80,0,6.2832);c.clip();c.fillStyle='#020306';c.fillRect(270,50,160,160);
  var bb=u<.5?24:b;c.save();c.globalCompositeOperation='lighter';var n=bb>1?10:1;c.globalAlpha=1/n;for(var i=0;i<n;i++){var o=bb>1?[Math.cos(i*.628)*bb*.5,Math.sin(i*.628)*bb*.5]:[0,0];c.fillStyle='#e8e3d2';c.beginPath();c.arc(350+o[0],130+o[1],34,0,6.2832);c.fill()}c.restore();c.restore();
  ctx_t(c,u<.5?'접안렌즈: 아직 흐려요':'초점을 맞추면 또렷!',350,246,u<.5?'#a1a1a6':'#30D158',22,'center',700)},
 function(c,w,h,t){c.fillStyle='#050608';c.fillRect(0,0,w,h);var S=window.SA;S.sun(c,70,140,50,t,{noProm:1,noSpots:1,noCorona:1});
  tubeH(c,190,400,140,30);c.fillStyle='rgba(40,28,18,.95)';c.fillRect(174,104,12,72);c.strokeStyle='#c7c7cc';c.lineWidth=2;c.strokeRect(174,104,12,72);
  [-20,-10,0,10,20].forEach(function(y){c.setLineDash([12,9]);c.lineDashOffset=-t*50;c.strokeStyle='rgba(255,224,120,.85)';c.lineWidth=2.5;c.beginPath();c.moveTo(124,140+y);c.lineTo(172,140+y);c.stroke();c.setLineDash([]);c.strokeStyle='rgba(255,170,70,.05)';c.beginPath();c.moveTo(190,140+y);c.lineTo(400,140);c.stroke()});
  ctx_t(c,'필터는 대물렌즈 쪽',230,250,'#30D158',24,'center',700);ctx_t(c,'파인더도 가려요',230,282,'#FF9F0A',22,'center',700)}
];
