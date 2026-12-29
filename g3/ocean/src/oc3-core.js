/* 수권과 해수의 순환 3차시 「위도와 깊이에 따른 해수의 온도」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   OC3.createSST  : 해수면 수온 지도 — 수온계 핀을 끌어 바다 여러 곳의 해수면 수온을 재고 기록 → [등수온선 보기]
   OC3.createBeam : 손전등 모의실험 — 같은 굵기의 햇빛 다발을 위아래로 끌어 위도마다 비추는 넓이와 한 칸이 받는 에너지 비교
   OC3.createDive : 깊이 따라 내려가기 — 배에서 수온계를 끌어 내리며 깊이별 수온을 재고 그래프에 찍은 뒤, 경계선 두 개로 층 나누기
   OC3.column     : 혼합층·수온 약층·심해층 단면 그림(개념 장면·정리가 같이 씀) · OC3.sst(lon, lat) · OC3.prof(site, depth)
   과학 약속 (지도서 2-1)
   - 해수면 수온은 태양 복사 에너지의 영향 → 저위도에서 높고 고위도로 갈수록 낮음, 등수온선은 대체로 위도와 나란함
     (해류·수륙 분포 때문에 굽은 곳이 있음). 저위도가 따뜻한 까닭은 태양과 가까워서가 아니라 햇빛이 더 높이(수직에 가깝게) 비쳐
     같은 넓이에 에너지가 많이 오기 때문(지구–태양 거리에 비해 위도에 따른 거리 차이는 아주 작음).
   - 지도 수온은 실제 관측 분포를 단순하게 만든 예시값: T = −1.8 + 30·cos²(위도) + 해류 영향(쿠로시오·멕시코 만류 +, 캘리포니아·페루·벵겔라·카나리아 −).
   - 깊이별 수온(예시, 중위도는 지도서 그림 3-5 모양): 혼합층(바람에 섞여 거의 일정) → 수온 약층(깊어질수록 급격히 낮아짐, 대류가 일어나지 않는 안정한 층)
     → 심해층(햇빛이 닿지 않아 낮고 거의 일정, 위도에 따른 차이도 거의 없음). 중위도 경계 약 150 m·1000 m, 저위도 약 70 m·1000 m.
   - 결과(수온 숫자·그래프 점·등수온선·층 이름)는 재거나 누른 뒤에만 보인다. 색만으로 구분하지 않고 숫자·이름을 함께 쓴다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, W = 1120, H = 760, D2R = Math.PI / 180;
  var EG = new Image(); EG.src = '../../assets/img/earth-globe.png';   /* AI 천체 PNG: 지구 (재사용) */
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function inB(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, hot, px) {
    c.fillStyle = hot ? '#0A84FF' : 'rgba(255,255,255,.12)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill();
    if (!hot) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 14); c.stroke(); }
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 9, '#fff', px || 23, 'center', 800);
  }
  function chip(c, b, s, on, px) {
    c.fillStyle = on ? '#ffd60a' : 'rgba(255,255,255,.1)'; rr(c, b.x, b.y, b.w, b.h, 12); c.fill();
    c.strokeStyle = on ? '#ffd60a' : 'rgba(255,255,255,.35)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 12); c.stroke();
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, on ? '#000' : '#fff', px || 21, 'center', 800);
  }
  function arrowL(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.lineCap = 'butt'; c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.closePath(); c.fill(); }
  /* 수온 → 색 (차가운 파랑 → 따뜻한 빨강) */
  function tcol(t) { var u = cl((t + 2) / 32, 0, 1), st = [[40, 70, 160], [60, 140, 220], [90, 200, 200], [230, 220, 110], [240, 140, 60], [210, 60, 50]];
    var k = u * (st.length - 1), i = Math.min(st.length - 2, Math.floor(k)), f = k - i, a = st[i], b = st[i + 1];
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; }

  /* ---------- 해수면 수온 (예시값) ---------- */
  var BUMPS = [[142, 34, 14, 7, 3], [-62, 38, 14, 6, 3.5], [-25, 55, 22, 8, 2.5], [-124, 32, 7, 10, -3], [-79, -18, 7, 13, -4], [11, -22, 6, 10, -3], [-18, 24, 6, 8, -2]];
  function sst(lon, lat) {
    var c2 = Math.cos(lat * D2R), t = -1.8 + 30 * c2 * c2;
    BUMPS.forEach(function (b) { var dl = lon - b[0]; if (dl > 180) dl -= 360; if (dl < -180) dl += 360; t += b[4] * Math.exp(-(dl * dl) / (2 * b[2] * b[2]) - Math.pow(lat - b[1], 2) / (2 * b[3] * b[3])); });
    return Math.max(-1.8, t);
  }
  function inPoly(p, lon, lat) { var ins = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) { var xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1]; if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) ins = !ins; } return ins; }
  function isLand(lon, lat) { if (!window.OCW) return false; for (var i = 0; i < OCW.LAND.length; i++) if (inPoly(OCW.LAND[i], lon, lat)) return true; return lat < -72; }

  /* =====================================================================
     해수면 수온 지도
     ===================================================================== */
  function createSST() {
    var MX = 20, MY = 60, MW = 1080, MH = 480, LAT0 = 80, LAT1 = -80;   /* 정거원통 지도 */
    function px(lon) { return MX + (lon + 180) / 360 * MW; } function py(lat) { return MY + (LAT0 - lat) / (LAT0 - LAT1) * MH; }
    function lonAt(x) { return (x - MX) / MW * 360 - 180; } function latAt(y) { return LAT0 - (y - MY) / MH * (LAT0 - LAT1); }
    var PIN0 = { x: 1050, y: 640 }, ISO = { x: 560, y: 606, w: 380, h: 60 };
    var S, logs = [], T = 0, landCache = null, fieldCache = null, nshow = 0;
    function reset() { S = { pts: [], drag: false, px: PIN0.x, py: PIN0.y, iso: false, isoT: 0 }; }
    reset();
    function bands() { var b = {}; S.pts.forEach(function (p) { var a = Math.abs(p.lat); b[a < 23.5 ? 'low' : a < 50 ? 'mid' : 'high'] = 1; }); return Object.keys(b).length; }
    function drawLand(c) {
      if (!window.OCW) return;
      c.fillStyle = '#7a8f5a'; c.strokeStyle = 'rgba(30,40,20,.5)'; c.lineWidth = 1;
      OCW.LAND.forEach(function (poly) { c.beginPath(); poly.forEach(function (q, i) { var x = px(q[0]), y = py(cl(q[1], LAT1 - 5, LAT0 + 5)); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.closePath(); c.fill(); c.stroke(); });
    }
    function field(c) {
      var step = 2, x, y;
      for (var lat = LAT0; lat > LAT1; lat -= step) for (var lon = -180; lon < 180; lon += step) { c.fillStyle = tcol(sst(lon + 1, lat - 1)); c.fillRect(px(lon), py(lat), MW / 180 + .6, MH / 80 + .6); }
      /* 등수온선 (네모 행진) */
      c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.9)';
      [0, 5, 10, 15, 20, 25].forEach(function (lv) {
        c.beginPath(); var st = 3;
        for (var la = LAT0; la > LAT1; la -= st) for (var lo = -180; lo < 180; lo += st) {
          var v = [sst(lo, la) - lv, sst(lo + st, la) - lv, sst(lo + st, la - st) - lv, sst(lo, la - st) - lv];
          var P = [[lo, la], [lo + st, la], [lo + st, la - st], [lo, la - st]], ed = [];
          for (var e = 0; e < 4; e++) { var a = v[e], b = v[(e + 1) % 4]; if ((a < 0) !== (b < 0)) { var f = a / (a - b), A = P[e], B = P[(e + 1) % 4]; ed.push([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]); } }
          if (ed.length >= 2) { c.moveTo(px(ed[0][0]), py(ed[0][1])); c.lineTo(px(ed[1][0]), py(ed[1][1])); }
          if (ed.length === 4) { c.moveTo(px(ed[2][0]), py(ed[2][1])); c.lineTo(px(ed[3][0]), py(ed[3][1])); }
        }
        c.stroke();
      });
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.pts.length, b: bands(), iso: S.iso ? 1 : 0 }; },
      step: function (dt) { T += dt; if (S.iso) S.isoT += dt; },
      down: function (x, y) {
        if (!S.iso && S.pts.length >= 5 && bands() >= 3 && inB(ISO, x, y)) { S.iso = true; S.isoT = 0; logs.push('등수온선을 그렸어요. 같은 수온을 이은 선은 대체로 <b>위도와 나란</b>해요. 해류 때문에 굽은 곳도 있어요.'); return true; }
        if (Math.hypot(x - S.px, y - S.py) < 50) { S.drag = true; return true; }
        if (inB({ x: MX, y: MY, w: MW, h: MH }, x, y)) { S.drag = true; S.px = x; S.py = y; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.px = cl(x, MX + 4, MX + MW - 4); S.py = cl(y, 40, H - 20); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        if (!inB({ x: MX, y: MY, w: MW, h: MH }, S.px, S.py)) { S.px = PIN0.x; S.py = PIN0.y; return; }
        var lon = lonAt(S.px), lat = latAt(S.py);
        if (isLand(lon, lat)) { logs.push('그곳은 육지예요. 바다 위에 놓아요.'); S.px = PIN0.x; S.py = PIN0.y; return; }
        var t = Math.round(sst(lon, lat) * 10) / 10, ns = lat >= 0 ? '북위 ' : '남위 ';
        S.pts.push({ x: S.px, y: S.py, t: t, lat: lat });
        logs.push(ns + Math.round(Math.abs(lat)) + '° 바다 → 해수면 수온 <b>' + t.toFixed(1) + ' °C</b>');
        if (S.pts.length === 5 && bands() < 3) logs.push('저위도(적도 가까이)·중위도·고위도(극 가까이) 바다를 모두 재 봐요.');
        S.px = PIN0.x; S.py = PIN0.y;
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '세계 지도 · 수온계를 끌어 바다에 놓아요', 20, 40, '#fff', 23, 'left', 900);
        c.save(); rr(c, MX, MY, MW, MH, 10); c.clip();
        if (S.iso) { if (!fieldCache && typeof document !== 'undefined' && document.createElement) { try { fieldCache = document.createElement('canvas'); fieldCache.width = W; fieldCache.height = H; field(fieldCache.getContext('2d')); } catch (e) { fieldCache = null; } }
          if (fieldCache) { c.globalAlpha = Math.min(1, S.isoT / 1.2); c.drawImage(fieldCache, 0, 0, W, H); c.globalAlpha = 1; } else field(c); }
        else { c.fillStyle = '#2a5f9e'; c.fillRect(MX, MY, MW, MH); }
        drawLand(c);
        /* 위도선 */
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.setLineDash([6, 6]);
        [60, 30, 0, -30, -60].forEach(function (la) { c.beginPath(); c.moveTo(MX, py(la)); c.lineTo(MX + MW, py(la)); c.stroke(); });
        c.setLineDash([]); c.restore();
        [60, 30, 0, -30, -60].forEach(function (la) { tagBox(c, la === 0 ? '적도 0°' : (la > 0 ? '북위 ' : '남위 ') + Math.abs(la) + '°', MX + 52, py(la) + 7, '#e6eef8', 15); });
        if (S.iso && S.isoT > .8) { /* 등수온선 숫자 (대서양 가운데 서경 30°를 따라, 핀과 겹치면 숨김) */
          var near = function (x, y) { return S.pts.some(function (p) { return Math.abs(p.x - x) < 80 && Math.abs(p.y - 12 - y) < 30; }); };
          [25, 20, 15, 10, 5].forEach(function (lv) { [1, -1].forEach(function (h) { for (var la = 0; la < 80; la += .5) if (sst(-30, h * la) <= lv) { var x = px(-30), y = py(h * la) + 6; if (!near(x, y)) tagBox(c, lv + ' °C', x, y, '#fff', 15); break; } }); }); }
        S.pts.forEach(function (p) { c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, 6, 0, TAU); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 2; c.stroke(); var lx = p.x < 170 ? p.x + 52 : p.x; tagBox(c, p.t.toFixed(1) + '°', lx, p.x < 170 ? p.y + 6 : p.y - 12, '#ffd60a', 15); });
        /* 수온계 핀 */
        var x = S.px, y = S.py; c.fillStyle = '#e5e7eb'; rr(c, x - 7, y - 54, 14, 46, 7); c.fill(); c.fillStyle = '#ff453a'; c.beginPath(); c.arc(x, y - 6, 10, 0, TAU); c.fill(); c.fillRect(x - 3, y - 42, 6, 36); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 16, 0, TAU); c.stroke();
        if (!S.drag && !S.pts.length) tagBox(c, '수온계를 끌어요', PIN0.x - 110, PIN0.y - 20, '#ffd60a', 18);
        txt(c, '잰 곳 ' + S.pts.length + '곳', 20, 600, '#fff', 22, 'left', 800);
        if (!S.iso) { if (S.pts.length >= 5 && bands() >= 3) btn(c, ISO, '등수온선 보기', true); else txt(c, '저·중·고위도 바다를 섞어 5곳 이상 재면 [등수온선 보기]', 20, 640, 'rgba(255,255,255,.7)', 19, 'left', 700); }
        else { txt(c, '색과 숫자: 해수면 수온 · 흰 선: 등수온선(같은 수온을 이은 선)', 20, 640, '#fff', 19, 'left', 800); for (var i = 0; i <= 6; i++) { c.fillStyle = tcol(-2 + i * 5); c.fillRect(20 + i * 60, 662, 60, 18); txt(c, (-2 + i * 5) + '', 22 + i * 60, 700, '#c8d2dc', 15, 'left', 700); } }
        txt(c, '수온은 실제 분포를 단순하게 만든 예시값 · 지도 윤곽 Natural Earth', 20, H - 12, 'rgba(255,255,255,.55)', 15, 'left', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     손전등(햇빛 다발) 모의실험 : 같은 굵기의 빛 다발을 위아래로 끌기 → 비추는 넓이, 한 칸이 받는 에너지
     ===================================================================== */
  function createBeam() {
    var GX = 330, GY = 380, R = 250, BW = 44, HX = 1010;
    var S, logs = [], T = 0, done = {};
    function reset() { S = { y: GY - 10, drag: false, shot: null }; }
    reset();
    function latOf(y) { return Math.asin(cl((GY - y) / R, -.999, .999)) / D2R; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: Object.keys(done).length }; },
      step: function (dt) { T += dt; },
      down: function (x, y) { if (x > HX - 80 && Math.abs(y - S.y) < 70) { S.drag = true; S.shot = null; return true; } return false; },
      move: function (x, y) { if (!S.drag) return; S.y = cl(y, GY - R * .97 + BW / 2, GY + R * .97 - BW / 2); },
      up: function () {
        if (!S.drag) return; S.drag = false; var la = latOf(S.y), a = Math.abs(la), k = 1 / Math.cos(a * D2R), e = Math.round(Math.cos(a * D2R) * 100);
        S.shot = { la: la, k: k, e: e }; var key = Math.round(a / 15); if (!done[key]) done[key] = 1;
        logs.push('위도 약 ' + Math.round(a) + '° → 비추는 넓이 <b>' + k.toFixed(1) + '배</b> · 한 칸이 받는 에너지 <b>' + e + ' %</b>' + (a < 8 ? ' (적도와 같은 기준)' : ''));
        if (Object.keys(done).length === 3) logs.push('고위도로 갈수록 같은 빛이 더 넓게 퍼져, 같은 넓이가 받는 에너지가 줄어요.');
      },
      draw: function (c) {
        c.fillStyle = '#05080f'; c.fillRect(0, 0, W, H);
        for (var i = 0; i < 70; i++) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W), ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*560), 2, 2); }
        /* 지구 단면 (AI 지구 PNG) */
        if (EG.complete && EG.naturalWidth) { c.save(); c.beginPath(); c.arc(GX, GY, R, 0, TAU); c.clip(); c.drawImage(EG, GX - R, GY - R, R * 2, R * 2); c.restore(); c.strokeStyle = 'rgba(140,200,255,.65)'; c.lineWidth = 2.5; c.beginPath(); c.arc(GX, GY, R, 0, TAU); c.stroke(); }
        else { var g = c.createRadialGradient(GX - 80, GY - 80, 40, GX, GY, R); g.addColorStop(0, '#3d8fe0'); g.addColorStop(1, '#14427a'); c.fillStyle = g; c.beginPath(); c.arc(GX, GY, R, 0, TAU); c.fill(); }
        c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.5; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(GX - R, GY); c.lineTo(GX + R, GY); c.stroke(); c.setLineDash([]);
        tagBox(c, '적도', GX - R + 40, GY - 8, '#fff', 16);
        /* 해수면의 칸 (같은 넓이) */
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; for (var a = -84; a <= 84; a += 6) { var r1 = a * D2R; c.beginPath(); c.moveTo(GX + Math.cos(r1) * (R - 8), GY - Math.sin(r1) * (R - 8)); c.lineTo(GX + Math.cos(r1) * R, GY - Math.sin(r1) * R); c.stroke(); }
        /* 햇빛 다발: 오른쪽에서 왼쪽으로 나란히 */
        var y0 = S.y - BW / 2, y1 = S.y + BW / 2, xa = GX + Math.sqrt(Math.max(0, R * R - Math.pow(GY - y0, 2))), xb = GX + Math.sqrt(Math.max(0, R * R - Math.pow(GY - y1, 2)));
        c.fillStyle = 'rgba(255,220,90,.35)'; c.beginPath(); c.moveTo(HX - 40, y0); c.lineTo(xa, y0); c.lineTo(xb, y1); c.lineTo(HX - 40, y1); c.closePath(); c.fill();
        for (var k = 0; k < 3; k++) { var yy = y0 + 8 + k * 14, xe = GX + Math.sqrt(Math.max(0, R * R - Math.pow(GY - yy, 2))); arrowL(c, HX - 60, yy, xe + 6, yy, 'rgba(255,214,10,.9)', 3); }
        /* 비추는 곳 표시 */
        var a0 = Math.asin((GY - y0) / R), a1 = Math.asin((GY - y1) / R); c.strokeStyle = '#ffd60a'; c.lineWidth = 8; c.beginPath(); c.arc(GX, GY, R + 2, -a0, -a1); c.stroke();
        /* 손전등(햇빛) 손잡이 */
        c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(HX + 40, S.y, 34, 0, TAU); c.fill(); c.fillStyle = '#d29b00'; rr(c, HX - 50, S.y - BW / 2 - 6, 70, BW + 12, 8); c.fill();
        txt(c, '햇빛', HX + 40, S.y + 7, '#4a3400', 19, 'center', 900); tagBox(c, '위아래로 끌어요', HX + 10, S.y - 54, '#ffd60a', 17);
        txt(c, '지구를 잘라 본 모습 · 햇빛은 나란히 와요 (크기 과장)', 20, 40, '#fff', 22, 'left', 900);
        /* 결과 (놓은 뒤) */
        var BX = 640, BY = 560;
        c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, BX, BY, 460, 170, 14); c.fill();
        if (S.shot) { var sh = S.shot;
          txt(c, '위도 약 ' + Math.round(Math.abs(sh.la)) + '°', BX + 20, BY + 38, '#ffd60a', 24, 'left', 900);
          txt(c, '비추는 넓이: 적도의 ' + sh.k.toFixed(1) + '배', BX + 20, BY + 78, '#fff', 21, 'left', 800);
          txt(c, '한 칸이 받는 에너지', BX + 20, BY + 116, '#fff', 21, 'left', 800); c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, BX + 20, BY + 128, 420, 22, 8); c.fill(); c.fillStyle = '#ffd60a'; rr(c, BX + 20, BY + 128, 4.2 * sh.e, 22, 8); c.fill(); txt(c, sh.e + ' %', BX + 430, BY + 116, '#ffd60a', 21, 'right', 900); }
        else txt(c, '햇빛을 끌었다 놓으면 결과가 나와요', BX + 20, BY + 90, 'rgba(255,255,255,.6)', 20, 'left', 700);
        txt(c, '태양까지 거리(약 1억 5천만 km)에 비해 적도와 극의 거리 차이는 아주 작아요', 20, H - 14, 'rgba(255,255,255,.6)', 16, 'left', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     깊이 따라 내려가기 : 수온계를 끌어 내려 깊이별 수온 → 그래프 → 경계선 두 개로 층 나누기
     ===================================================================== */
  var SITE = { mid: { name: '중위도 바다', mix: 150, sfc: 18, k: 220, b1: 150, b2: 1000 }, low: { name: '저위도 바다', mix: 70, sfc: 27, k: 170, b1: 70, b2: 1000 } };
  function prof(site, d) {
    var s = SITE[site], deepTop = site === 'low' ? 5 : 4;
    if (d <= s.mix) return s.sfc;
    if (d <= 1000) return deepTop + (s.sfc - deepTop) * Math.exp(-(d - s.mix) / s.k) * (1 - (d - s.mix) / (1000 - s.mix) * .02);
    return deepTop - (deepTop - 2) * (d - 1000) / 2000;
  }
  /* 깊이 → 화면 y (구간마다 눈금이 다름) */
  var Y0 = 120;
  function dy(d) { if (d <= 200) return Y0 + d * 1.2; if (d <= 1000) return Y0 + 240 + (d - 200) * .3; return Y0 + 480 + (d - 1000) * .06; }
  function yd(y) { var u = y - Y0; if (u <= 240) return u / 1.2; if (u <= 480) return 200 + (u - 240) / .3; return 1000 + (u - 480) / .06; }
  function createDive() {
    var SEC = { x: 20, w: 460 }, GR = { x: 600, w: 480 }, TBTN = [{ k: 'mid', x: 20, y: 14, w: 200, h: 48 }, { k: 'low', x: 230, y: 14, w: 200, h: 48 }];
    var LB = { x: 700, y: 14, w: 200, h: 48 }, CB = { x: 910, y: 14, w: 190, h: 48 };
    var S, logs = [], T = 0, okSites = {};
    function reset() { S = { site: 'mid', d: 0, drag: false, pts: { mid: [], low: [] }, div: false, lines: [dy(400), dy(1600)], dl: -1, judged: { mid: 0, low: 0 } }; }
    reset();
    function tx(t) { return GR.x + t / 30 * GR.w; }
    function judge() {
      var s = SITE[S.site], a = yd(Math.min(S.lines[0], S.lines[1])), b = yd(Math.max(S.lines[0], S.lines[1]));
      var ok1 = Math.abs(a - s.b1) <= 45, ok2 = b >= 650 && b <= 1500;
      if (ok1 && ok2) { S.judged[S.site] = 1; okSites[S.site] = 1; logs.push('<b>' + s.name + '</b> ✓ 혼합층(0~약 ' + s.b1 + ' m) · 수온 약층(약 ' + s.b1 + '~1000 m) · 심해층(약 1000 m 아래)으로 나눴어요.'); if (okSites.mid && okSites.low) logs.push('두 바다 모두 심해층 수온은 2~5 °C로 거의 같아요. 해수면 수온과 혼합층 두께는 달라요.'); }
      else { S.judged[S.site] = -1; logs.push(s.name + ': ' + (!ok1 ? '위쪽 선을 수온이 일정하다가 <b>꺾이기 시작하는 곳</b>에 놓아요. ' : '') + (!ok2 ? '아래쪽 선을 수온이 급하게 낮아지다가 <b>다시 거의 일정해지는 곳</b>에 놓아요.' : '')); }
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.pts.mid.length + S.pts.low.length, ok: Object.keys(okSites).length }; },
      step: function (dt) { T += dt; },
      down: function (x, y) {
        for (var i = 0; i < 2; i++) if (inB(TBTN[i], x, y)) { if (S.site !== TBTN[i].k) { S.site = TBTN[i].k; S.d = 0; S.div = false; } return true; }
        var P = S.pts[S.site];
        if (P.length >= 6 && inB(LB, x, y)) { S.div = !S.div; return true; }
        if (S.div && inB(CB, x, y)) { judge(); return true; }
        if (S.div && x > GR.x - 20) { for (var j = 0; j < 2; j++) if (Math.abs(y - S.lines[j]) < 30) { S.dl = j; return true; } }
        if (x < SEC.x + SEC.w && y > 80) { S.drag = true; S.d = cl(yd(y), 0, 3000); return true; }
        return false;
      },
      move: function (x, y) { if (S.dl >= 0) { S.lines[S.dl] = cl(y, Y0 + 4, dy(3000) - 4); S.judged[S.site] = 0; return; } if (!S.drag) return; S.d = cl(yd(y), 0, 3000); },
      up: function () {
        if (S.dl >= 0) { S.dl = -1; return; } if (!S.drag) return; S.drag = false;
        var d = Math.round(S.d / (S.d < 200 ? 10 : S.d < 1000 ? 50 : 100)) * (S.d < 200 ? 10 : S.d < 1000 ? 50 : 100), t = Math.round(prof(S.site, d) * 10) / 10, P = S.pts[S.site];
        if (P.some(function (p) { return p.d === d; })) return;
        P.push({ d: d, t: t }); logs.push(SITE[S.site].name + ' · 깊이 <b>' + d + ' m</b> → 수온 <b>' + t.toFixed(1) + ' °C</b>');
        if (P.length === 6) logs.push('6곳을 쟀어요. 더 재도 좋고, [층 나누기]로 경계선을 놓아도 돼요.');
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        TBTN.forEach(function (b) { chip(c, b, SITE[b.k].name, S.site === b.k); });
        var P = S.pts[S.site];
        if (P.length >= 6) chip(c, LB, S.div ? '층 나누기 끄기' : '층 나누기', S.div);
        if (S.div) btn(c, CB, '확인하기', true, 21);
        /* 바다 단면 */
        c.save(); rr(c, SEC.x, 80, SEC.w, dy(3000) - 80 + 10, 14); c.clip();
        c.fillStyle = '#8fb8de'; c.fillRect(SEC.x, 80, SEC.w, Y0 - 80);
        var g = c.createLinearGradient(0, Y0, 0, dy(3000)); g.addColorStop(0, '#2f86d8'); g.addColorStop(.35, '#16508f'); g.addColorStop(1, '#050d24'); c.fillStyle = g; c.fillRect(SEC.x, Y0, SEC.w, dy(3000) - Y0 + 10);
        /* 햇빛이 닿는 정도 */
        c.fillStyle = 'rgba(255,230,140,.12)'; c.fillRect(SEC.x, Y0, SEC.w, 90);
        /* 배 + 줄 + 수온계 */
        var sx = SEC.x + 230; c.fillStyle = '#e5e7eb'; c.beginPath(); c.moveTo(sx - 70, Y0 - 18); c.lineTo(sx + 70, Y0 - 18); c.lineTo(sx + 50, Y0 + 4); c.lineTo(sx - 50, Y0 + 4); c.closePath(); c.fill(); c.fillStyle = '#ef4444'; c.fillRect(sx - 20, Y0 - 40, 40, 22);
        var py = Math.min(dy(S.d), dy(3000) - 34); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx + 40, Y0 - 10); c.lineTo(sx + 40, py); c.stroke();
        c.fillStyle = '#ffd60a'; rr(c, sx + 28, py - 6, 24, 40, 8); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 2; rr(c, sx + 28, py - 6, 24, 40, 8); c.stroke();
        if (S.drag || S.d > 0) tagBox(c, Math.round(S.d) + ' m', sx + 110, Math.min(py + 20, dy(3000) - 8), '#ffd60a', 18);
        else tagBox(c, '수온계를 아래로 끌어요', sx + 60, Y0 + 60, '#ffd60a', 18);
        c.restore();
        /* 깊이 눈금 */
        [0, 100, 200, 500, 1000, 2000, 3000].forEach(function (d) { txt(c, d + ' m', SEC.x + SEC.w + 10, dy(d) + 6, 'rgba(255,255,255,.75)', 15, 'left', 700); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1; c.beginPath(); c.moveTo(GR.x, dy(d)); c.lineTo(GR.x + GR.w, dy(d)); c.stroke(); });
        /* 그래프 */
        c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.strokeRect(GR.x, Y0, GR.w, dy(3000) - Y0);
        for (var t = 0; t <= 30; t += 5) { txt(c, t + '', tx(t), Y0 - 8, 'rgba(255,255,255,.75)', 15, 'center', 700); c.strokeStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(tx(t), Y0); c.lineTo(tx(t), dy(3000)); c.stroke(); }
        txt(c, '수온 (°C)', GR.x + GR.w, Y0 - 30, '#fff', 17, 'right', 800); txt(c, '깊이', GR.x - 2, Y0 - 30, '#fff', 17, 'right', 800);
        /* 다른 바다 점은 흐리게 */
        ['mid', 'low'].forEach(function (k) { var Q = S.pts[k].slice().sort(function (a, b) { return a.d - b.d; }), on = k === S.site; c.globalAlpha = on ? 1 : .35;
          c.strokeStyle = k === 'mid' ? '#7cc4ff' : '#ffb340'; c.lineWidth = 2.5; c.beginPath(); Q.forEach(function (p, i) { if (i) c.lineTo(tx(p.t), dy(p.d)); else c.moveTo(tx(p.t), dy(p.d)); }); if (Q.length > 1) c.stroke();
          Q.forEach(function (p) { c.fillStyle = k === 'mid' ? '#7cc4ff' : '#ffb340'; if (k === 'mid') { c.beginPath(); c.arc(tx(p.t), dy(p.d), 6, 0, TAU); c.fill(); } else { c.beginPath(); c.moveTo(tx(p.t), dy(p.d) - 7); c.lineTo(tx(p.t) + 7, dy(p.d) + 5); c.lineTo(tx(p.t) - 7, dy(p.d) + 5); c.closePath(); c.fill(); } });
          c.globalAlpha = 1; });
        txt(c, '● 중위도  ▲ 저위도', GR.x + GR.w - 6, dy(3000) + 26, '#c8d2dc', 16, 'right', 800);
        /* 경계선 */
        if (S.div) { var ys = S.lines.slice().sort(function (a, b) { return a - b; });
          if (S.judged[S.site] === 1) { var s = SITE[S.site], y1 = dy(s.b1), y2 = dy(s.b2);
            c.fillStyle = 'rgba(255,214,10,.12)'; c.fillRect(GR.x, Y0, GR.w, y1 - Y0); c.fillStyle = 'rgba(48,209,88,.1)'; c.fillRect(GR.x, y2, GR.w, dy(3000) - y2);
            tagBox(c, '혼합층', GR.x + GR.w - 70, (Y0 + y1) / 2 + 6, '#ffd60a', 17); tagBox(c, '수온 약층', GR.x + GR.w - 80, (y1 + y2) / 2 + 6, '#ff9f8a', 17); tagBox(c, '심해층', GR.x + GR.w - 70, (y2 + dy(3000)) / 2 + 6, '#7cf29a', 17); }
          S.lines.forEach(function (ly, i) { c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(GR.x - 14, ly); c.lineTo(GR.x + GR.w, ly); c.stroke(); c.setLineDash([]); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(GR.x - 14, ly, 12, 0, TAU); c.fill(); txt(c, '↕', GR.x - 14, ly + 6, '#000', 15, 'center', 900); });
          if (!S.judged[S.site]) txt(c, '노란 경계선 두 개를 끌어 층을 나눠요', GR.x, dy(3000) + 26, '#ffd60a', 17, 'left', 800); }
        txt(c, '깊이 눈금은 구간마다 달라요 · 수온은 예시값', 20, H - 12, 'rgba(255,255,255,.55)', 15, 'left', 700);
      }
    };
    return core;
  }

  /* ---------- 층상 구조 단면 그림 (개념·정리) : st 0~3 단계, o.wind 바람 세기 ---------- */
  function column(c, x, y, w, h, t, st, o) {
    o = o || {}; var mixH = h * (o.mix || .2), thH = h * .35;
    c.save(); rr(c, x, y, w, h, 14); c.clip();
    var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#2f86d8'); g.addColorStop(.2, '#2a78c8'); g.addColorStop(.55, '#123d72'); g.addColorStop(1, '#050d24'); c.fillStyle = g; c.fillRect(x, y, w, h);
    if (st >= 1) { /* 바람에 섞이는 물: 혼합층 안에서만 도는 흐름 */
      for (var i = 0; i < 6; i++) { var cx = x + w * (i + .5) / 6, cy = y + mixH / 2, rx = w / 14, ry = mixH * .32, a = t * 1.4 + i;
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, a, a + 4.2); c.stroke();
        var ex = cx + Math.cos(a + 4.2) * rx, ey = cy + Math.sin(a + 4.2) * ry; c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(ex, ey, 3.5, 0, TAU); c.fill(); } }
    if (st >= 3) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, y + mixH + thH, w, h - mixH - thH); }
    c.restore();
    if (st >= 1) { c.strokeStyle = 'rgba(255,214,10,.9)'; c.setLineDash([10, 7]); c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + mixH); c.lineTo(x + w, y + mixH); c.stroke(); }
    if (st >= 2) { c.beginPath(); c.moveTo(x, y + mixH + thH); c.lineTo(x + w, y + mixH + thH); c.stroke(); }
    c.setLineDash([]);
  }

  window.OC3 = { createSST: createSST, createBeam: createBeam, createDive: createDive, column: column, sst: sst, prof: prof, tcol: tcol, isLand: isLand, SITE: SITE };
})();
