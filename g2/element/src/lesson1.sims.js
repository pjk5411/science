/* 물질의 구성 1차시 「물질을 이루는 성분」 · 장면 그림과 실험 연결
   실험: el1-core.js 의 EL1.createSplit · createSort.
   과학 약속: 입자 모형은 실제 모습이 아님, 수소·산소 기체는 2개씩 붙은 알갱이, 표지·도입·예상 화면에는 답(입자·기체 이름)을 그리지 않음.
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
bindLab('sc-split','#spCv','#spLog','#spRe',function(){return EL1.createSplit()});
bindLab('sc-sort','#soCv','#soLog','#soRe',function(){return EL1.createSort()});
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

var E = EL1, T = E.T, bx = E.box;
/* 컵에 담긴 물 */
function glass(c, x, y, w, h, t) {
  c.save();
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * .1, y + h); c.quadraticCurveTo(x + w / 2, y + h + w * .09, x + w * .9, y + h); c.lineTo(x + w, y); c.closePath();
  c.fillStyle = 'rgba(210,235,255,.08)'; c.fill(); c.save(); c.clip();
  var top = y + h * .22, g = c.createLinearGradient(0, top, 0, y + h); g.addColorStop(0, 'rgba(120,200,255,.55)'); g.addColorStop(1, 'rgba(30,100,190,.75)');
  c.fillStyle = g; c.beginPath(); c.moveTo(x - 20, top); for (var i = 0; i <= 20; i++) c.lineTo(x + w * i / 20, top + Math.sin(i * .9 + t * 2) * h * .012); c.lineTo(x + w + 20, top); c.lineTo(x + w + 20, y + h + 60); c.lineTo(x - 20, y + h + 60); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = w * .02;
  for (var k = 0; k < 3; k++) { c.beginPath(); var yy = top + h * (.22 + k * .22); for (var j = 0; j <= 20; j++) c[j ? 'lineTo' : 'moveTo'](x + w * j / 20, yy + Math.sin(j * .7 + t * 1.3 + k * 2) * h * .03); c.stroke(); }
  c.restore();
  c.strokeStyle = 'rgba(230,245,255,.85)'; c.lineWidth = 6; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = w * .035; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + w * .12, y + h * .08); c.lineTo(x + w * .18, y + h * .82); c.stroke();
  c.restore();
}
function lens(c, x, y, r, t) {
  c.save(); c.lineCap = 'round'; c.strokeStyle = '#8a6a45'; c.lineWidth = r * .24; c.beginPath(); c.moveTo(x + r * .72, y + r * .72); c.lineTo(x + r * 1.55, y + r * 1.55); c.stroke();
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.save(); c.clip(); var g = c.createLinearGradient(x, y - r, x, y + r); g.addColorStop(0, '#6fc0f5'); g.addColorStop(1, '#2368b5'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = r * .07; for (var k = -2; k < 3; k++) { c.beginPath(); for (var j = 0; j <= 16; j++) c[j ? 'lineTo' : 'moveTo'](x - r + j * r / 8, y + k * r * .36 + Math.sin(j * .7 + t * 1.6 + k) * r * .06); c.stroke(); } c.restore();
  c.strokeStyle = '#d8e2ee'; c.lineWidth = r * .1; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.restore();
}
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s === 1) {
    pill(c, '옛날 사람들이 생각한 「바탕」', 560, 80, '#ffd60a', 40);
    var nm = ['물', '불', '공기', '흙'], col = ['#2f7fd0', '#d4531f', '#5f8fa8', '#8a6337'];
    nm.forEach(function (n, i) {
      var x = 90 + i * 250; bx(c, x, 190, 210, 320, 24, col[i], '#fff', 3);
      var cx = x + 105, cy = 320;
      if (i === 0) { c.fillStyle = '#cfeaff'; c.beginPath(); c.moveTo(cx, cy - 80); c.bezierCurveTo(cx + 70, cy + 10, cx + 60, cy + 68, cx, cy + 68); c.bezierCurveTo(cx - 60, cy + 68, cx - 70, cy + 10, cx, cy - 80); c.fill(); }
      if (i === 1) E.flame(c, cx, cy + 60, 2.5, t);
      if (i === 2) { c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; [-44, 0, 44].forEach(function (d, k) { c.beginPath(); c.moveTo(cx - 70, cy + d); c.quadraticCurveTo(cx - 20, cy + d - 22 + Math.sin(t * 2 + k) * 8, cx + 40, cy + d); c.quadraticCurveTo(cx + 80, cy + d + 8, cx + 62, cy + d - 22); c.stroke(); }); }
      if (i === 3) { c.fillStyle = '#e0b47c'; c.beginPath(); c.moveTo(cx - 82, cy + 58); c.quadraticCurveTo(cx - 20, cy - 80, cx + 6, cy - 34); c.quadraticCurveTo(cx + 44, cy - 66, cx + 84, cy + 58); c.closePath(); c.fill(); }
      T(c, n, cx, 470, '#fff', 44);
    });
    return;
  }
  glass(c, 250, 150, 360, 500, t);
  if (s === 2) pill(c, '눈으로 보면 그냥 물', 560, 80, '#9fd3ff', 40);
  if (s >= 3) lens(c, 700, 330, 140, t);
  if (s === 3) pill(c, '확대해도 물만 보여요', 560, 80, '#7cf29a', 40);
  if (s >= 4) { pill(c, '물을 나눠 보면?', 560, 80, '#ff8a75', 44); pill(c, '?', 920, 380, '#ffd60a', 90); }
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), i;
  if (s === 1) {
    pill(c, '구리선을 아주 크게 키워 보면', 560, 70, '#ffd60a', 38);
    var g = c.createLinearGradient(0, 300, 0, 430); g.addColorStop(0, '#f0a46a'); g.addColorStop(.5, '#b35d27'); g.addColorStop(1, '#6d3412'); bx(c, 50, 320, 320, 100, 50, g);
    c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.arc(250, 370, 36, 0, TAU); c.stroke();
    c.setLineDash([10, 9]); c.beginPath(); c.moveTo(262, 335); c.lineTo(760, 160); c.moveTo(262, 405); c.lineTo(760, 600); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#132438'; c.beginPath(); c.arc(790, 380, 240, 0, TAU); c.fill(); c.stroke();
    E.model(c, 'Cu', 790, 380, 40);
    pill(c, ok(1) ? '작은 알갱이 = 원자' : '작은 알갱이 = ?', 560, 690, '#fff', 36);
    return;
  }
  /* 물 → 수소 + 산소: 원자 개수 그대로 (물 알갱이 4 → 수소 4, 산소 2) */
  var k = s === 2 ? Math.min(1, Math.max(0, (t - .6) / 3)) : 1, u = 30;
  var from = [[470, 190], [650, 190], [470, 340], [650, 340]];
  var hTo = [[170, 470], [330, 470], [170, 590], [330, 590]], oTo = [[860, 470], [860, 600]];
  function mix(a, b) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
  pill(c, k < 1 ? '물 알갱이 4개' : '물 알갱이 4개가 나뉘면', 560, 100, '#9fd3ff', 40);
  if (k <= 0) from.forEach(function (p) { E.mol(c, 'H2O', p[0], p[1], u, 0); });
  else {
    var H2 = hTo.map(function (p, i) { return mix(from[i], p); }), O2 = oTo.map(function (p, i) { return mix(from[i * 2 + 1], p); });
    H2.forEach(function (p) { E.mol(c, 'H2', p[0], p[1], u, 0); }); O2.forEach(function (p) { E.mol(c, 'O2', p[0], p[1], u, 0); });
  }
  if (k >= 1) {
    pill(c, '원자 수는 그대로', 560, 250, '#cfd8e6', 30);
    pill(c, '수소 기체', 250, 690, '#fff', 36); pill(c, '산소 기체', 860, 690, '#ff9d8f', 36);
    c.strokeStyle = '#ffd60a'; c.lineWidth = 7; c.lineCap = 'round';
    [[460, 320, 300, 420], [660, 320, 820, 420]].forEach(function (a) { arrow(c, a[0], a[1], a[2], a[3], '#ffd60a', 7); });
    if (s === 2) pill(c, ok(2) ? '분해' : '?', 560, 470, '#ffd60a', 42);
  }
  if (s === 3) { [[250, 530], [860, 535]].forEach(function (p) { ring(c, t, p[0], p[1], 150); }); pill(c, '한 종류의 원자', 560, 690, '#7cf29a', 32); }
  if (s >= 4) pill(c, ok(3) ? '원소' : '?', 560, 560, '#ff8a75', 56);
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), u = 26;
  if (s <= 2) {
    pill(c, '물 알갱이를 크게 보면', 560, 70, '#ffd60a', 38);
    E.mol(c, 'H2O', 560, 330, 120, 0);
    pill(c, '수소', 280, 560, '#fff', 36); pill(c, '산소', 560, 180, '#ff9d8f', 36); pill(c, '수소', 840, 560, '#fff', 36);
    pill(c, s === 1 ? '두 가지 원소가 결합' : (ok(4) ? '화합물' : '?'), 560, 690, '#9fd3ff', 46);
    return;
  }
  var X = [200, 560, 920], nm = ['수소 기체', '산소 기체', '물'], note = ['스스로 타요', '타는 것을 도와요', '불을 꺼요'];
  if (s === 3) {
    X.forEach(function (x, i) {
      bx(c, x - 165, 90, 330, 600, 22, i === 2 ? '#14304a' : '#17263a', i === 2 ? '#9fd3ff' : 'rgba(255,255,255,.4)', 3);
      pill(c, nm[i], x, 160, '#fff', 38);
      E.mol(c, ['H2', 'O2', 'H2O'][i], x, 250, 34, 0);
      if (i === 0) { E.flame(c, x, 530, 3, t); }
      if (i === 1) { E.flame(c, x, 540, 4.2, t); }
      if (i === 2) { E.flame(c, x - 30, 550, 1.4 * Math.max(.15, 1 - (t % 3) / 2), t); c.fillStyle = '#6fc0f5'; for (var k = 0; k < 9; k++) { var py = 350 + ((t * 190 + k * 37) % 190); c.beginPath(); c.ellipse(x - 70 + (k % 4) * 28, py, 6, 12, 0, 0, TAU); c.fill(); } }
      pill(c, note[i], x, 640, '#ffd60a', 30);
    });
    return;
  }
  [['두 기체를 섞기만 한 것', 'mixHO', 290, '#ffd08f', '혼합물'], ['물', 'H2O', 830, '#9fd3ff', '화합물']].forEach(function (v, i) {
    bx(c, v[2] - 260, 100, 520, 560, 22, '#17263a', v[3], 3);
    pill(c, v[0], v[2], 175, '#fff', 34);
    E.model(c, v[1], v[2], 400, 36);
    pill(c, ok(4) || i === 0 ? v[4] : '?', v[2], 620, v[3], 40);
  });
  pill(c, '≠', 560, 400, '#ff8a75', 60);
});
concept('sc-c3', '#c3Cv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s <= 3) {
    E.mol(c, 'H2O', 560, 330, 120, 0);
    var P = [[440, 424], [680, 424], [560, 330]];
    if (s === 1) { P.forEach(function (p, i) { dot(c, p[0], p[1] - 70, 30, '#ffd60a'); T(c, String(i + 1), p[0], p[1] - 57, '#000', 36); }); pill(c, '원자 1개, 2개, 3개', 560, 670, '#ffd60a', 44); }
    if (s === 2) { [['수소', 250, '#fff', 'H'], ['산소', 870, '#ff9d8f', 'O']].forEach(function (v) { E.atom(c, v[3], v[1], 600, 56); pill(c, v[0], v[1], 710, v[2], 34); }); pill(c, '원소 2종류', 560, 650, '#9fd3ff', 44); }
    if (s === 3) pill(c, '원자 3개 · 원소 2종류', 560, 670, '#7cf29a', 46);
    pill(c, '물 알갱이 하나', 560, 70, '#fff', 36);
    return;
  }
  [['구리', 'Cu', 190], ['철', 'Fe', 560], ['황', 'S', 930]].forEach(function (v) { bx(c, v[2] - 170, 80, 340, 300, 20, '#17283c', '#7cc4ff', 3); E.model(c, v[1], v[2], 200, 28); pill(c, v[0], v[2], 345, '#fff', 34); });
  [['메테인', 'CH4', 290], ['아세트산', 'AC', 830]].forEach(function (v) {
    bx(c, v[2] - 260, 410, 520, 320, 20, '#2a2435', '#ffbf6b', 3);
    if (v[1] === 'CH4') E.mol(c, 'CH4', v[2], 540, 48, 0);
    else { var x = v[2], y = 535, u = 38; /* CH3COOH: 탄소 2 · 수소 4 · 산소 2 */
      E.atom(c, 'H', x - 2.6 * u, y - .7 * u, u); E.atom(c, 'H', x - 2.6 * u, y + .7 * u, u); E.atom(c, 'C', x - 1.6 * u, y, u); E.atom(c, 'H', x - 1.3 * u, y + 1.25 * u, u);
      E.atom(c, 'C', x + .1 * u, y, u); E.atom(c, 'O', x + .9 * u, y - 1.45 * u, u); E.atom(c, 'O', x + 1.55 * u, y + .7 * u, u); E.atom(c, 'H', x + 2.7 * u, y + .45 * u, u); }
    pill(c, v[0], v[2], 690, '#fff', 34);
  });
});

