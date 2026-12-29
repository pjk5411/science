/* 물질의 구성 7차시 「알갱이와 전하」 · 장면 그림과 실험 연결
   실험: el7-core.js 의 EL7.createSort · createShift · createForm. 글씨 도구는 EL1, 전자 모형은 EL4.
   과학 약속: 원자핵(양성자 수)은 고정, 전자만 이동. 전자 껍질은 그리지 않는다. 이온의 이동(전류)은 8차시.
   표지에는 알갱이·전하 표시를 그리지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.15):n)+'px'}))}});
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
bindLab('sc-sort','#soCv','#soLog','#soRe',function(){return EL7.createSort()});
bindLab('sc-shift','#shCv','#shLog','#shRe',function(){return EL7.createShift()});
bindLab('sc-form','#foCv','#foLog','#foRe',function(){return EL7.createForm()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,D2R=Math.PI/180;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pulse(t){return .65+.35*Math.sin(t*3)}
function ring(c,t,x,y,r){c.save();c.strokeStyle='#ffd60a';c.lineWidth=5;c.globalAlpha=pulse(t);c.setLineDash([12,9]);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.restore()}
function seg(c,x1,y1,x2,y2,col,w,dash){c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
function pill(c,s,x,y,col,px){c.font='800 '+px+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+30,z=parseFloat((/([\d.]+)px/.exec(c.font)||[0,px])[1]);c.fillStyle='rgba(5,10,18,.9)';rr(c,x-w/2,y-z*1.05,w,z*1.5,12);c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y)}
function glow(c,x,y,r,col){var g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}



var E = EL1, K = EL7, T = E.T, bx = E.box;
function panel(c, x, y, w, h, col) { bx(c, x, y, w, h, 22, 'rgba(255,255,255,.05)', col || 'rgba(255,255,255,.3)', 3); }

concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  c.save(); c.globalAlpha = s === 4 ? 1 : (s === 1 ? 1 : .32); balloon(c, 210, 300 + Math.sin(t * 1.2) * 10, 1.1); c.globalAlpha = s === 4 ? 1 : (s === 2 ? 1 : .32); tank(c, 560, 350, 1.15); c.globalAlpha = s === 4 ? 1 : (s === 3 ? 1 : .32); salt(c, 900, 380, 1.2); c.restore();
  pill(c, '헬륨 풍선', 210, 600, '#fff', 34); pill(c, '산소 통', 560, 600, '#fff', 34); pill(c, '소금', 900, 600, '#fff', 34);
  pill(c, s < 4 ? '무엇으로 이루어졌을까?' : '아주 크게 들여다본다면?', 560, 716, '#ffd60a', 40);
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), i;
  if (s === 1) { [['He', '헬륨'], ['Ne', '네온'], ['Ar', '아르곤']].forEach(function (v, j) { var x = 200 + j * 360; panel(c, x - 165, 120, 330, 440); [[-70, -90], [50, -40], [-30, 70], [70, 130]].forEach(function (p, m) { K.ball(c, x + p[0] + Math.sin(t * 1.5 + m + j) * 12, 340 + p[1] + Math.cos(t * 1.2 + m) * 10, 36, K.COL[v[0]], v[0]); }); T(c, v[1], x, 620, '#fff', 36); }); pill(c, '원자가 하나씩 따로', 560, 718, '#ffd60a', 40); }
  if (s === 2) { [['O2', '산소', 'O<sub>2</sub>'], ['H2O', '물'], ['CO2', '이산화 탄소']].forEach(function (v, j) { var x = 200 + j * 360; panel(c, x - 165, 120, 330, 440); [[-20, -120, .4], [30, 10, -.6], [-15, 135, .2]].forEach(function (p, m) { K.mole(c, v[0], x + p[0] + Math.sin(t * 1.4 + m + j) * 10, 340 + p[1], 38, p[2] + Math.sin(t + m) * .1); }); T(c, v[1], x, 620, '#fff', 36); }); pill(c, ok(1) ? '원자가 붙어 생긴 분자' : '원자가 붙어 생긴 입자', 560, 718, '#ffd60a', 40); }
  if (s === 3) { [['O2', '산소', 280, 250], ['O3', '오존', 840, 250], ['H2O', '물', 280, 540], ['H2O2', '과산화 수소', 840, 540]].forEach(function (v) { panel(c, v[2] - 250, v[3] - 130, 500, 260); K.mole(c, v[0], v[2], v[3] - 30, 46, Math.sin(t + v[2]) * .12); T(c, v[1], v[2], v[3] + 100, '#fff', 34); }); pill(c, '원자의 종류나 수가 다르면 다른 입자', 560, 724, '#ffd60a', 36); }
  if (s === 4) { K.particle(c, 300, 340, 11, 10, 200, t); K.particle(c, 820, 340, 17, 18, 200, t); K.ionText(c, 300, 640, 'Na', 1, 60, '#ffd60a'); K.ionText(c, 820, 640, 'Cl', -1, 60, '#ffd60a'); pill(c, ok(2) ? '전하를 띤 입자, 이온' : '전하를 띤 입자', 560, 726, '#ffd60a', 38); T(c, '전자가 모자라 (+)', 300, 90, '#ff9d8f', 32); T(c, '전자가 남아 (−)', 820, 90, '#9fd3ff', 32); }
  if (s >= 5) { K.lattice(c, 'NaCl', 560, 340, 50, 7, 5); pill(c, '번갈아 규칙 있게 배열', 560, 666, '#ffd60a', 38); pill(c, '한 쌍씩 떨어진 덩어리가 아니에요', 560, 732, '#ff9d8f', 34); }
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  function counts(x, p, e) { T(c, '양성자 ' + p + ' · 전자 ' + e, x, 620, '#fff', 34, 'center', 800, 500); var q = p - e; T(c, '전하의 합 ' + (q ? (q > 0 ? '+' : '−') + Math.abs(q) : '0'), x, 674, '#ffd60a', 36); }
  function fly(x1, y1, x2, y2) { var f = Math.min(1, (t % 3.2) / 2.2); EL4.bead(c, 'e', x1 + (x2 - x1) * f, y1 + (y2 - y1) * f - Math.sin(f * 3.14159) * 70, 18); return f >= 1; }
  if (s === 1) { K.particle(c, 560, 340, 11, 11, 230, t); counts(560, 11, 11); T(c, '나트륨 원자', 560, 70, '#fff', 40); pill(c, '(+)와 (−)의 양이 같아 중성', 560, 736, '#7cf29a', 36); }
  if (s === 2) { var gone = (t % 3.2) / 2.2 >= 1; K.particle(c, 420, 340, 11, 10, 230, t); if (!gone) fly(560, 230, 960, 180); else EL4.bead(c, 'e', 960, 180, 18); counts(420, 11, 10); T(c, '전자 1개를 잃으면', 420, 70, '#fff', 40); K.ionText(c, 930, 420, 'Na', 1, 90, '#ffd60a'); pill(c, ok(3) ? '(+)전하를 띤 양이온' : '(+)전하를 띤 이온', 560, 736, '#ff9d8f', 38); }
  if (s === 3) { var got = (t % 3.2) / 2.2 >= 1; K.particle(c, 660, 340, 17, got ? 18 : 17, 230, t); if (!got) fly(140, 180, 520, 260); counts(660, 17, 18); T(c, '염소 원자가 전자 1개를 얻으면', 620, 70, '#fff', 38); K.ionText(c, 170, 420, 'Cl', -1, 90, '#ffd60a'); pill(c, ok(4) ? '(−)전하를 띤 음이온' : '(−)전하를 띤 이온', 560, 736, '#9fd3ff', 38); }
  if (s >= 4) { [[290, 11, 10, 'Na', 1], [830, 17, 18, 'Cl', -1]].forEach(function (v) { K.particle(c, v[0], 320, v[1], v[2], 200, t); ring(c, t, v[0], 320, 66); K.ionText(c, v[0], 600, v[3], v[4], 60, '#fff'); }); pill(c, ok(5) ? '원자핵의 양성자 수는 그대로' : '무엇이 그대로일까?', 560, 706, '#ffd60a', 40); }
});
concept('sc-c3', '#c3Cv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s <= 2) { var sym = s === 1 ? 'Mg' : 'Na'; K.ionText(c, 560, 420, sym, s === 1 ? 2 : 1, 280, '#fff');
    if (s === 1) { seg(c, 330, 600, 420, 450, '#9fd3ff', 5); pill(c, '원소 기호', 300, 660, '#9fd3ff', 38); seg(c, 790, 190, 732, 270, '#ffd08f', 5); pill(c, '전자 수', 800, 150, '#ffd08f', 38); seg(c, 940, 400, 800, 320, '#c9a7ff', 5); pill(c, '전하의 종류', 940, 450, '#c9a7ff', 36); pill(c, '전자 2개를 잃은 마그네슘', 700, 720, '#ffd60a', 36); }
    else { pill(c, '1개일 때는 1을 쓰지 않아요', 560, 600, '#ffd60a', 42); } return; }
  if (s === 3) { [['Na', 1, '나트륨 이온'], ['Ca', 2, '칼슘 이온'], ['Li', 1, '리튬 이온']].forEach(function (v, i) { var y = 140 + i * 190; panel(c, 40, y - 80, 500, 160, '#ff9d8f'); K.ionText(c, 150, y + 26, v[0], v[1], 76, '#fff'); T(c, v[2], 370, y + 14, '#fff', 34, 'center', 800, 300); });
    [['Cl', -1, '염화 이온'], ['O', -2, '산화 이온'], ['S', -2, '황화 이온']].forEach(function (v, i) { var y = 140 + i * 190; panel(c, 580, y - 80, 500, 160, '#9fd3ff'); K.ionText(c, 690, y + 26, v[0], v[1], 76, '#fff'); T(c, v[2], 910, y + 14, '#fff', 34, 'center', 800, 300); });
    pill(c, '원소 이름 + 이온', 290, 700, '#ff9d8f', 34); pill(c, '~화 이온 (「소」는 빼요)', 830, 700, '#9fd3ff', 34); return; }
  panel(c, 40, 120, 500, 460); panel(c, 580, 120, 500, 460);
  c.save(); c.translate(290, 320); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p) { E.atom(c, 'H', p[0] * 66, p[1] * 66, 58); }); E.atom(c, 'N', 0, 0, 58); c.restore();
  E.atom(c, 'H', 902, 320, 66); E.atom(c, 'O', 810, 320, 78);
  K.formula(c, 290, 500, [['NH', 0], ['4', -1], ['+', 1]], 70); K.formula(c, 830, 500, [['OH', 0], ['−', 1]], 70);
  T(c, '암모늄 이온', 290, 640, '#fff', 36); T(c, '수산화 이온', 830, 640, '#fff', 36); pill(c, '여러 원자가 붙은 채 전하를 띠기도 해요', 560, 724, '#ffd60a', 36);
});

/* 풍선 · 산소통 · 소금 그릇 (알갱이 이름은 쓰지 않음) */
function balloon(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); c.strokeStyle = '#cfd8e3'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 96); c.bezierCurveTo(-24, 140, 26, 170, -4, 230); c.stroke(); var g = c.createRadialGradient(-32, -46, 6, 0, 0, 120); g.addColorStop(0, '#ffd9d4'); g.addColorStop(.5, '#ef5a54'); g.addColorStop(1, '#8e1f25'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 90); c.bezierCurveTo(-60, 62, -92, 18, -92, -28); c.bezierCurveTo(-92, -84, -50, -122, 0, -122); c.bezierCurveTo(50, -122, 92, -84, 92, -28); c.bezierCurveTo(92, 18, 60, 62, 0, 90); c.fill(); c.fillStyle = '#b3323a'; c.beginPath(); c.moveTo(0, 88); c.lineTo(-11, 104); c.quadraticCurveTo(0, 99, 11, 104); c.closePath(); c.fill(); c.restore(); }
function tank(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); var g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#1d6b46'); g.addColorStop(.35, '#7fd9a8'); g.addColorStop(1, '#14523a'); c.fillStyle = g; c.beginPath(); c.moveTo(-60, 190); c.lineTo(-60, -70); c.bezierCurveTo(-60, -125, -30, -135, -20, -138); c.lineTo(20, -138); c.bezierCurveTo(30, -135, 60, -125, 60, -70); c.lineTo(60, 190); c.quadraticCurveTo(0, 208, -60, 190); c.fill(); bx(c, -20, -172, 40, 36, 6, '#aeb6c2', '#4c5561', 2); bx(c, -36, -196, 72, 22, 11, '#c9d2de', '#4c5561', 2); bx(c, -44, -10, 88, 60, 8, '#fff'); T(c, '산소', 0, 31, '#14523a', 30); c.restore(); }
function salt(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = '#f4f6f9'; c.beginPath(); c.moveTo(-108, 40); c.quadraticCurveTo(-50, -10, -6, -70); c.quadraticCurveTo(8, -88, 24, -66); c.quadraticCurveTo(62, -10, 108, 40); c.closePath(); c.fill(); for (var i = 0; i < 46; i++) { var a = ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*150) - 75, b = 34 - (((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*80)) * (1 - Math.abs(a) / 90); c.save(); c.translate(a, b); c.rotate(i); c.fillStyle = i % 3 ? '#dfe6ee' : '#fff'; c.strokeStyle = 'rgba(90,110,135,.45)'; c.lineWidth = 1; c.fillRect(-5, -5, 10, 10); c.strokeRect(-5, -5, 10, 10); c.restore(); } var g = c.createLinearGradient(0, 40, 0, 120); g.addColorStop(0, '#6f86ad'); g.addColorStop(1, '#33456a'); c.fillStyle = g; c.beginPath(); c.moveTo(-124, 38); c.lineTo(124, 38); c.bezierCurveTo(112, 92, 72, 122, 0, 122); c.bezierCurveTo(-72, 122, -112, 92, -124, 38); c.fill(); c.strokeStyle = '#cfd8e3'; c.lineWidth = 4; c.beginPath(); c.moveTo(-124, 38); c.lineTo(124, 38); c.stroke(); c.restore(); }
/* 표지: 풍선 · 산소통 · 소금 (입자·전하 표시는 그리지 않음) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b2b4d'); g.addColorStop(1, '#060a14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (var i = 0; i < 60; i++) { c.fillStyle = 'rgba(255,255,255,' + (.15 + .35 * Math.abs(Math.sin(t * .8 + i))) + ')'; c.beginPath(); c.arc(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*1920), ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*720), 1.8, 0, TAU); c.fill(); }
  balloon(c, 1190 + Math.sin(t * .5) * 16, 270 + Math.sin(t * .9) * 14, 1.45); tank(c, 1490, 440, 1.35); salt(c, 1735, 580, 1.05);
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); var x = w / 2; K.ball(c, x - 170, 100 + Math.sin(t * 2) * 10, 40, K.COL.He, 'He'); K.mole(c, 'O2', x, 100 - Math.sin(t * 2) * 10, 30, .3); K.ball(c, x + 150, 100 + Math.sin(t * 2 + 1) * 10, 40, ['#e8d2ff', '#9b62dd', '#4b2384'], 'Na⁺'); T(c, '원자', x - 170, 205, '#fff', 28); T(c, '분자', x, 205, '#fff', 28); T(c, '이온', x + 150, 205, '#fff', 28); T(c, '입자 세 가지', x, 285, '#ffd60a', 32); },
  function (c, w, h, t) { endBg(c, w, h); K.particle(c, w * .28, 130, 11, 10, 100, t); K.particle(c, w * .72, 130, 17, 18, 100, t); var f = (t % 2.4) / 1.8; if (f < 1) EL4.bead(c, 'e', w * .34 + w * .32 * f, 60 - Math.sin(f * 3.14) * 30, 12); T(c, '전자만 옮겨 가요', w / 2, 285, '#ffd60a', 32); },
  function (c, w, h, t) { endBg(c, w, h); K.ionText(c, w * .18, 160, 'Na', 1, 58); K.ionText(c, w * .5, 160, 'Mg', 2, 58); K.ionText(c, w * .83, 160, 'O', -2, 58); T(c, '기호 오른쪽 위에 전하', w / 2, 285, '#ffd60a', 32, 'center', 800, w - 20); }
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,3,1.4);if(k===0){EndFx.ring(c,0.251*w,0.397*h,0.040*w,t)}if(k===1){EndFx.ring(c,0.576*w,0.394*h,0.057*w,t)}if(k===2){EndFx.ring(c,0.878*w,0.394*h,0.057*w,t)}});
