/* 물질의 구성 5차시 「원소를 배치한 표」 · 장면 그림과 실험 연결
   실험: el5-core.js 의 EL5.createPlace · createFind. 글씨 도구는 EL1, 원자 모형은 EL4.
   과학 약속: 원자 번호 = 양성자 수. 가로줄 = 주기, 세로줄 = 족. 수소는 1족 칸이지만 성질이 다르다고 밝힌다. 표지에는 배치(답)를 그리지 않는다.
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
bindLab('sc-place','#plCv','#plLog','#plRe',function(){return EL5.createPlace()});
bindLab('sc-find','#fiCv','#fiLog','#fiRe',function(){return EL5.createFind()});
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



var E = EL1, P = EL5, T = E.T, bx = E.box;
function card(c, z, x, y, w, ok) {
  var h = w * 1.25; bx(c, x, y, w, h, 16, '#f4f7fb', '#8aa0bd', 3);
  T(c, String(z), x + w / 2, y + h * .26, '#a8321f', Math.round(w * .2));
  T(c, P.SYM[z - 1], x + w / 2, y + h * .64, '#10233b', Math.round(w * .38));
  T(c, P.KO[z - 1], x + w / 2, y + h * .88, '#10233b', Math.round(w * (P.KO[z - 1].length > 4 ? .13 : .17)), 'center', 800, w - 8);
}
var MIX = [[11, 70, 90, -.2], [2, 330, 60, .14], [8, 600, 110, -.08], [17, 850, 70, .18], [3, 180, 330, .1], [20, 440, 300, -.16], [6, 720, 350, .08], [1, 930, 320, -.12], [13, 90, 520, .15], [10, 350, 530, -.07], [19, 640, 540, .12], [9, 870, 520, -.18]];
function mixCards(c, t, w) { MIX.forEach(function (v, i) { c.save(); c.translate(v[1] + w / 2, v[2] + w * .62 + Math.sin(t * 1.2 + i) * 7); c.rotate(v[3] + Math.sin(t * .7 + i * 2) * .04); card(c, v[0], -w / 2, -w * .62, w); c.restore(); }); }
function calendar(c, t, s) {
  bx(c, 130, 70, 860, 620, 26, '#f4f7fb', '#8aa0bd', 4); bx(c, 130, 70, 860, 96, 26, '#c4493a');
  T(c, '달력', 560, 136, '#fff', 46);
  ['일', '월', '화', '수', '목', '금', '토'].forEach(function (d, i) { T(c, d, 202 + i * 119, 224, i === 0 ? '#c4493a' : '#10233b', 34); });
  for (var n = 1; n <= 31; n++) { var k = n + 1, x = 202 + (k % 7) * 119, y = 298 + Math.floor(k / 7) * 84;
    if (s >= 2 && (n === 2 || n === 9)) { c.fillStyle = n === 2 ? '#ffd60a' : (Math.sin(t * 4) > -0.3 ? '#ffd60a' : '#ffe98a'); c.beginPath(); c.arc(x, y - 13, 36, 0, TAU); c.fill(); }
    T(c, String(n), x, y, '#10233b', 34); }
  if (s >= 2) pill(c, '7일 뒤도 같은 요일', 560, 732, '#ffd60a', 36);
}
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s <= 2) { calendar(c, t, s); return; }
  mixCards(c, t, 130);
  pill(c, s === 3 ? '원소 카드가 뒤죽박죽!' : '어떤 순서로, 어디서 줄을 바꿀까?', 560, 728, '#ffd60a', 42);
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), named = ok(1);
  EL4.atom(c, 330, 380, 11, 0, 11, 270, t, { r: 19, er: 15, still: true });
  pill(c, '나트륨 원자', 330, 74, '#fff', 40);
  T(c, '양성자 11개', 330, 710, '#ff9d8f', 42);
  if (s >= 2) { card(c, 11, 710, 170, 300, true); if (named) { ring(c, t, 860, 260, 62); pill(c, '원자 번호 11', 860, 620, '#ffd60a', 42); } else pill(c, '11 = ?', 860, 620, '#ffd60a', 42); }
  if (s >= 4) { [['번호', 265], ['기호', 410], ['이름', 500]].forEach(function (v, i) { pill(c, v[0], 640, v[1], '#7cf29a', 30); seg(c, 675, v[1] - 10, 750, v[1] - 10, '#7cf29a', 4); }); }
});
/* 1~20번 표 */
var TB = { x: 80, y: 180, cw: 57.5, ch: 100 };
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), p;
  P.table(c, { x: TB.x, y: TB.y, cw: TB.cw, ch: TB.ch, max: 20, num: true, col: function (z) {
    var q = P.pos(z), on = s === 2 ? q.p === 3 : s === 3 ? q.g === 1 : s >= 4 ? z === 11 : false;
    return on ? ['#ffd60a', '#fff', '#10233b'] : null; } });
  if (s === 1) pill(c, '번호 차례 → 줄 바꿈 → 다음 줄', 560, 690, '#ffd60a', 40);
  if (s === 2 || s >= 4) { for (p = 1; p <= 4; p++) T(c, String(p), 46, TB.y + p * TB.ch - 38, p === 3 ? '#ffd60a' : '#fff', 34); arrow(c, 90, 620, 1100, 620, '#ffd60a', 8); pill(c, ok(2) ? '가로줄 = 주기' : '가로줄', 560, 692, '#ffd60a', 40); }
  if (s >= 3) { [1, 2, 13, 14, 15, 16, 17, 18].forEach(function (g) { T(c, String(g), TB.x + (g - .5) * TB.cw, TB.y - 14 + (g === 1 || g === 18 ? 0 : TB.ch), g === 1 ? '#ffd60a' : '#fff', 27); }); }
  if (s === 3) { arrow(c, 46, 190, 46, 570, '#ffd60a', 8); pill(c, ok(3) ? '세로줄 = 족' : '세로줄', 560, 692, '#ffd60a', 40); }
  if (s >= 4) { ring(c, t, TB.x + TB.cw / 2, TB.y + 2.5 * TB.ch, 55); pill(c, ok(3) ? '11번: 3주기 1족' : '11번 나트륨의 자리', 560, 100, '#7cf29a', 40); }
});
concept('sc-c3', '#c3Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), o = { x: 38, y: 86, cw: 59, ch: 66, gap: 14 };
  o.col = function (z, q) {
    if (s === 2 && q.g === 0) return ['#7a4fb0', '#fff', '#fff'];
    if (s === 3 && (z === 3 || z === 11 || z === 19)) return ['#ffd60a', '#fff', '#10233b'];
    if (s === 3 && q.g === 1 && z > 1) return ['#6b5a12', '#ffd60a', '#fff'];
    if (s >= 4 && q.g === 17) return ['#1f7a44', '#7cf29a', '#fff'];
    return null; };
  P.table(c, o);
  if (s === 2) { [1, 18].forEach(function (g) { T(c, String(g) + '족', o.x + (g - .5) * o.cw, 62, '#ffd60a', 26); }); T(c, '1', 18, 130, '#ffd60a', 26); T(c, '7', 18, 526, '#ffd60a', 26); }
  if (s === 1) pill(c, '원소를 모두 놓은 표', 450, 50, '#ffd60a', 34);
  if (s === 3) pill(c, ok(4) ? '1족: 성질이 비슷 (수소 제외)' : '같은 세로줄', 450, 50, '#ffd60a', 34);
  if (s >= 4) pill(c, '17족도 서로 비슷해요', 450, 50, '#7cf29a', 34);
});

