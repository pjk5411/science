/* 식물과 에너지 4차시 「광합성과 호흡의 관계」 · 장면 그림과 실험 연결
   실험: pl4-core.js 의 PL4.createModel · createBright. 그림 도구는 PL1·PL3·PL4.
   과학 약속: 낮에도 호흡은 일어난다. 겉으로 드나드는 기체는 두 과정의 차이다. 정답 낱말은 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-match','#mtCv','#mtLog','#mtRe',function(){return PL4.createModel()});
bindLab('sc-bright','#brCv','#brLog','#brRe',function(){return PL4.createBright()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
var P = PL1, L = PL3, M = PL4, T = P.T, bx = P.box;
function sky(c, x, w, H, night) { c.fillStyle = P.lg(c, 0, 0, 0, H, night ? [[0, '#0d1430'], [1, '#27355e']] : [[0, '#3f7fb8'], [1, '#a9cfe2']]); c.fillRect(x, 0, w, H); }
function moon(c, x, y, r, bg) { c.fillStyle = '#f2efd5'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.fillStyle = bg; c.beginPath(); c.arc(x - r * .4, y - r * .28, r * .9, 0, TAU); c.fill(); }
/* 방향이 있는 물질 알갱이 흐름 : (x1,y1) → (x2,y2) */
function flow(c, id, x1, y1, x2, y2, t, n, k) { for (var i = 0; i < n; i++) { var f = (t * .22 + i / n) % 1; M.mol(c, id, x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, k || 1); } }
concept('sc-look', '#lkCv', function (c, W, H, s, t) {
  sky(c, 0, W, 560, false); P.sun(c, 1030, 90, 46, t); L.soilBg(c, 0, 560, W, 200);
  L.plant(c, 560, 560, 1.42, t);
  if (s === 1 || s >= 3) { bx(c, 24, 150, 340, 220, 24, 'rgba(8,18,30,.9)', '#7cf29a', 4); T(c, '광합성', 194, 214, '#7cf29a', 46); T(c, '빛이 있을 때', 194, 272, '#fff', 30, 'center', 800, 300); T(c, '양분을 만들어요', 194, 326, '#fff', 30, 'center', 800, 300); }
  if (s >= 2) { bx(c, 756, 280, 340, 220, 24, 'rgba(8,18,30,.9)', '#ff9d8f', 4); T(c, '호흡', 926, 344, '#ff9d8f', 46); T(c, '늘', 926, 402, '#fff', 30); T(c, '에너지를 얻어요', 926, 456, '#fff', 30, 'center', 800, 300); }
  if (s >= 3) { c.fillStyle = 'rgba(8,12,20,.92)'; c.beginPath(); c.arc(560, 674, 66, 0, TAU); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.stroke(); T(c, '?', 560, 704, '#ffd60a', 88); }
});
concept('sc-c1', '#c1Cv', function (c, W, H, s, t, ok) {
  bx(c, 30, 190, 370, 380, 60, '#2f6b45', '#a9d98a', 8); bx(c, 720, 190, 370, 380, 60, '#6d3d2c', '#ffb08a', 8);
  c.fillStyle = '#62b34a'; c.beginPath(); c.ellipse(215, 420, 135, 78, -.15, 0, TAU); c.fill(); c.strokeStyle = '#d6f0b8'; c.lineWidth = 4; c.stroke();
  for (var i = -2; i <= 2; i++) { bx(c, 215 + i * 42 - 15, 388 + Math.abs(i) * 6, 30, 66 - Math.abs(i) * 8, 8, '#2f7a33', '#9ad77a', 2); }
  c.fillStyle = '#c9643a'; c.beginPath(); c.ellipse(905, 420, 135, 78, -.12, 0, TAU); c.fill(); c.strokeStyle = '#ffc9a6'; c.lineWidth = 6; c.stroke();
  c.strokeStyle = '#8f3d1f'; c.lineWidth = 9; c.lineCap = 'round'; for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(905 + i * 34, 420 + (i % 2 ? 1 : -1) * 56); c.quadraticCurveTo(925 + i * 34, 420, 905 + i * 34, 420 - (i % 2 ? 1 : -1) * 12); c.stroke(); }
  T(c, '광합성', 215, 256, '#fff', 44); T(c, '엽록체', 215, 540, '#d6f0b8', 30); T(c, '호흡', 905, 256, '#fff', 44); T(c, '마이토콘드리아', 915, 540, '#ffd9c2', 30, 'center', 800, 250);
  if (s >= 1) {
    arrow(c, 300, 180, 812, 180, '#7cf29a', 14);
    flow(c, 'glu', 330, 130, 660, 130, t, 3, 1.1); flow(c, 'o2', 440, 76, 770, 76, t, 3, 1.1);
    bx(c, 368, 214, 384, 70, 16, 'rgba(8,12,20,.92)', '#7cf29a', 3); T(c, (ok(1) ? '포도당' : '?') + ' · 산소', 560, 262, '#b7f2a8', 36, 'center', 900, 360);
  }
  if (s >= 2) {
    arrow(c, 820, 600, 308, 600, '#ff9d8f', 14);
    flow(c, 'co2', 790, 648, 460, 648, t, 3, 1.1); flow(c, 'h2o', 660, 704, 330, 704, t, 3, 1.15);
    bx(c, 368, 496, 384, 70, 16, 'rgba(8,12,20,.92)', '#ff9d8f', 3); T(c, (ok(2) ? '이산화 탄소' : '?') + ' · 물', 560, 544, '#ffc2a3', 36, 'center', 900, 360);
  }
  if (s >= 3) { bx(c, 390, 340, 340, 100, 20, '#10202e', '#9fd3ff', 3); T(c, '남으면 밖으로', 560, 382, '#cfe0ff', 30, 'center', 800, 312); T(c, '모자라면 밖에서', 560, 424, '#cfe0ff', 30, 'center', 800, 312); }
});
concept('sc-c2', '#c2Cv', function (c, W, H, s, t, ok) {
  var X = [20, 220, 670, 1100], rows = ['에너지', '물질', '곳', '때'], Y = [130, 290, 450, 610];
  bx(c, 220, 24, 444, 92, 18, '#245a3a', '#a9d98a', 3); T(c, '광합성', 442, 86, '#fff', 46);
  bx(c, 676, 24, 424, 92, 18, '#6d3d2c', '#ffb08a', 3); T(c, '호흡', 888, 86, '#fff', 46);
  var show = [s >= 1, s >= 1, s >= 3, s >= 4];
  rows.forEach(function (r, i) {
    var hi = (i === 0 && (s === 1 || s === 2)) || (i === 2 && s === 3) || (i === 3 && s === 4);
    bx(c, 20, Y[i], 184, 140, 18, '#1c2d44', hi ? '#ffd60a' : '#55708f', hi ? 5 : 2); T(c, r, 112, Y[i] + 86, '#cfe0ff', 36);
    bx(c, 220, Y[i], 444, 140, 18, '#132438', hi ? '#ffd60a' : '#3f6a50', hi ? 5 : 2); bx(c, 676, Y[i], 424, 140, 18, '#132438', hi ? '#ffd60a' : '#7a5344', hi ? 5 : 2);
  });
  function two(a, b, x, y, col) { T(c, a, x, y + 62, col, 34, 'center', 800, 400); if (b) T(c, b, x, y + 112, col, 34, 'center', 800, 400); }
  if (s >= 1) { two('빛에너지를', '흡수', 442, Y[0], '#ffd60a'); two('이산화 탄소, 물', '→ 포도당, 산소', 442, Y[1], '#fff'); two('포도당, 산소', '→ 이산화 탄소, 물', 888, Y[1], '#fff'); }
  if (s >= 2) two((ok(3) ? '분해' : '?') + '해서', '에너지를 얻음', 888, Y[0], '#ffd60a');
  if (show[2]) { two('엽록체가', '있는 세포', 442, Y[2], '#fff'); two('살아 있는', '모든 세포', 888, Y[2], '#fff'); }
  if (show[3]) { two('빛이 있을 때', '', 442, Y[3] + 26, '#fff'); two('낮에도 밤에도', '', 888, Y[3] + 26, '#fff'); }
});
/* 겉으로 드나드는 기체 : mode 1 낮 · -1 밤(또는 광합성 < 호흡) · 0 같음 */
function leafScene(c, x, y, w, h, mode, night, t, name) {
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, 18); c.clip();
  sky(c, x, w, y + h, night);
  if (night) moon(c, x + w - 56, y + 56, 30, '#131c3e'); else P.sun(c, x + w - 56, y + 56, 28, t);
  P.leaf(c, x + w * .3, y + h * .74, w * .42, w * .29, -.5, { shadow: true });
  c.restore();
  bx(c, x, y, w, h, 18, null, '#9fb6d6', 3);
  T(c, name, x + 24, y + 48, '#fff', 32, 'left', 900, w - 130);
}
function io(c, x, y, w, h, mode, t, say) {
  /* 잎 왼쪽에 들어가는 기체, 오른쪽에 나가는 기체 */
  var inId = mode > 0 ? 'co2' : 'o2', outId = mode > 0 ? 'o2' : 'co2', nm = { o2: '산소', co2: '이산화 탄소' }, col = { o2: '#ffb4a8', co2: '#e5ecff' };
  if (!mode) { T(c, '드나드는 것이 없어 보여요', x + w / 2, y + h - 30, '#ffd60a', 30, 'center', 900, w - 30); return; }
  arrow(c, x + w * .05, y + h * .34, x + w * .31, y + h * .5, col[inId], 9); flow(c, inId, x + w * .06, y + h * .28, x + w * .3, y + h * .43, t, 2, .85);
  arrow(c, x + w * .69, y + h * .5, x + w * .95, y + h * .34, col[outId], 9); flow(c, outId, x + w * .7, y + h * .43, x + w * .94, y + h * .28, t, 2, .85);
  bx(c, x + 12, y + h - 66, w - 24, 54, 12, 'rgba(8,12,20,.92)');
  T(c, '들어감: ' + nm[inId], x + w * .27, y + h - 29, col[inId], 25, 'center', 800, w * .46);
  T(c, '나감: ' + (say ? nm[outId] : '?'), x + w * .75, y + h - 29, col[outId], 25, 'center', 800, w * .46);
}
concept('sc-c3', '#c3Cv', function (c, W, H, s, t, ok) {
  var cell = [[20, 20], [570, 20], [20, 392]];
  if (s >= 1) { leafScene(c, 20, 20, 530, 350, 1, false, t, '밝은 낮'); io(c, 20, 20, 530, 350, 1, t, ok(4)); }
  if (s >= 2) { leafScene(c, 570, 20, 530, 350, -1, true, t, '밤'); io(c, 570, 20, 530, 350, -1, t, true); }
  if (s >= 3) {
    c.save(); c.globalAlpha = 1;
    leafScene(c, 20, 392, 530, 348, 0, false, t, '약한 빛: 두 양이 같음'); c.fillStyle = 'rgba(8,12,30,.35)'; c.beginPath(); c.roundRect(22, 456, 526, 282, 16); c.fill(); io(c, 20, 392, 530, 348, 0, t);
    c.restore();
  }
  if (s >= 1) {
    bx(c, 570, 392, 530, 348, 18, '#132438', '#ffd60a', s >= 4 ? 5 : 2);
    var bars = s >= 3 ? [['밝은 낮', 8], ['약한 빛', 3], ['밤', 0]] : s >= 2 ? [['밝은 낮', 8], ['밤', 0]] : [['밝은 낮', 8]];
    T(c, '속에서 일어나는 정도', 835, 436, '#cfe0ff', 30);
    bars.forEach(function (b, i) { var y = 454 + i * 66; T(c, b[0], 590, y + 40, '#fff', 27, 'left', 800, 130); if (b[1]) bx(c, 736, y + 4, b[1] * 40, 24, 6, '#7cf29a'); else T(c, '0', 742, y + 26, '#b7f2a8', 24, 'left'); bx(c, 736, y + 33, 3 * 40, 24, 6, '#ff9d8f'); });
    bx(c, 610, 660, 28, 20, 4, '#7cf29a'); T(c, '광합성', 648, 679, '#b7f2a8', 26, 'left'); bx(c, 820, 660, 28, 20, 4, '#ff9d8f'); T(c, '호흡', 858, 679, '#ffc2a3', 26, 'left');
    if (s >= 4) T(c, '겉 = 두 양의 ' + (ok(5) ? '차이' : '?'), 835, 724, '#ffd60a', 32, 'center', 900, 500);
  }
});