/* 확인 문제 2: 입자 모형 네 가지 (답 표시 없음) */
(function () {
  var sv = document.getElementById('svModel'); if (!sv) return;
  var cv = document.createElement('canvas'), W = 1500, H = 220; cv.width = W * 2; cv.height = H * 2;
  var c = cv.getContext('2d'); c.scale(2, 2);
  [['(가)', 'O2'], ['(나)', 'CO2'], ['(다)', 'S'], ['(라)', 'Fe']].forEach(function (v, i) {
    var x = i * 378; bx(c, x + 4, 4, 358, 212, 18, '#12233a', 'rgba(255,255,255,.5)', 3);
    if (v[1] === 'O2') [[120, 80, .4], [250, 70, -.6], [180, 160, 1.3]].forEach(function (p) { E.mol(c, 'O2', x + p[0], p[1], 24, p[2]); });
    else if (v[1] === 'CO2') [[120, 85, .3], [250, 100, -.9], [150, 165, -.2]].forEach(function (p) { E.mol(c, 'CO2', x + p[0], p[1], 21, p[2]); });
    else if (v[1] === 'S') E.model(c, 'S', x + 205, 112, 23);
    else E.model(c, 'Fe', x + 190, 125, 24);
    T(c, v[0], x + 42, 42, '#ffd60a', 32);
  });
  var im = document.createElementNS('http://www.w3.org/2000/svg', 'image');
  im.setAttribute('href', cv.toDataURL('image/png')); im.setAttribute('width', W); im.setAttribute('height', H); sv.appendChild(im);
})();

