/* 물질의 특성 8차시 「혼합물 분리 실험 설계」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   PR8.createDesign : 지도서 탐구 「혼합물 분리 실험을 설계하고 수행하기」 — 카놀라유 30 mL · 녹말 5 g · 소금(염화 나트륨) 5 g · 물 100 mL 를 섞은 비커.
                      위 선반의 도구(가만히 두기 · 스포이트 · 약숟가락 · 거름 장치 · 아이오딘-아이오딘화 칼륨 용액 · 돋보기)를 끌어 쓰고,
                      비커 위 노란 손잡이를 끌어 기울여 따르고, 가열 장치의 불 세기 손잡이를 끌어 증발 접시를 데움.
                      학생이 한 순서가 그대로 「내 분리 순서」로 기록된다(정해진 답 순서를 틀어 주지 않음).
   과학 약속
   - 양은 「알갱이」 단위로 셈: 카놀라유 ■ 12 (1개 2.5 mL) · 녹말 ● 5 (1개 1 g) · 소금 ◆ 10 (1개 0.5 g) · 물 ○ 40 (1개 2.5 g). 꾸며 그린 모형.
     어디로 옮기든(공기 중으로 날아간 물까지) 종류별 합이 늘 같음(보존) — 돋보기 창 아래에 합을 보여 줌.
   - 카놀라유: 물에 녹지 않고 물보다 밀도가 작아(약 0.92) 가만히 두면 위에 층을 이룸. 녹말: 물에 녹지 않고 밀도가 커(약 1.5) 천천히 가라앉음.
     소금: 물에 녹음(물 100 g에 약 36 g, 20 °C) — 녹아 있는 소금은 물과 함께 움직이고, 물이 줄어 더 녹을 수 없으면 결정으로 나옴.
   - 가라앉힌 녹말 층에는 물(과 그 물에 녹은 소금)이 조금 남음 → 말린 녹말에도 소금이 조금 남을 수 있음(한 번에 완전히 나뉘지 않음, 지도서 탐구 배경 지식).
   - 거름종이는 고체만 걸러 냄: 액체인 카놀라유와 소금물은 함께 빠져나감.
   - 증발 접시를 데우면 물만 기화함. 카놀라유는 남음. 물과 함께 있는 녹말을 데우면 풀처럼 엉김 → 녹말은 데우지 않고 말림.
   - 아이오딘-아이오딘화 칼륨 용액: 녹말과 만나면 청남색, 녹말이 없으면 색이 그대로(갈색).
   - 기다리기·말리기·증발은 빨리 감아 보여 줌(화면에 밝힘). 결과(층·모인 양·확인 결과)는 조작한 뒤에만 나옴.
   - 카놀라유의 끓는점은 쓰지 않음(기름은 끓기 전에 분해되어 탐). 「증류」 용어는 쓰지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, maxW, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + 'px Pretendard Variable, system-ui'; while (p > 11 && c.measureText(s).width > maxW) { p -= 1; c.font = (wt || 700) + ' ' + p + 'px Pretendard Variable, system-ui'; } txt(c, s, x, y, col, p, al, wt); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hash(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }

  /* 입자(알갱이) 모양 — 색만으로 구분하지 않음: o 카놀라유 ■ · s 녹말 ● (큰 흰 원) · n 소금 ◆ · w 물 ○ */
  var KD = { o: ['■', '카놀라유', '#ffd24a'], s: ['●', '녹말', '#f4efe4'], n: ['◆', '소금', '#e9eef5'], w: ['○', '물', '#7cc4ff'] };
  function pk(c, k, x, y, r, blue) {
    var col = blue && k === 's' ? '#3a4fb8' : KD[k][2]; c.fillStyle = col; c.strokeStyle = 'rgba(10,14,22,.7)'; c.lineWidth = 1.5; c.beginPath();
    if (k === 'o') c.rect(x - r * .9, y - r * .9, r * 1.8, r * 1.8);
    else if (k === 'n') { c.moveTo(x, y - r * 1.2); c.lineTo(x + r * 1.1, y); c.lineTo(x, y + r * 1.2); c.lineTo(x - r * 1.1, y); c.closePath(); }
    else if (k === 's') c.arc(x, y, r * 1.25, 0, TAU);
    else { c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#0a1018'; c.beginPath(); c.arc(x, y, r * .45, 0, TAU); }
    c.fill(); c.stroke();
  }
  function bench(c, W, H, y) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#142032'); g.addColorStop(1, '#0c1420'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2a2f38'; c.fillRect(0, y, W, H - y); c.fillStyle = '#3a414d'; c.fillRect(0, y, W, 6);
  }

  /* ---------- 다각형 넓이 (기울인 그릇 속 수평한 액체 높이 구하기) ---------- */
  function area(P) { var a = 0; for (var i = 0; i < P.length; i++) { var p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; }
  function below(P, y) {   /* 다각형 중 y 보다 아래(화면에서 y 값이 큰) 부분 */
    var out = []; for (var i = 0; i < P.length; i++) { var p = P[i], q = P[(i + 1) % P.length], pi = p[1] >= y, qi = q[1] >= y;
      if (pi) out.push(p); if (pi !== qi) { var u = (y - p[1]) / (q[1] - p[1]); out.push([p[0] + (q[0] - p[0]) * u, y]); } }
    return out;
  }
  function levelFor(P, A) {   /* 아래에서부터 넓이 A 만큼 채운 수면의 y */
    var lo = Math.min.apply(null, P.map(function (p) { return p[1]; })), hi = Math.max.apply(null, P.map(function (p) { return p[1]; }));
    if (A <= 0) return hi; for (var k = 0; k < 30; k++) { var m = (lo + hi) / 2; if (area(below(P, m)) > A) lo = m; else hi = m; } return (lo + hi) / 2;
  }

  function createDesign() {
    var W = 1120, H = 760, FLOOR = 700, logs = [];
    /* 그릇: 안쪽 사각형(x0, 위 y, 폭, 높이), 담을 수 있는 알갱이 수 cap, 기울일 수 있으면 pour 대상 */
    function box(id, name, x0, yb, w, h, cap, tilt) { return { id: id, name: name, x0: x0, yb: yb, w: w, h: h, cap: cap, tilt: tilt, th: 0, o: 0, s: 0, n: 0, w_: 0, set: 1, acc: { w: 0, o: 0, s: 0 }, gel: false, iod: false, flow: 0, pourT: 0 }; }
    var S;
    function reset() {
      S = { A: box('A', '혼합물 비커', 60, 410, 200, 180, 75, true), B: box('B', '받는 비커', 368, 600, 136, 170, 52, true),
        E: box('E', '증발 접시', 626, 652, 150, 40, 45, false), P1: box('P1', '접시 1', 822, 688, 116, 24, 20, false), P2: box('P2', '접시 2', 970, 688, 116, 24, 20, false),
        F: box('F', '거름 장치', 0, 0, 1, 1, 26, false), air: 0, pow: 0, fun: false, drag: null, tools: {}, hg: null, sel: null, step: 0, lastAct: '', got: {}, said: {}, t: 0, evT: 0, dryT: 0, suckT: 0, n: 0 };
      S.A.mx = 1.5; S.A.sedT = 1.47; S.B.mx = 1.45; S.B.sedT = 1.4; var A = S.A; A.o = 12; A.s = 5; A.n = 10; A.w_ = 40; A.set = 0;
      ['wait', 'drop', 'spoon', 'funnel', 'iod', 'lens'].forEach(function (k, i) { S.tools[k] = { k: k, hx: 58 + i * 104, hy: 84, x: 58 + i * 104, y: 84, load: null, src: null }; });
    }
    reset();
    var BOX = ['A', 'B', 'E', 'P1', 'P2'];
    function say(k, s) { if (!S.said[k]) { S.said[k] = true; logs.push(s); } }
    function act(key, s) { if (S.lastAct === key) return; S.lastAct = key; S.step++; logs.push('<b>내 순서 ' + S.step + '</b> · ' + s); }

    /* ---------- 양 계산 ---------- */
    function dis(C) { return Math.min(C.n, Math.floor(1.8 * C.w_)); }          /* 녹아 있는 소금 (물 1개(2.5 g)에 소금 0.9 g까지 ≈ 물 100 g에 36 g) */
    function vol(C) { return C.o + C.s + C.w_; }
    function lay(C) {
      var oT = Math.round(C.o * cl(C.set / .35, 0, 1)), sS = Math.round(C.s * cl(C.set, 0, 1)), wS = Math.min(C.w_, Math.ceil(sS * .8));
      return { oT: oT, sS: sS, wS: wS, mid: (C.w_ - wS) + (C.o - oT) + (C.s - sS), bot: sS + wS, cry: C.n - dis(C) };
    }
    function mixed(C) { var k = (C.o > 0 ? 1 : 0) + (C.s > 0 ? 1 : 0) + (C.w_ > 0 ? 1 : 0); return k >= 2; }
    /* 한 알갱이 옮기기 (dst 가 null 이면 공기 중) — 물을 옮기면 녹아 있는 소금도 그 비율만큼 함께 */
    function ws(C) { var Wv = C.w_, Sd = dis(C); if (Wv <= 1) { C.sc = 0; return Sd; } var f = (C.sc || 0) + Sd / Wv, m = Math.min(Sd, Math.floor(f)); C.sc = f - m; return m; }   /* 물 한 알갱이와 함께 옮길 녹은 소금 수(비율, 남은 몫은 다음에) */
    function mv(src, dst, k) {
      if (k === 'w') { var ms = ws(src); src.w_--; if (dst) { dst.w_++; } else S.air++;
        if (dst) { src.n -= ms; dst.n += ms; } }
      else if (k === 'c') { src.n--; dst.n++; }
      else { src[k]--; dst[k]++; }
      if (dst && dst !== S.F && mixed(dst)) dst.set = Math.min(dst.set, .15);
    }
    function pickMid(C, L) {
      var c = { w: C.w_ - L.wS, o: C.o - L.oT, s: C.s - L.sS }, tot = c.w + c.o + c.s; if (tot <= 0) return null;
      var best = null; ['w', 'o', 's'].forEach(function (k) { C.acc[k] += c[k]; if (c[k] > 0 && (!best || C.acc[k] > C.acc[best])) best = k; }); C.acc[best] -= tot; return best;
    }
    function takeTop(C) { var L = lay(C); if (L.oT > 0) return 'o'; return pickMid(C, L); }
    function takeBot(C) { var L = lay(C); if (L.sS > 0 && (L.wS === 0 || C.s * 2 >= C.w_)) return 's'; if (L.wS > 0) return 'w'; if (L.cry > 0) return 'c'; return null; }

    /* ---------- 그릇 모양 (기울기 θ, 오른쪽 아래 모서리를 축으로) ---------- */
    function poly(C) { var px = C.x0 + C.w, py = C.yb, s = Math.sin(C.th), co = Math.cos(C.th);
      function R(x, y) { var dx = x - px, dy = y - py; return [px + dx * co - dy * s, py + dx * s + dy * co]; }
      return [R(C.x0, C.yb - C.h), R(px, C.yb - C.h), R(px, C.yb), R(C.x0, C.yb)]; }
    function ua(C) { return C.w * C.h / C.cap; }
    function lip(C) { return poly(C)[1]; }
    function levels(C) { var P = poly(C), L = lay(C), u = ua(C); return { P: P, y1: levelFor(P, L.bot * u), y2: levelFor(P, (L.bot + L.mid) * u), y3: levelFor(P, vol(C) * u), L: L }; }
    function inside(C, x, y, pad) { pad = pad || 0; return x > C.x0 - pad && x < C.x0 + C.w + pad && y > C.yb - C.h - pad && y < C.yb + pad; }
    function boxAt(x, y, pad) { for (var i = 0; i < BOX.length; i++) { var C = S[BOX[i]]; if (inside(C, x, y, pad)) return C; } if (S.fun && x > 380 && x < 492 && y > 420 && y < 520) return S.F; return null; }

    /* ---------- 붓기 ---------- */
    function pourTo(C) { return C === S.A ? (S.fun ? S.F : S.B) : S.E; }
    function give(src, dst, k) { if (dst !== S.F && vol(dst) >= dst.cap) { say('full' + dst.id, dst.name + '이(가) 가득 찼어요. 더 부으면 넘쳐요.'); return false; } if (dst === S.F && vol(dst) >= dst.cap) return false; mv(src, dst, k); return true; }
    function pourStep(C, dt) {
      if (!C.th) { C.flow = Math.max(0, C.flow - dt); return; }
      var lp = lip(C), P = poly(C), ex = vol(C) * ua(C) - area(below(P, lp[1]));
      C.pourT += dt; var moved = false;
      while (ex > ua(C) * .5 && C.pourT > .05) {
        C.pourT -= .05; var k = takeTop(C);
        if (!k) { if (C.th > C.sedT) k = takeBot(C); if (!k) break; say('sed' + C.id, '많이 기울였더니 바닥의 ' + (C.s ? '녹말' : '고체') + '까지 쏟아져요.'); }
        if (!give(C, pourTo(C), k)) break; moved = true; ex -= ua(C);
      }
      if (C.pourT > .2) C.pourT = .2;
      if (moved) { C.flow = .35; var D = pourTo(C); act('pour' + C.id + D.id, (C === S.A ? '혼합물 비커' : '받는 비커') + '를 기울여 ' + (D === S.F ? '거름 장치에' : D.name + '에') + ' 따르기');
        if (C === S.A && C.set < .3 && C.o > 0) say('mixpour', '아직 골고루 섞여 있어서 카놀라유·녹말·소금물이 함께 쏟아져요. 따르기 전에 어떻게 하면 좋을까요?'); }
      else C.flow = Math.max(0, C.flow - dt);
    }

    /* ---------- 시간에 따른 변화 ---------- */
    function step(dt) {
      S.t += dt; var hg = S.hg;
      BOX.forEach(function (id) { var C = S[id]; if (C.set < 1) C.set = Math.min(1, C.set + dt / 70); });
      if (hg) { var C = S[hg]; hg = C;
        if (C === S.A || C === S.B) { C.set = Math.min(1, C.set + dt / 3.2);
          if (C.set >= 1) { S.hg = null; S.tools.wait.x = S.tools.wait.hx; S.tools.wait.y = S.tools.wait.hy;
            say('settle' + C.id, C.name + '를 가만히 두었더니 ' + (C.o ? '위에 <b>카놀라유 층</b>이 생기고 ' : '') + (C.s ? '바닥에 <b>녹말</b>이 가라앉았어요' : '더 바뀌지 않아요') + '. (시간은 빨리 감았어요)'); } }
        else { if (C.w_ > 0) { S.dryT += dt; if (S.dryT > .45) { S.dryT = 0; mv(C, null, 'w'); } }
          else { S.hg = null; S.tools.wait.x = S.tools.wait.hx; S.tools.wait.y = S.tools.wait.hy; say('dry' + C.id, C.name + '의 물이 모두 증발해 말랐어요. (며칠 걸리는 것을 빨리 감았어요)'); } } }
      /* 증발 접시 데우기: 물만 기화 */
      var E = S.E;
      if (S.pow > .05 && E.w_ > 0) { S.evT += dt * S.pow * 2.4; while (S.evT >= 1 && E.w_ > 0) { S.evT -= 1; mv(E, null, 'w'); }
        if (E.s > 0 && S.pow > .2 && !E.gel) { E.gel = true; say('gel', '증발 접시의 녹말이 물과 함께 데워져 <b>풀처럼 엉겼어요</b>. 녹말은 데우지 말고 말려서 얻어요.'); }
        if (E.o > 0 && S.pow > .2) say('oilheat', '카놀라유는 증발하지 않고 증발 접시에 남아요. 소금과 섞이겠죠?');
        if (E.w_ === 0) say('evap', '증발 접시의 물이 모두 증발했어요' + (E.n ? '. 하얀 <b>소금 결정</b>이 남았어요' : '') + '. (시간은 빨리 감았어요)'); }
      /* 거름 장치: 액체는 거름종이를 지나 받는 비커로, 고체는 거름종이 위에 */
      if (S.fun) { var F = S.F; F.ft = (F.ft || 0) + dt; while (F.ft > .08) { F.ft -= .08; var k = F.o > 0 ? 'o' : (F.w_ > 2 || (F.w_ > 0 && F.s === 0) ? 'w' : null); if (!k) break; if (!give(F, S.B, k)) break;
          if (k === 'o') say('filoil', '거름종이는 고체만 걸러요. 액체인 <b>카놀라유도 거름종이를 지나</b> 받는 비커로 내려가요.'); }
        if (F.s > 0 && F.w_ <= 2 && F.o === 0) say('filst', '녹말은 거름종이 위에 남고, 소금물은 아래로 빠져나갔어요.'); }
      /* 붓기 · 스포이트 빨아들이기 */
      pourStep(S.A, dt); pourStep(S.B, dt);
      var d = S.drag; if (d && d.k === 'drop') suck(dt);
      check();
    }

    /* ---------- 스포이트 · 약숟가락 ---------- */
    function tipD() { var T = S.tools.drop; return [T.x, T.y + 66]; }
    function suck(dt) {
      var T = S.tools.drop, tp = tipD(), C = boxAt(tp[0], tp[1]); if (!C || C === S.F || C.th) return; if ((T.load ? T.load.length : 0) >= 4) return;
      var Lv = levels(C); if (tp[1] < Lv.y3 - 2) return;
      S.suckT += dt; if (S.suckT < .16) return; S.suckT = 0;
      var L0 = lay(C), k = tp[1] < Lv.y2 && L0.oT > 0 ? 'o' : tp[1] < Lv.y1 ? pickMid(C, L0) : takeBot(C);
      if (!k) return; if (k === 's' && lay(C).sS > 0 && tp[1] >= Lv.y1) { say('dropsed', '스포이트로는 가라앉은 녹말을 빨아들이기 어려워요. 다른 도구를 써 봐요.'); return; }
      if (!T.load) { T.load = []; T.src = C; } if (T.src !== C) return;
      if (k === 'w') { var ms = ws(C); C.w_--; C.n -= ms; T.load.push(['w', ms]); }
      else { C[k]--; T.load.push([k, 0]); }
      if (k === 'w' && lay(C).oT > 0) say('dropw', '스포이트 끝이 카놀라유 층 아래까지 들어가 소금물을 빨아들였어요.');
    }
    function unload(T, dst) {
      var L = T.load || []; T.load = null; var back = T.src; T.src = null; var left = [];
      L.forEach(function (q) { var D = dst && (dst === S.F || vol(dst) < dst.cap) ? dst : back; if (!D) return; if (q[0] === 'w') { D.w_++; D.n += q[1]; } else if (q[0] === 'c') D.n++; else D[q[0]]++; if (D !== dst) left.push(q); });
      if (dst && mixed(dst) && dst !== S.F) dst.set = Math.min(dst.set, .15);
      return L.length - left.length;
    }
    function scoop(C) {
      var T = S.tools.spoon; if (T.load || C.th) return; var L = lay(C), got = [];
      if (C.o > 0 && C.set < .3) { say('spmix', '아직 섞여 있어서 약숟가락으로 녹말만 뜰 수 없어요.'); return; }
      if (L.sS > 0) { for (var i = 0; i < L.sS; i++) { C.s--; got.push(['s', 0]); } var wk = Math.min(C.w_, Math.ceil(L.sS * .8)); for (var j = 0; j < wk; j++) { var ms = ws(C); C.w_--; C.n -= ms; got.push(['w', ms]); } }
      else if (C.w_ === 0 && (C.n > 0 || C.s > 0)) { while (C.s > 0) { C.s--; got.push(['s', 0]); } while (C.n > 0) { C.n--; got.push(['c', 0]); } }
      else if (C.s > 0) { say('spmix2', '녹말이 아직 물에 떠다녀요. 가라앉기를 기다려 봐요.'); return; }
      if (got.length) { T.load = got; T.src = C; }
    }

    /* ---------- 다 모았는지 ---------- */
    function check() {
      if (S.drag) return;
      ['B', 'E', 'P1', 'P2'].forEach(function (id) { var C = S[id];
        if (!S.got.o && C.o >= 10 && lay(S.A).oT + lay(S.B).oT === 0 && !S.tools.drop.load && C.s === 0 && C.n <= 1 && C.w_ <= 4) { S.got.o = 1; S.n++; logs.push('<b>✔ 카놀라유</b>를 ' + C.name + '에 모았어요' + (C.w_ ? ' (물 ○' + C.w_ + '개가 조금 섞였어요)' : '') + '. 남은 카놀라유 ■' + (12 - C.o) + '개는 다른 곳에 있어요.'); }
        if (!S.got.s && C.s >= 4 && C.w_ === 0 && C.o === 0 && !C.gel) { S.got.s = 1; S.n++; logs.push('<b>✔ 녹말</b>을 ' + C.name + '에 말려 모았어요' + (C.n ? '. 소금 ◆' + C.n + '개가 함께 남았어요 → 한 번에 완전히 나뉘지 않아요' : '') + '.'); }
        if (!S.got.n && C.n >= 6 && C.w_ === 0 && C.o === 0 && C.s === 0) { S.got.n = 1; S.n++; logs.push('<b>✔ 소금</b>을 ' + C.name + '에서 얻었어요 (◆' + C.n + '개). 물은 공기 중으로 날아갔어요.'); }
      });
      if (S.n >= 3) say('all', '카놀라유·녹말·소금을 모두 나눴어요! 아이오딘 용액과 돋보기로 확인해 봐요.');
    }

    /* ---------- 조작 ---------- */
    function knob() { return { x: 636 + S.pow * 128, y: 686 }; }
    function down(x, y) {
      var kb = knob(); if (Math.hypot(x - kb.x, y - kb.y) < 34) { S.drag = { k: 'pow' }; return true; }
      var tl = [S.A, S.B]; for (var i = 0; i < 2; i++) { var C = tl[i], lp = lip(C); if (Math.hypot(x - (lp[0] + 54), y - (lp[1] + 11)) < 48) { if (C === S.B && S.fun) { say('funon', '받는 비커 위의 거름 장치를 먼저 치워요.'); return true; } S.drag = { k: 'tilt', C: C }; return true; } }
      var ks = ['wait', 'drop', 'spoon', 'funnel', 'iod', 'lens'];
      for (var j = 0; j < ks.length; j++) { var T = S.tools[ks[j]]; var tx = T.x, ty = T.y; if (ks[j] === 'funnel' && S.fun) { tx = 436; ty = 470; }
        if (Math.abs(x - tx) < 46 && Math.abs(y - ty) < 56) {
          if (ks[j] === 'funnel' && S.fun) { if (vol(S.F) + S.F.n > 0) { say('funfull', '거름종이 위에 남은 것을 약숟가락으로 먼저 옮겨요.'); return true; } S.fun = false; }
          if (ks[j] === 'wait' && S.hg) S.hg = null;
          S.drag = { k: ks[j], ox: x - tx, oy: y - ty }; T.x = tx; T.y = ty; return true; } }
      return false;
    }
    function move(x, y) {
      var d = S.drag; if (!d) return;
      if (d.k === 'pow') { S.pow = cl((x - 636) / 128, 0, 1); if (S.pow > .05) act('heat', '가열 장치로 증발 접시 데우기'); return; }
      if (d.k === 'tilt') { var C = d.C, px = C.x0 + C.w, py = C.yb; C.th = cl(Math.atan2(x - px, py - y) - Math.atan2(54, C.h - 11), 0, C.mx); return; }
      var T = S.tools[d.k]; T.x = cl(x - d.ox, 20, W - 20); T.y = cl(y - d.oy, 20, H - 40);
      if (d.k === 'spoon' && !T.load) { var C2 = boxAt(T.x, T.y + 46); if (C2 && C2 !== S.F) scoop(C2); else if (C2 === S.F && S.F.s > 0) { var g = []; while (S.F.s > 0) { S.F.s--; g.push(['s', 0]); } while (S.F.w_ > 0) { S.F.w_--; g.push(['w', 0]); } while (S.F.n > 0) { S.F.n--; g.push(['c', 0]); } T.load = g; T.src = S.F; } }
    }
    function up() {
      var d = S.drag; if (!d) return; S.drag = null;
      if (d.k === 'pow') return;
      if (d.k === 'tilt') { d.C.th = 0; return; }
      var T = S.tools[d.k], home = function () { T.x = T.hx; T.y = T.hy; };
      if (d.k === 'drop' || d.k === 'spoon') { var tp = d.k === 'drop' ? tipD() : [T.x, T.y + 46], D = boxAt(tp[0], tp[1], 26);
        if (T.load && T.load.length) { var src = T.src, n = unload(T, D && D !== src ? D : null);
          if (D && D !== src && n) act((d.k === 'drop' ? 'drop' : 'spoon') + (src ? src.id : '') + D.id, (d.k === 'drop' ? '스포이트로 ' : '약숟가락으로 ') + (src ? src.name : '') + '에서 ' + D.name + '로 옮기기'); }
        home(); return; }
      var C = boxAt(T.x, T.y + 30, 30);
      if (d.k === 'wait') { if (C && C !== S.F) { S.hg = C.id; T.x = C.x0 - 26; T.y = C.yb - C.h - 30 < 180 ? C.yb - 60 : C.yb - C.h - 30;
          act('wait' + C.id, (C.id === 'A' || C.id === 'B' ? '가만히 두기 (' : '말리기 (') + C.name + ')'); } else home(); return; }
      if (d.k === 'funnel') { if (T.x > 360 && T.x < 512 && T.y > 380 && T.y < 600) { S.fun = true; act('funnel', '받는 비커에 거름 장치 놓기'); } else home(); return; }
      if (d.k === 'iod') { if (C && C !== S.F) { C.iod = true; act('iod' + C.id, '아이오딘 용액으로 ' + C.name + ' 확인하기');
          logs.push(C.name + '에 아이오딘-아이오딘화 칼륨 용액 → ' + (C.s > 0 ? '<b>청남색</b>으로 변했어요. 녹말이 있어요.' : '색이 그대로예요(갈색). 녹말이 없어요.')); } home(); return; }
      if (d.k === 'lens') { if (C) S.sel = C.id; home(); return; }
      home();
    }

    /* ---------- 그리기 ---------- */
    function liquid(c, C, t) {
      var Lv = levels(C), P = Lv.P, L = Lv.L;
      c.save(); c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.clip();
      var X0 = Math.min.apply(null, P.map(function (p) { return p[0]; })) - 4, X1 = Math.max.apply(null, P.map(function (p) { return p[0]; })) + 4;
      var cry = L.cry, mixS = C.s - L.sS, mixO = C.o - L.oT;
      if (C.w_ === 0 && C.o === 0 && (C.s > 0 || C.n > 0)) {   /* 마른 고체 */
        var yb = Math.max.apply(null, P.map(function (p) { return p[1]; }));
        for (var i = 0; i < C.s * 4; i++) { var xx = X0 + 8 + hash(i * 3 + C.x0) * (X1 - X0 - 16), yy = yb - 4 - hash(i * 7) * 9; c.fillStyle = C.iod ? '#2b3a8f' : C.gel ? '#c9c5b8' : '#f4efe4'; c.beginPath(); c.arc(xx, yy, 4, 0, TAU); c.fill(); }
        for (var j = 0; j < C.n * 2; j++) { var x2 = X0 + 10 + hash(j * 5 + 9 + C.x0) * (X1 - X0 - 20), y2 = yb - 4 - hash(j * 11) * 8; c.fillStyle = '#ffffff'; c.strokeStyle = 'rgba(150,170,190,.9)'; c.lineWidth = 1; c.fillRect(x2 - 3.5, y2 - 3.5, 7, 7); c.strokeRect(x2 - 3.5, y2 - 3.5, 7, 7); }
        c.restore(); return; }
      /* 바닥 녹말 층 */
      if (L.bot > 0) { c.fillStyle = C.iod ? 'rgba(40,58,150,.95)' : C.gel ? 'rgba(205,200,186,.95)' : 'rgba(238,232,218,.95)'; c.fillRect(X0, Lv.y1, X1 - X0, 999); }
      /* 가운데 (소금물 + 아직 섞인 것) */
      if (L.mid > 0) { var cloudy = (mixS + mixO) / Math.max(1, L.mid); c.fillStyle = 'rgba(' + Math.round(120 + 110 * cloudy) + ',' + Math.round(180 + 40 * cloudy) + ',235,' + (.5 + .35 * cloudy) + ')'; c.fillRect(X0, Lv.y2, X1 - X0, Lv.y1 - Lv.y2 + 1);
        for (var k = 0; k < mixO * 3; k++) { var u = hash(k * 13 + 1), v = hash(k * 17 + 5); c.fillStyle = 'rgba(255,210,70,.9)'; c.beginPath(); c.arc(X0 + 8 + u * (X1 - X0 - 16), Lv.y2 + 6 + v * Math.max(4, Lv.y1 - Lv.y2 - 12) + Math.sin(t * 2 + k) * 2, 3 + 2 * hash(k), 0, TAU); c.fill(); }
        for (var m = 0; m < mixS * 6; m++) { var u2 = hash(m * 7 + 3), v2 = hash(m * 19 + 2); c.fillStyle = C.iod ? 'rgba(40,58,150,.8)' : 'rgba(250,248,240,.75)'; c.beginPath(); c.arc(X0 + 6 + u2 * (X1 - X0 - 12), Lv.y2 + 4 + v2 * Math.max(4, Lv.y1 - Lv.y2 - 8), 2.2, 0, TAU); c.fill(); }
        if (C.iod && C.s === 0) { c.fillStyle = 'rgba(160,100,40,.25)'; c.fillRect(X0, Lv.y2, X1 - X0, Lv.y1 - Lv.y2); } }
      /* 위 카놀라유 층 */
      if (L.oT > 0) { c.fillStyle = 'rgba(240,198,60,.88)'; c.fillRect(X0, Lv.y3, X1 - X0, Lv.y2 - Lv.y3 + 1); }
      if (vol(C) > 0) { c.fillStyle = 'rgba(235,248,255,.5)'; c.fillRect(X0, Lv.y3, X1 - X0, 2); }
      if (cry > 0) { var yb2 = Math.max.apply(null, P.map(function (p) { return p[1]; })); for (var q = 0; q < cry * 2; q++) { var x3 = X0 + 12 + hash(q * 5 + 2) * (X1 - X0 - 24), y3 = yb2 - 5 - hash(q * 9) * 6; c.fillStyle = '#fff'; c.fillRect(x3 - 3, y3 - 3, 6, 6); } }
      if (C.gel && C.s > 0) txt(c, '엉김', (X0 + X1) / 2, Lv.y1 + 4, '#3a3226', 15, 'center', 800);
      c.restore();
    }
    function glass(c, C) { var P = poly(C); c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(P[0][0], P[0][1]); c.lineTo(P[3][0], P[3][1]); c.lineTo(P[2][0], P[2][1]); c.lineTo(P[1][0], P[1][1]); c.stroke();
      if (!C.th) { c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 5; c.beginPath(); c.moveTo(C.x0 + 12, C.yb - C.h + 20); c.lineTo(C.x0 + 12, C.yb - 20); c.stroke(); } }
    function stream(c, C, t) { if (C.flow <= 0) return; var lp = lip(C), D = pourTo(C), ty = D === S.F ? 446 : (D.yb - 4 - Math.min(D.h - 6, vol(D) * ua(D) / D.w)), col = C.o > 0 && lay(C).oT > 0 ? 'rgba(240,198,60,.85)' : 'rgba(150,200,240,.8)';
      c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(lp[0], lp[1]); var ex = D === S.F ? 436 : cl(lp[0] + 26, D.x0 + 16, D.x0 + D.w - 14); c.quadraticCurveTo(Math.max(lp[0] + 22, ex - 10), lp[1] + 6, ex, ty); c.stroke(); }
    function handle(c, C, t) { var lp = lip(C), on = S.drag && S.drag.C === C, pulse = .6 + .4 * Math.sin(t * 4);
      c.fillStyle = on ? '#ffd60a' : 'rgba(255,214,10,' + (.55 + .35 * pulse) + ')'; rr(c, lp[0] + 6, lp[1] - 6, 96, 34, 10); c.fill(); fit(c, '기울이기', lp[0] + 54, lp[1] + 18, 86, '#1a1400', 16, 'center', 900); }
    function petri(c, C) { c.strokeStyle = 'rgba(225,240,255,.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(C.x0 - 4, C.yb - C.h); c.lineTo(C.x0 - 4, C.yb + 2); c.lineTo(C.x0 + C.w + 4, C.yb + 2); c.lineTo(C.x0 + C.w + 4, C.yb - C.h); c.stroke(); }
    function evapDish(c) { var E = S.E; c.strokeStyle = 'rgba(235,235,230,.95)'; c.lineWidth = 5; c.beginPath(); c.moveTo(E.x0 - 12, E.yb - E.h - 4); c.quadraticCurveTo(E.x0 - 4, E.yb + 2, E.x0 + 14, E.yb + 3); c.lineTo(E.x0 + E.w - 14, E.yb + 3); c.quadraticCurveTo(E.x0 + E.w + 4, E.yb + 2, E.x0 + E.w + 12, E.yb - E.h - 4); c.stroke(); }
    function tool(c, k, x, y, T, t) {
      c.save(); c.translate(x, y);
      if (k === 'wait') { c.fillStyle = '#c9a86a'; c.fillRect(-26, -40, 52, 7); c.fillRect(-26, 33, 52, 7); c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-20, -33); c.lineTo(20, -33); c.lineTo(3, 0); c.lineTo(20, 33); c.lineTo(-20, 33); c.lineTo(-3, 0); c.closePath(); c.stroke();
        var r = S.hg ? (S.t * .6) % 1 : 0; c.fillStyle = '#f1d38a'; c.beginPath(); c.moveTo(-14 + 14 * r, -28 + 26 * r); c.lineTo(14 - 14 * r, -28 + 26 * r); c.lineTo(0, -2); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-14 * r - 3, 31); c.lineTo(14 * r + 3, 31); c.lineTo(0, 31 - 18 * r - 3); c.closePath(); c.fill(); }
      else if (k === 'drop') { c.fillStyle = '#d64545'; rr(c, -11, -48, 22, 30, 10); c.fill(); c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, -18); c.lineTo(-6, 52); c.lineTo(0, 66); c.lineTo(6, 52); c.lineTo(6, -18); c.stroke();
        var L = T.load || []; for (var i = 0; i < L.length; i++) { c.fillStyle = L[i][0] === 'o' ? 'rgba(240,198,60,.95)' : L[i][0] === 's' ? '#f4efe4' : 'rgba(150,200,240,.9)'; c.fillRect(-4, 48 - i * 15, 8, 15); } }
      else if (k === 'spoon') { c.strokeStyle = '#c7ced8'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -48); c.lineTo(0, 30); c.stroke(); c.fillStyle = '#c7ced8'; c.beginPath(); c.ellipse(0, 40, 14, 9, 0, 0, TAU); c.fill();
        if (T.load && T.load.length) { c.fillStyle = T.load.some(function (q) { return q[0] === 's'; }) ? '#f4efe4' : '#fff'; c.beginPath(); c.ellipse(0, 36, 13, 8, 0, 0, TAU); c.fill(); } }
      else if (k === 'funnel') { c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-40, -40); c.lineTo(-6, 10); c.lineTo(-6, 50); c.moveTo(40, -40); c.lineTo(6, 10); c.lineTo(6, 50); c.stroke(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(-32, -34); c.lineTo(0, 6); c.lineTo(32, -34); c.closePath(); c.fill(); }
      else if (k === 'iod') { c.fillStyle = '#5a3a1e'; rr(c, -18, -30, 36, 58, 8); c.fill(); c.fillStyle = '#8a5a2a'; rr(c, -14, -16, 28, 40, 6); c.fill(); c.fillStyle = '#222'; rr(c, -8, -44, 16, 16, 4); c.fill(); c.strokeStyle = 'rgba(225,240,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -56); c.stroke(); }
      else if (k === 'lens') { c.strokeStyle = '#c9a86a'; c.lineWidth = 6; c.beginPath(); c.arc(-6, -8, 24, 0, TAU); c.stroke(); c.fillStyle = 'rgba(160,210,255,.25)'; c.fill(); c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 10); c.lineTo(34, 34); c.stroke(); }
      c.restore();
    }
    var TN = { wait: ['가만히', '두기'], drop: ['스포이트'], spoon: ['약숟가락'], funnel: ['거름', '장치'], iod: ['아이오딘', '용액'], lens: ['돋보기'] };
    function lensPanel(c, t) {
      c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, 668, 10, 442, 312, 16); c.fill();
      var cx0 = 780, cy0 = 148, R = 110, C = S.sel ? S[S.sel] : null;
      c.save(); c.beginPath(); c.arc(cx0, cy0, R, 0, TAU); c.fillStyle = '#0a1018'; c.fill(); c.clip();
      if (C) { var L = lay(C), items = [], dry = C.w_ === 0 && C.o === 0;
        /* 아래부터: 녹말·결정 → 소금물 → 카놀라유 (한 알갱이 = 입자 하나로 그림) */
        var bot = [], mid = [], top = [];
        for (var i = 0; i < L.sS; i++) bot.push('s'); for (i = 0; i < L.wS; i++) bot.push('w');
        for (i = 0; i < C.s - L.sS; i++) mid.push('s'); for (i = 0; i < C.o - L.oT; i++) mid.push('o'); for (i = 0; i < C.w_ - L.wS; i++) mid.push('w');
        for (i = 0; i < L.oT; i++) top.push('o');
        var dn = dis(C), salt = []; for (i = 0; i < C.n; i++) salt.push(i < dn ? 'nd' : 'nc');
        var rows = [[bot, 228], [mid, 150], [top, 70]], tot = bot.length + mid.length + top.length || 1;
        var yB = cy0 + R - 8, hAll = 2 * R - 20, y = yB;
        [bot, mid, top].forEach(function (A, li) { var hh = A.length / tot * hAll; if (!A.length) return;
          if (li === 1 || (li === 0 && !L.sS)) { c.fillStyle = 'rgba(120,180,235,.12)'; c.fillRect(cx0 - R, y - hh, 2 * R, hh); }
          if (li === 2) { c.fillStyle = 'rgba(240,198,60,.16)'; c.fillRect(cx0 - R, y - hh, 2 * R, hh); }
          A.forEach(function (k, j) { var u = hash(j * 7 + li * 31 + 1), v = hash(j * 13 + li * 17 + 2); pk(c, k, cx0 - R + 14 + u * (2 * R - 28) + Math.sin(t * 1.5 + j) * (li === 0 && k === 's' ? 0 : 2), y - 8 - v * Math.max(2, hh - 16), 7, C.iod); });
          var nd = salt.filter(function (q) { return q === 'nd'; }).length; if (li === 1 || (li === 0 && !mid.length)) { for (var q = 0; q < nd; q++) pk(c, 'n', cx0 - R + 20 + hash(q * 3 + 77) * (2 * R - 40), y - 8 - hash(q * 5 + 9) * Math.max(2, hh - 16), 5.5); salt = salt.filter(function (s2) { return s2 !== 'nd'; }); }
          y -= hh; });
        if (dry) { for (var q2 = 0; q2 < C.n; q2++) pk(c, 'n', cx0 - 66 + hash(q2 * 3 + 5) * 132, cy0 + 40 + hash(q2 * 7) * 36, 7); }
        else salt.filter(function (q3) { return q3 === 'nc'; }).forEach(function (_, q4) { pk(c, 'n', cx0 - 60 + q4 * 14, yB - 10, 6); });
      } else { txt(c, '돋보기를', cx0, cy0 - 6, '#aeb8c6', 20, 'center', 800); txt(c, '그릇에 놓아요', cx0, cy0 + 24, '#aeb8c6', 20, 'center', 800); }
      c.restore(); c.strokeStyle = '#c9a86a'; c.lineWidth = 7; c.beginPath(); c.arc(cx0, cy0, R, 0, TAU); c.stroke();
      var x = 906; txt(c, C ? C.name : '입자 모형', x, 44, '#fff', 20, 'left', 900);
      ['o', 's', 'n', 'w'].forEach(function (k, i) { var v = C ? (k === 'w' ? C.w_ : C[k]) : null; pk(c, k, x + 10, 80 + i * 40, 8); txt(c, KD[k][1] + (C ? ' ' + v : ''), x + 28, 88 + i * 40, '#e8eef6', 19, 'left', 800); });
      var tw = 0, to = 0, ts = 0, tn = 0; BOX.concat(['F']).forEach(function (id) { var B = S[id]; to += B.o; ts += B.s; tn += B.n; tw += B.w_; });
      ['drop', 'spoon'].forEach(function (k) { (S.tools[k].load || []).forEach(function (q) { if (q[0] === 'w') { tw++; tn += q[1]; } else if (q[0] === 'c') tn++; else if (q[0] === 'o') to++; else ts++; }); });
      txt(c, '공기 중 ○' + S.air, x, 248, '#aeb8c6', 17, 'left', 700); txt(c, '(꾸민 모형)', x, 276, '#8e98a8', 15, 'left', 700);
      fit(c, '모든 곳의 합 ■' + to + ' ●' + ts + ' ◆' + tn + ' ○' + (tw + S.air), 682, 310, 420, '#c7d2e0', 17, 'left', 800);
    }
    function draw(c) {
      var t = S.t; c.clearRect(0, 0, W, H); bench(c, W, H, FLOOR);
      /* 도구 선반 */
      c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, 8, 10, 648, 200, 16); c.fill();
      Object.keys(TN).forEach(function (k, i) { var T = S.tools[k], hx = T.hx; c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 2; rr(c, hx - 48, 20, 96, 140, 12); c.stroke();
        var ln = TN[k]; ln.forEach(function (s, j) { fit(c, s, hx, (ln.length > 1 ? 177 : 188) + j * 23, 98, '#e8eef6', 16, 'center', 800); }); });
      lensPanel(c, t);
      /* 받침 · 그릇 */
      c.fillStyle = '#5b4632'; rr(c, 46, 414, 228, 286, 8); c.fill(); c.fillStyle = '#6b543c'; c.fillRect(46, 414, 228, 10); rr(c, 356, 604, 160, 96, 8); c.fillStyle = '#5b4632'; c.fill(); c.fillStyle = '#6b543c'; c.fillRect(356, 604, 160, 10);
      ['A', 'B'].forEach(function (id) { var C = S[id]; liquid(c, C, t); glass(c, C); });
      /* 가열 장치 + 증발 접시 */
      var hp = S.pow; c.fillStyle = '#3b414c'; rr(c, 606, 658, 190, 42, 8); c.fill(); c.fillStyle = 'rgba(255,' + Math.round(110 - 60 * hp) + ',40,' + (.15 + .8 * hp) + ')'; rr(c, 618, 654, 166, 6, 3); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 4; c.beginPath(); c.moveTo(636, 686); c.lineTo(764, 686); c.stroke(); var kb = knob(); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(kb.x, kb.y, 12, 0, TAU); c.fill(); txt(c, '불 세기', 700, 724, '#e8eef6', 16, 'center', 800);
      liquid(c, S.E, t); evapDish(c);
      if (hp > .05 && S.E.w_ > 0) { for (var i = 0; i < 4; i++) { var ph = (t * .6 + i / 4) % 1; c.strokeStyle = 'rgba(255,255,255,' + (.35 * (1 - ph)) + ')'; c.lineWidth = 4; c.beginPath(); c.moveTo(660 + i * 28, 600 - ph * 50); c.quadraticCurveTo(650 + i * 28, 585 - ph * 50, 660 + i * 28, 570 - ph * 50); c.stroke(); } }
      ['P1', 'P2'].forEach(function (id) { liquid(c, S[id], t); petri(c, S[id]); });
      /* 거름 장치가 받는 비커 위에 있으면 */
      if (S.fun) { tool(c, 'funnel', 436, 470, S.tools.funnel, t); var F = S.F; if (F.s + F.n > 0) { c.fillStyle = F.iod ? '#2b3a8f' : '#f4efe4'; c.beginPath(); c.moveTo(412, 450); c.lineTo(460, 450); c.lineTo(436, 472); c.closePath(); c.fill(); }
        if (F.w_ + F.o > 0) { c.fillStyle = F.o ? 'rgba(240,198,60,.85)' : 'rgba(150,200,240,.8)'; c.fillRect(433, 480, 6, 40); } }
      stream(c, S.A, t); stream(c, S.B, t); handle(c, S.A, t); if (!S.fun) handle(c, S.B, t);
      /* 이름표 */
      var NM = [[S.A, 160, 560], [S.B, 436, 660], [S.E, 700, 750], [S.P1, 880, 724], [S.P2, 1028, 724]];
      NM.forEach(function (q) { fit(c, q[0].name, q[1], q[2], 150, q[0] === S[S.sel] ? '#ffd60a' : '#e8eef6', 18, 'center', 800); });
      if (S.sel) { var Cs = S[S.sel]; c.strokeStyle = 'rgba(201,168,106,.9)'; c.lineWidth = 3; c.setLineDash([6, 6]); rr(c, Cs.x0 - 10, Cs.yb - Cs.h - 10, Cs.w + 20, Cs.h + 20, 10); c.stroke(); c.setLineDash([]); }
      if (S.hg || (hp > .05 && S.E.w_ > 0)) txt(c, '⏩ 시간을 빨리 감아 보여 줘요', 1110, 350, '#ffd60a', 18, 'right', 800);
      /* 도구 (선반 위 또는 들고 있는 것) */
      Object.keys(TN).forEach(function (k) { var T = S.tools[k]; if (k === 'funnel' && S.fun) return; tool(c, k, T.x, T.y, T, t); });
      
    }

    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); }, st: function () { return S; },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.n }; } };   /* n: 모은 물질 수(카놀라유·녹말·소금) */
  }

  window.PR8 = { createDesign: createDesign, pk: pk, KD: KD, bench: bench, area: area, below: below, levelFor: levelFor };
})();