/* 표지: 같은 식물의 낮과 밤 (값·화살표는 그리지 않음) */
COVER = function (c, W, H, t) {
  sky(c, 0, W / 2 + 300, 640, false); sky(c, W / 2 + 300, W / 2 - 300, 640, true);
  var g = c.createLinearGradient(1140, 0, 1380, 0); g.addColorStop(0, 'rgba(13,20,48,0)'); g.addColorStop(1, 'rgba(13,20,48,1)'); c.fillStyle = g; c.fillRect(1140, 0, 120, 640);
  P.sun(c, 1040, 110, 56, t); moon(c, 1790, 120, 46, '#111a3a');
  for (var i = 0; i < 16; i++) { c.fillStyle = 'rgba(255,255,255,' + (.4 + .4 * Math.sin(t * 2 + i)) + ')'; c.fillRect(1330 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*560), 50 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*300), 4, 4); }
  L.soilBg(c, 0, 600, W, H - 600); c.fillStyle = '#3f6a34'; c.fillRect(0, 590, W, 14);
  L.plant(c, 1120, 596, 1.5, t); L.plant(c, 1610, 596, 1.5, t);
};
function endBg(c, w, h) { c.fillStyle = P.lg(c, 0, 0, 0, h, [[0, '#1d2f45'], [1, '#0b121c']]); c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); T(c, '광합성', 80, h / 2 + 10, '#7cf29a', 34); T(c, '호흡', w - 70, h / 2 + 10, '#ff9d8f', 34); arrow(c, 130, 70, w - 130, 70, '#7cf29a', 9); flow(c, 'glu', 140, 110, w - 140, 110, t, 2, 1); flow(c, 'o2', 200, 110, w - 80, 110, t, 2, 1); arrow(c, w - 130, h - 70, 130, h - 70, '#ff9d8f', 9); flow(c, 'co2', w - 140, h - 112, 140, h - 112, t, 2, 1); flow(c, 'h2o', w - 200, h - 112, 80, h - 112, t, 2, 1); },
  function (c, w, h, t) { endBg(c, w, h); P.sun(c, 66, 66, 30, t); P.leaf(c, 90, 220, 150, 100, -.55, { shadow: true }); arrow(c, 110, 96, 160, 140, '#ffd60a', 9); arrow(c, 250, 150, 330, 150, '#fff', 8); M.mol(c, 'use', w - 90, 140, 2 + .1 * Math.sin(t * 3)); T(c, '빛에너지', 120, h - 20, '#ffd60a', 32); T(c, '생명활동', w - 90, h - 20, '#ff9f43', 32); },
  function (c, w, h, t) { endBg(c, w, h); T(c, '광합성', 90, 90, '#b7f2a8', 32); T(c, '호흡', 90, 160, '#ffc2a3', 32); bx(c, 170, 68, 280, 28, 6, '#7cf29a'); bx(c, 170, 138, 110, 28, 6, '#ff9d8f'); var a = .55 + .45 * Math.sin(t * 3); c.save(); c.globalAlpha = a; bx(c, 280, 66, 170, 32, 6, null, '#ffd60a', 5); c.restore(); T(c, '밖으로 드나드는 몫', 320, 236, '#ffd60a', 32); arrow(c, 362, 108, 334, 196, '#ffd60a', 6); }
];
}catch(e){console.error(e)}
runScenes();