/* 표지: 컵의 물과 천천히 움직이는 돋보기 (입자·답은 그리지 않음) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e2036'); g.addColorStop(1, '#070d18'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#3a2b20'; c.fillRect(0, 700, W, H - 700);
  glass(c, 1190, 200, 380, 510, t);
  lens(c, 1550 + Math.sin(t * .6) * 90, 400 + Math.cos(t * .8) * 60, 120, t);
  var d = (t % 2.4) / 2.4; c.fillStyle = 'rgba(160,215,255,.9)'; if (d < .6) { c.beginPath(); c.ellipse(1340, 60 + d / .6 * 250, 11, 17, 0, 0, TAU); c.fill(); }
  else { c.strokeStyle = 'rgba(190,230,255,' + (1 - d) * 2.2 + ')'; c.lineWidth = 4; c.beginPath(); c.ellipse(1340, 312, (d - .6) * 330, (d - .6) * 40, 0, 0, TAU); c.stroke(); }
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); for (var i = 0; i < 9; i++) E.atom(c, 'Cu', 128 + (i % 3) * 110 + Math.sin(t * 6 + i) * 2.5, 62 + Math.floor(i / 3) * 92 + Math.cos(t * 7 + i * 2) * 2.5, 40); },
  function (c, w, h, t) { endBg(c, w, h); [[130, 90], [330, 80], [240, 190]].forEach(function (p, i) { E.mol(c, 'O2', p[0] + Math.sin(t + i * 2) * 14, p[1] + Math.cos(t * 1.2 + i) * 12, 38, t * .4 + i); }); },
  function (c, w, h, t) { endBg(c, w, h); [[150, 90], [340, 100], [240, 205]].forEach(function (p, i) { E.mol(c, 'H2O', p[0] + Math.sin(t + i * 2) * 14, p[1] + Math.cos(t * 1.2 + i) * 12, 36, Math.sin(t * .5 + i)); }); }
];
}catch(e){console.error(e)}
runScenes();
