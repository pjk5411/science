/* 빛과 파동 3차시 「거울 속 내 모습」 실험 도구 (전역 LT3) · 교사 화면과 학생 태블릿이 같이 씀 · lt2-core.js(LT2)의 그림 도구를 빌림
   createGlass : 반투명 거울. 불 켠 양초 (가)의 상에 불 안 켠 양초 (나)를 겹쳐 상의 자리 찾기 (위에서 본 모눈 + 눈에 보이는 모습은 실제 원근 계산)
   createRays  : 거울에 빛이 닿을 곳을 끌어 두 눈에 빛을 보낸 뒤, 반사한 빛을 거울 뒤로 늘여 만나는 곳 찾기
   과학 약속: 상의 자리는 해 본 뒤에만 보임. 거울 뒤로 늘인 선은 점선(실제 빛이 아님). 눈에서 빛이 나가지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT3 = (function () {
  var TAU = 6.2832;
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al, wt) { font(c, px, wt); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px) { font(c, px); var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = 'rgba(5,10,18,.9)'; c.beginPath(); c.roundRect(x - w / 2, y - z * 1.05, w, z * 1.5, 12); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function btn(c, b, s, fill, px) { c.fillStyle = fill; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 16); c.fill(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5; c.stroke(); txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + (px || 28) * .36, '#fff', px || 28, 'center', 900); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function line(c, x1, y1, x2, y2, col, w, dash) { c.save(); if (dash) c.setLineDash(dash); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore(); }
  /* 양초: 바닥 가운데 (x,y), 키 h. lit 불꽃 */
  function candle(c, x, y, h, lit, a) {
    var w = h * .34, b = h * .68; c.save(); c.globalAlpha = a == null ? 1 : a;
    var g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#fbf2da'); g.addColorStop(1, '#bfab7e'); c.fillStyle = g; c.beginPath(); c.roundRect(x - w / 2, y - b, w, b, w * .18); c.fill();
    c.fillStyle = '#e9dcb8'; c.beginPath(); c.ellipse(x, y - b, w / 2, w * .14, 0, 0, TAU); c.fill();
    line(c, x, y - b, x, y - b - h * .07, '#4a3b22', Math.max(2, h * .035));
    if (lit) { var t = y - h * 1.04, q = y - b - h * .05; var r = c.createRadialGradient(x, q - h * .12, 1, x, q - h * .12, h * .34); r.addColorStop(0, 'rgba(255,210,110,.6)'); r.addColorStop(1, 'rgba(255,210,110,0)'); c.fillStyle = r; c.beginPath(); c.arc(x, q - h * .12, h * .34, 0, TAU); c.fill();
      c.fillStyle = '#ffb02e'; c.beginPath(); c.moveTo(x, t); c.bezierCurveTo(x + w * .55, q - h * .12, x + w * .3, q, x, q); c.bezierCurveTo(x - w * .3, q, x - w * .55, q - h * .12, x, t); c.fill();
      c.fillStyle = '#fff2b8'; c.beginPath(); c.ellipse(x, q - h * .08, w * .13, h * .07, 0, 0, TAU); c.fill(); }
    c.restore();
  }
  /* 위에서 본 눈: 가운데 (x,y), 보는 방향 an */
  function topEye(c, x, y, an, r) {
    r = r || 26; c.save(); c.translate(x, y); c.rotate(an);
    var g = c.createRadialGradient(-r * .2, -r * .3, 2, 0, 0, r); g.addColorStop(0, '#fff'); g.addColorStop(1, '#bcc6d6'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
    c.fillStyle = '#5a3d22'; c.beginPath(); c.ellipse(r * .66, 0, r * .26, r * .52, 0, 0, TAU); c.fill(); c.fillStyle = '#0a0706'; c.beginPath(); c.ellipse(r * .74, 0, r * .13, r * .27, 0, 0, TAU); c.fill();
    c.strokeStyle = '#c98f6a'; c.lineWidth = r * .22; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r * 1.06, .62, TAU - .62); c.stroke();
    c.restore();
  }
  function grid(c, x0, y0, x1, y1, s, ox) { c.strokeStyle = 'rgba(160,190,230,.16)'; c.lineWidth = 2; for (var x = ox - Math.floor((ox - x0) / s) * s; x <= x1; x += s) { c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke(); } for (var y = y0; y <= y1 + 1; y += s) { c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); } }

  /* ================= 실험 1 · 반투명 거울 ================= */
  function createGlass() {
    var M = 560, S = 50, EX = 80, EYES = [650, 440], A, B, drag, ei, done, recs, out;
    var EB = { x: 884, y: 270, w: 200, h: 58 };
    function reset() { A = { x: 410, y: 520 }; B = { x: 910, y: 430 }; drag = null; ei = 0; done = false; recs = []; out = []; }
    reset();
    function img() { return { x: 2 * M - A.x, y: A.y }; }
    function cells(d) { return Math.round(d / S * 2) / 2; }
    function judge() {
      var I = img(); done = Math.hypot(B.x - I.x, B.y - I.y) < 30;
      if (!done) return; B.x = I.x; B.y = I.y;
      var d = cells(M - A.x), k = d + ':' + Math.round(A.y / 40);
      if (recs.indexOf(k) < 0) { recs.push(k); out.push('거울 → (가) <b>' + d + '칸</b> · 거울 → (나) <b>' + d + '칸</b>, 크기 <b>같음</b>'); }
    }
    /* 눈에서 본 원근: 앞 = 오른쪽(+x), 화면 오른쪽 = 모눈의 아래(+y) */
    function proj(p) { var d = p.x - EX, k = 520 / d; return { u: 560 + k * (p.y - EYES[ei]), v: 92 + k * 170, h: k * 130 }; }
    function draw(c) {
      c.fillStyle = '#0c1420'; c.fillRect(0, 0, 1120, 760);
      c.save(); c.beginPath(); c.roundRect(20, 14, 1080, 326, 18); c.clip(); c.fillStyle = '#05080e'; c.fillRect(20, 14, 1080, 326);
      var fl = c.createLinearGradient(0, 100, 0, 340); fl.addColorStop(0, '#0d1521'); fl.addColorStop(1, '#22304a'); c.fillStyle = fl; c.fillRect(20, 120, 1080, 220);
      var I = proj(img()), P = proj(B);
      candle(c, P.u, P.v, P.h, false);
      candle(c, I.u, I.v, I.h, true, done ? .8 : .55);
      if (done) { c.strokeStyle = '#7cf29a'; c.lineWidth = 4; c.beginPath(); c.roundRect(P.u - P.h * .34, P.v - P.h * 1.12, P.h * .68, P.h * 1.2, 12); c.stroke(); }
      c.restore();
      c.strokeStyle = '#8fa4c2'; c.lineWidth = 3; c.beginPath(); c.roundRect(20, 14, 1080, 326, 18); c.stroke();
      pill(c, '눈으로 거울을 본 모습', 190, 52, '#cfe0ff', 26);
      if (done) pill(c, '(나)에 불이 켜진 것처럼 겹쳤어요!', 760, 52, '#7cf29a', 28);
      btn(c, EB, '눈 위치 바꾸기', '#2c3a4d', 26);
      grid(c, 30, 390, 1090, 720, S, M);
      var g = c.createLinearGradient(M - 7, 0, M + 7, 0); g.addColorStop(0, 'rgba(190,230,255,.85)'); g.addColorStop(1, 'rgba(120,180,220,.4)'); c.fillStyle = g; c.fillRect(M - 6, 384, 12, 340);
      pill(c, '반투명 거울', M, 374, '#bfe6ff', 26); pill(c, '위에서 본 모눈', 130, 374, '#cfe0ff', 26);
      topEye(c, EX, EYES[ei], 0); pill(c, '눈', EX, EYES[ei] + 62, '#fff', 24);
      candle(c, A.x, A.y + 34, 78, true); candle(c, B.x, B.y + 34, 78, false);
      pill(c, '(가) 불 켠 초', A.x, A.y + 74, '#ffd60a', 24); pill(c, '(나) 끌어요', B.x, B.y + 74, '#9fd3ff', 24);
      if (done) { var y = A.y; line(c, A.x, y + 8, B.x, y + 8, '#7cf29a', 4, [10, 8]); pill(c, cells(M - A.x) + '칸', (A.x + M) / 2, y - 52, '#7cf29a', 28); pill(c, cells(B.x - M) + '칸', (B.x + M) / 2, y - 52, '#7cf29a', 28); }
      pill(c, done ? '(가)를 옮겨 다시 해 봐요' : '(나)를 끌어 거울에 비친 (가)와 겹쳐요', 820, 748, '#cfe0ff', 24);
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) {
        if (inB(EB, x, y)) { ei = 1 - ei; return false; }
        if (Math.abs(x - B.x) < 50 && Math.abs(y - B.y - 10) < 75) { drag = 'B'; done = false; return true; }
        if (Math.abs(x - A.x) < 50 && Math.abs(y - A.y - 10) < 75) { drag = 'A'; done = false; return true; }
        return false;
      },
      move: function (x, y) {
        if (!drag) return; y = Math.max(420, Math.min(640, y));
        if (drag === 'A') { A.x = Math.max(260, Math.min(M - 50, x)); A.y = y; } else { B.x = Math.max(M + 50, Math.min(M + 300, x)); B.y = y; }
      },
      up: function () { if (!drag) return; if (drag === 'A') A.x = M - cells(M - A.x) * S; else judge(); drag = null; },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.length, done: done }; }
    };
  }

  /* ================= 실험 2 · 빛의 길과 상 ================= */
  function createRays() {
    var M = 640, E = [{ x: 250, y: 420 }, { x: 370, y: 640 }], O, H, drag, k, found, ext, out, t = 0;
    var BT = { x: 814, y: 650, w: 280, h: 72 };
    function reset() { O = { x: 390, y: 190 }; H = 520; drag = null; k = 0; found = [null, null]; ext = false; out = []; }
    reset();
    function I() { return { x: 2 * M - O.x, y: O.y }; }
    function goal(i) { var p = I(), e = E[i]; return p.y + (e.y - p.y) * (p.x - M) / (p.x - e.x); }
    function bm(c, a, b, al) { LT2.beam(c, a.x, a.y, b.x, b.y, al == null ? 1 : al, al ? null : t); }
    function draw(c) {
      c.fillStyle = '#0c1420'; c.fillRect(0, 0, 1120, 760);
      grid(c, 40, 80, 1080, 640, 50, M);
      var g = c.createLinearGradient(M, 0, M + 16, 0); g.addColorStop(0, '#eaf7ff'); g.addColorStop(1, '#7fa8bf'); c.fillStyle = g; c.fillRect(M, 70, 14, 620);
      for (var y = 80; y < 690; y += 30) line(c, M + 16, y, M + 34, y + 18, 'rgba(160,190,210,.55)', 3);
      pill(c, '거울', M, 52, '#bfe6ff', 28);
      var p = I();
      if (ext) {
        found.forEach(function (h) { line(c, M, h, p.x, p.y, '#9fd3ff', 4, [12, 10]); });
        candle(c, p.x, p.y + 36, 78, true, .5);
        line(c, O.x, O.y - 62, M, O.y - 62, '#7cf29a', 3); line(c, M, O.y - 62, p.x, O.y - 62, '#7cf29a', 3);
        [O.x, M, p.x].forEach(function (x) { line(c, x, O.y - 74, x, O.y - 50, '#7cf29a', 3); });
        var d = Math.round((M - O.x) / 25) / 2;
        pill(c, d + '칸', (O.x + M) / 2, O.y - 76, '#7cf29a', 26); pill(c, d + '칸', (M + p.x) / 2, O.y - 76, '#7cf29a', 26);
        pill(c, '상', p.x, p.y + 76, '#9fd3ff', 30);
      }
      found.forEach(function (h, i) { if (h == null) return; bm(c, O, { x: M, y: h }, .9); bm(c, { x: M, y: h }, E[i], .9); });
      if (!ext && found[k] == null) {
        var hp = { x: M, y: H }, ux = M - p.x, uy = H - p.y, L = Math.hypot(ux, uy), far = 420 / L;
        LT2.beam(c, O.x, O.y, M, H, 1); LT2.beam(c, M, H, M + ux * far, H + uy * far, 1);
        dot(c, hp.x, hp.y);
      }
      candle(c, O.x, O.y + 36, 78, true); pill(c, '촛불', O.x - 86, O.y + 6, '#ffd60a', 28);
      E.forEach(function (e, i) { topEye(c, e.x, e.y, Math.atan2((found[i] != null ? found[i] : goal(i)) - e.y, M - e.x)); pill(c, i ? '눈 ②' : '눈 ①', e.x - 76, e.y + 10, !ext && i === k && found[i] == null ? '#ffd60a' : '#fff', 28); });
      if (found[0] != null && found[1] != null) btn(c, BT, ext ? '늘인 선 숨기기' : '거울 뒤로 늘여 보기', ext ? '#2c3a4d' : '#0a84ff', 28);
      pill(c, found[0] != null && found[1] != null ? (ext ? '촛불을 끌어 옮겨 봐요' : '두 눈에 빛이 닿았어요') : '노란 점을 끌어 빛을 눈 ' + (k ? '②' : '①') + '에 보내요', 370, 732, '#cfe0ff', 26);
    }
    function dot(c, x, y) { c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(x, y, 20, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(); }
    return {
      reset: reset, step: function (dt) { t += dt; }, draw: draw,
      down: function (x, y) {
        if (found[0] != null && found[1] != null) {
          if (inB(BT, x, y)) { ext = !ext; if (ext) out.push('늘인 두 선이 <b>한 점</b>에서 만남 · 거울까지 <b>' + Math.round((M - O.x) / 25) / 2 + '칸</b>씩'); return false; }
          if (Math.hypot(x - O.x, y - O.y) < 80) { drag = 'O'; return true; }
          return false;
        }
        if (Math.abs(x - M) < 70) { drag = 'H'; H = Math.max(90, Math.min(680, y)); return true; }
        return false;
      },
      move: function (x, y) {
        if (drag === 'H') H = Math.max(90, Math.min(680, y));
        else if (drag === 'O') { O.x = Math.max(240, Math.min(M - 80, x)); O.y = Math.max(160, Math.min(300, y)); found = [goal(0), goal(1)]; }
      },
      up: function () {
        if (drag === 'H' && Math.abs(H - goal(k)) < 18) { found[k] = goal(k); out.push('눈 ' + (k ? '②' : '①') + ': 촛불 → 거울에서 <b>반사</b> → 눈'); if (k === 0) { k = 1; H = 300; } }
        else if (drag === 'O' && ext) out.push('촛불을 옮겨도 늘인 선은 거울 뒤 <b>' + Math.round((M - O.x) / 25) / 2 + '칸</b>에서 만남');
        drag = null;
      },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: (found[0] != null ? 1 : 0) + (found[1] != null ? 1 : 0) + (ext ? 1 : 0) }; }
    };
  }
  return { createGlass: createGlass, createRays: createRays, candle: candle, topEye: topEye, grid: grid };
})();
if (typeof window !== 'undefined') window.LT3 = LT3;