/* 표지: 뒤죽박죽 떠다니는 원소 카드 (배치 모양·번호 순서는 보이지 않음) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#132a45'); g.addColorStop(1, '#070d18'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[11, 1080, 120, -.2], [8, 1400, 200, .12], [2, 1700, 90, -.1], [26, 1220, 400, .14], [3, 1560, 470, -.15], [79, 1760, 360, .18], [6, 1000, 560, .08], [17, 1330, 600, -.06], [29, 1690, 590, .1], [20, 850, 600, -.12], [1, 620, 590, .15], [13, 390, 610, -.08]].forEach(function (v, i) {
    c.save(); c.translate(v[1] + 70 + Math.cos(t * .4 + i) * 12, v[2] + 80 + Math.sin(t * .7 + i * 2) * 16); c.rotate(v[3] + Math.sin(t * .5 + i) * .05); var w = v[2] >= 560 ? 100 : 130; c.globalAlpha = .92;
    bx(c, -w / 2, -w * .62, w, w * 1.25, 16, '#f4f7fb', '#8aa0bd', 3); T(c, P.SYM[v[0] - 1], 0, w * .14, '#10233b', Math.round(w * .42)); c.restore();
  });
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function mini(c, w, h, hi) { var cw = 25, ch = 46; P.table(c, { x: (w - 18 * cw) / 2, y: 40, cw: cw, ch: ch, max: 20, sym: false, col: function (z) { return hi(z) ? ['#ffd60a', '#fff', '#000'] : ['#2b4263', 'rgba(255,255,255,.4)', '#fff']; } }); }
END = [
  function (c, w, h, t) { endBg(c, w, h); var n = 1 + Math.floor(t * 4) % 20; mini(c, w, h, function (z) { return z <= n; }); T(c, '1 → 2 → 3 → …', w / 2, 272, '#ffd60a', 34); },
  function (c, w, h, t) { endBg(c, w, h); var r = Math.floor(t / 1.6) % 2 === 0; mini(c, w, h, function (z) { var q = P.pos(z); return r ? q.p === 3 : q.g === 1; }); T(c, r ? '가로줄 = 주기' : '세로줄 = 족', w / 2, 272, '#ffd60a', 34); },
  function (c, w, h, t) { endBg(c, w, h); [3, 11, 19].forEach(function (z, i) { card(c, z, 40 + i * 150, 40 + Math.sin(t * 2 + i) * 5, 116); }); T(c, '모두 1족', w / 2, 272, '#ffd60a', 34); }
];
}catch(e){console.error(e)}
runScenes();
