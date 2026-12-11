/* 수업 화면 그림 (일러스트 · 움직이는 그래픽)
   - 장면 안 <svg class="ill" data-ill="이름" viewBox="…"> 에 그림을 그림 (출판사 그림 대신 직접 그린 그림)
   - 색 규칙: 중력 빨강, 그 밖의 힘 파랑, 운동 방향·속도 초록, 상황 그림의 '움직이는 방향'은 회색 점선
   - 움직이는 그림은 실제 물리로 계산하고, 그 장면이 화면에 보일 때만 움직임
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var NS = 'http://www.w3.org/2000/svg';
var RED = '#D93025', BLUE = '#1A66D9', GREEN = '#1E8E3E', GRAY = '#8E8E93', INK = '#1d1d1f';
var SKIN = '#F2C29B', HAIR = '#3B2A20';
var uid = 0;
function el(tag, a, p) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
function txt(p, x, y, s, o) { o = o || {}; var t = el('text', { x: x, y: y, fill: o.c || INK, 'font-size': o.s || 16, 'font-weight': o.w || 700, 'text-anchor': o.a || 'start' }, p); t.textContent = s; return t; }
function grad(svg, type, stops, attrs) { var id = 'g' + (++uid), d = svg.querySelector('defs') || el('defs', {}, svg); var g = el(type, Object.assign({ id: id }, attrs || {}), d); stops.forEach(function (s, i) { el('stop', { offset: s[0], 'stop-color': s[1] }, g); }); return 'url(#' + id + ')'; }
/* 화살표(머리 포함) 경로 */
function ap(x1, y1, x2, y2, w) {
  var L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return '';
  var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(16, L * .55), bx = x2 - ux * h, by = y2 - uy * h, nx = -uy, ny = ux, q = w / 2;
  return 'M' + (x1 + nx * q) + ' ' + (y1 + ny * q) + 'L' + (bx + nx * q) + ' ' + (by + ny * q) + 'L' + (bx + nx * w * 1.6) + ' ' + (by + ny * w * 1.6) + 'L' + x2 + ' ' + y2 + 'L' + (bx - nx * w * 1.6) + ' ' + (by - ny * w * 1.6) + 'L' + (bx - nx * q) + ' ' + (by - ny * q) + 'L' + (x1 - nx * q) + ' ' + (y1 - ny * q) + 'Z';
}
function arrow(p, x1, y1, x2, y2, c, w) { return el('path', { d: ap(x1, y1, x2, y2, w || 6), fill: c }, p); }
/* 회색 점선 '움직이는 방향' */
function moveDir(p, x1, y1, x2, y2, label, lx, ly) {
  var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  el('path', { d: 'M' + x1 + ' ' + y1 + 'L' + (x2 - ux * 14) + ' ' + (y2 - uy * 14), stroke: GRAY, 'stroke-width': 4, 'stroke-dasharray': '8 7', fill: 'none' }, p);
  arrow(p, x2 - ux * 18, y2 - uy * 18, x2, y2, GRAY, 4);
  if (label) txt(p, lx, ly, label, { c: '#6e6e73', s: 15 });
}
function shadow(p, x, y, rx) { el('ellipse', { cx: x, cy: y, rx: rx, ry: rx * .16, fill: 'rgba(0,0,0,.13)' }, p); }
function bg(svg, w, h, c) { el('rect', { width: w, height: h, fill: c || '#fff' }, svg); }
/* ---------- 사람 그리기 (실제 비율: 머리 높이 s 기준 약 7.5등신, 근육 굵기를 살린 팔다리) ----------
   옆모습 human(): 각도는 '아래로 곧게'를 0으로, 바라보는 쪽으로 갈수록 +.  dir = 1 오른쪽을 봄, -1 왼쪽을 봄
   legs[i] = {h: 허벅지 각도, k: 정강이 각도},  arms[i] = {s: 위팔 각도, e: 아래팔 각도} 또는 {to:[x,y]} (손 위치, 팔꿈치는 자동)
   앞모습 humanFront(): arms[i].to 로 손 위치 (i = 0 그림의 왼쪽) */
function rad(d) { return d * Math.PI / 180; }
function shade(c, k) { var n = parseInt(c.slice(1), 16), r = Math.round((n >> 16) * k), g = Math.round((n >> 8 & 255) * k), b = Math.round((n & 255) * k); return '#' + ((1 << 24) + (Math.min(255, r) << 16) + (Math.min(255, g) << 8) + Math.min(255, b)).toString(16).slice(1); }
function ik(s, t, L1, L2, bend) { var dx = t[0] - s[0], dy = t[1] - s[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), L1 + L2 - .5)), a = Math.atan2(dy, dx), c = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), b = Math.acos(Math.max(-1, Math.min(1, c))), q = a + bend * b; return [s[0] + L1 * Math.cos(q), s[1] + L1 * Math.sin(q)]; }
function f1(v) { return Math.round(v * 10) / 10; }
/* 두 원을 감싸는 매끈한 캡슐 (굵기가 변하는 팔다리 한 마디) */
function capD(a, ra, b, rb) {
  var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  if (d < Math.abs(ra - rb) + .01) { var r = Math.max(ra, rb), c = ra > rb ? a : b; return 'M' + f1(c[0] - r) + ' ' + f1(c[1]) + 'a' + r + ' ' + r + ' 0 1 0 ' + f1(2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + f1(-2 * r) + ' 0Z'; }
  var ph = Math.atan2(dy, dx), al = Math.acos((ra - rb) / d);
  function pt(c, r, t) { return f1(c[0] + r * Math.cos(t)) + ' ' + f1(c[1] + r * Math.sin(t)); }
  return 'M' + pt(a, ra, ph + al) + 'L' + pt(b, rb, ph + al) + 'A' + rb + ' ' + rb + ' 0 ' + (al > Math.PI / 2 ? 1 : 0) + ' 0 ' + pt(b, rb, ph - al) + 'L' + pt(a, ra, ph - al) + 'A' + ra + ' ' + ra + ' 0 ' + (al < Math.PI / 2 ? 1 : 0) + ' 0 ' + pt(a, ra, ph + al) + 'Z';
}
function chain(p, pts, rs, fill, edge) {   // 여러 마디를 한 덩어리로
  var d = ''; for (var i = 0; i < pts.length - 1; i++) d += capD(pts[i], rs[i], pts[i + 1], rs[i + 1]);
  el('path', { d: d, fill: edge || shade(fill, .7), stroke: edge || shade(fill, .7), 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, p);
  return el('path', { d: d, fill: fill }, p);
}
function limb(p, pts, w, fill, edge) { return chain(p, pts, pts.map(function () { return w / 2; }), fill, edge); }
function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
/* 점들을 지나는 매끈한 닫힌 곡선 */
function smooth(pts) {
  var n = pts.length, d = 'M' + f1(pts[0][0]) + ' ' + f1(pts[0][1]);
  for (var i = 0; i < n; i++) { var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += 'C' + f1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f1(p2[0]) + ' ' + f1(p2[1]); }
  return d + 'Z';
}
/* 손: 손목 w 에서 방향 ang(라디안)으로, 주먹(fist) 또는 편 손 */
function hand(p, w, ang, s, sk, o) {
  o = o || {}; var g = el('g', { transform: 'translate(' + f1(w[0]) + ' ' + f1(w[1]) + ') rotate(' + f1(ang * 180 / Math.PI) + ')' }, p), ed = shade(sk, .72), fl = o.flip ? -1 : 1;
  if (o.fist) { el('path', { d: smooth([[-.02 * s, -.15 * s], [.22 * s, -.19 * s], [.42 * s, -.12 * s], [.46 * s, .1 * s], [.3 * s, .19 * s * fl], [.04 * s, .16 * s]]), fill: sk, stroke: ed, 'stroke-width': 1.3 }, g); }
  else {
    el('path', { d: smooth([[-.02 * s, -.13 * s], [.3 * s, -.15 * s], [.62 * s, -.1 * s], [.7 * s, 0], [.62 * s, .1 * s], [.3 * s, .14 * s], [0, .13 * s]]), fill: sk, stroke: ed, 'stroke-width': 1.3 }, g);
    el('path', { d: 'M' + (.36 * s) + ' ' + (-.04 * s) + 'L' + (.6 * s) + ' ' + (-.03 * s) + 'M' + (.36 * s) + ' ' + (.05 * s) + 'L' + (.58 * s) + ' ' + (.05 * s), stroke: ed, 'stroke-width': .9, opacity: .7 }, g);
  }
  if (o.fist) el('path', { d: 'M' + (.3 * s) + ' ' + (-.14 * s) + ' Q' + (.42 * s) + ' 0 ' + (.3 * s) + ' ' + (.15 * s), stroke: ed, 'stroke-width': 1, fill: 'none', opacity: .8 }, g);
  if (o.thumb !== false && !o.fist) el('path', { d: smooth([[.06 * s, -.1 * s * fl], [.2 * s, -.2 * s * fl], [.34 * s, -.24 * s * fl], [.36 * s, -.17 * s * fl], [.2 * s, -.08 * s * fl]]), fill: sk, stroke: ed, 'stroke-width': 1.1 }, g);
  return g;
}
function human(p, o) {
  var s = o.s, dir = o.dir || 1, g = el('g', {}, p);
  var L = { neck: .3 * s, torso: 2.45 * s, ua: 1.42 * s, fa: 1.25 * s, th: 1.95 * s, sh: 1.88 * s };
  var C = { skin: o.skin || SKIN, shirt: o.shirt || '#2F6FB0', pants: o.pants || '#33415C', shoe: o.shoe || '#2B2B2B', hair: o.hair || HAIR };
  var legs = o.legs || [{ h: 3, k: 0 }, { h: -3, k: 0 }], arms = o.arms || [{ s: -6, e: -2 }, { s: 6, e: 12 }];
  function P(b, len, ang) { return [b[0] + dir * len * Math.sin(rad(ang)), b[1] + len * Math.cos(rad(ang))]; }
  function Lc(x, y, base, ang) { return [base[0] + dir * (x * Math.cos(rad(ang)) + y * Math.sin(rad(ang))), base[1] + (-x * Math.sin(rad(ang)) * 0 + y * Math.cos(rad(ang))) - x * Math.sin(rad(ang)) * 0]; }
  var drop = Math.max.apply(null, legs.map(function (l) { return L.th * Math.cos(rad(l.h)) + L.sh * Math.cos(rad(l.k)); }));
  var hip = [o.x, o.hipY != null ? o.hipY : o.ground - drop - .2 * s], lean = o.lean || 0;
  var sh = P(hip, -L.torso, lean);   // 위로
  sh = [hip[0] + dir * L.torso * Math.sin(rad(lean)), hip[1] - L.torso * Math.cos(rad(lean))];
  var ht = lean + (o.head || 0), neckTop = [sh[0] + dir * L.neck * Math.sin(rad(lean + (o.head || 0) * .5)), sh[1] - L.neck * Math.cos(rad(lean + (o.head || 0) * .5))];
  var hc = [neckTop[0] + dir * .5 * s * Math.sin(rad(ht)) + dir * .08 * s * Math.cos(rad(ht)), neckTop[1] - .5 * s * Math.cos(rad(ht)) + .08 * s * Math.sin(rad(ht))];
  var J = { hip: hip, sh: sh, head: hc, knees: [], feet: [], elbows: [], hands: [] };
  legs.forEach(function (l) { var kn = P(hip, L.th, l.h); J.knees.push(kn); J.feet.push(P(kn, L.sh, l.k)); });
  // 몸통 좌표: u = 엉덩이→어깨 단위벡터, n = 앞쪽
  var ux = (sh[0] - hip[0]) / L.torso, uy = (sh[1] - hip[1]) / L.torso, nx = -uy * dir, ny = ux * dir;
  if (dir < 0) { nx = uy; ny = -ux; } else { nx = -uy; ny = ux; }
  nx = dir * Math.cos(rad(lean)); ny = dir * 0 + Math.sin(rad(lean));
  function T(a, b) { return [hip[0] + nx * a * s + ux * b * s, hip[1] + ny * a * s + uy * b * s]; }   // a: 앞(+)/뒤(-), b: 위로
  var spt = T(-.02, 2.2);
  arms.forEach(function (a, i) {
    var sp = i ? spt : T(-.1, 2.24), e, h;
    if (a.to) { h = a.to; e = ik(sp, h, L.ua, L.fa, (a.bend || 1) * dir); } else { e = P(sp, L.ua, a.s); h = P(e, L.fa, a.e); }
    J.elbows.push(e); J.hands.push(h); a._sp = sp;
  });
  function leg(i, near) {
    var kn = J.knees[i], ft = J.feet[i], l = legs[i], c = near ? C.pants : shade(C.pants, .8);
    var calf = lerp(kn, ft, .3); calf = [calf[0] - dir * .06 * s * Math.cos(rad(l.k)), calf[1] + .06 * s * Math.sin(rad(l.k)) * dir * 0];
    if (o.shorts) { chain(g, [hip, lerp(hip, kn, .7)], [.5 * s, .37 * s], c); chain(g, [lerp(hip, kn, .66), kn, calf, ft], [.3 * s, .25 * s, .26 * s, .14 * s], near ? C.skin : shade(C.skin, .88)); }
    else chain(g, [hip, kn, calf, ft], [.46 * s, .27 * s, .27 * s, .16 * s], c);
    if (o.guards) chain(g, [lerp(kn, ft, -.05), lerp(kn, ft, .85)], [.3 * s, .22 * s], near ? o.guards : shade(o.guards, .8));
    // 신발 (옆모습): 발목에서 앞으로, 발바닥은 정강이에 대해 거의 직각 — 땅에 닿은 발은 수평
    var fa = o.footAng != null ? o.footAng : (Math.abs(ft[1] - o.ground) < .5 * s ? 0 : l.k * .6);
    var sg = el('g', { transform: 'translate(' + f1(ft[0]) + ' ' + f1(ft[1]) + ') rotate(' + f1(-dir * fa) + ') scale(' + dir + ' 1)' }, g);
    el('path', { d: smooth([[-.22 * s, -.18 * s], [.12 * s, -.16 * s], [.5 * s, .0], [.78 * s, .1 * s], [.8 * s, .2 * s], [-.24 * s, .2 * s], [-.3 * s, .02 * s]]), fill: near ? C.shoe : shade(C.shoe, 1.18), stroke: shade(C.shoe, .6), 'stroke-width': 1.2 }, sg);
    el('path', { d: 'M' + (-.3 * s) + ' ' + (.16 * s) + 'L' + (.8 * s) + ' ' + (.16 * s), stroke: shade(C.shoe, 1.6), 'stroke-width': .07 * s }, sg);
  }
  function arm(i, near) {
    var a = arms[i], sp = a._sp, e = J.elbows[i], h = J.hands[i], sk = near ? C.skin : shade(C.skin, .9), sc = near ? C.shirt : shade(C.shirt, .82);
    var fm = lerp(e, h, .35);
    if (o.long) chain(g, [sp, e, fm, h], [.27 * s, .2 * s, .2 * s, .14 * s], sc);
    else { chain(g, [sp, e, fm, h], [.23 * s, .16 * s, .17 * s, .11 * s], sk); chain(g, [sp, lerp(sp, e, .55)], [.3 * s, .24 * s], sc); }
    if (!a.noHand) { var ang = Math.atan2(h[1] - e[1], h[0] - e[0]) + rad(a.wrist || 0) * dir; hand(g, h, ang, s, sk, { fist: a.fist, flip: dir < 0 ? !a.flipHand : a.flipHand }); J.handTip = J.handTip || []; J.handTip[i] = [h[0] + .45 * s * Math.cos(ang), h[1] + .45 * s * Math.sin(ang)]; }
  }
  if (o.shadow !== false) el('ellipse', { cx: (J.feet[0][0] + J.feet[1][0]) / 2 + dir * .3 * s, cy: o.ground + .15 * s, rx: 1.7 * s, ry: .2 * s, fill: 'rgba(0,0,0,.13)' }, g);
  arm(0, false); leg(0, false);
  // 몸통 옆모습: 등 · 엉덩이는 뒤로, 가슴은 앞으로
  var body = [T(.12, 2.5), T(.42, 2.15), T(.5, 1.7), T(.36, 1.15), T(.38, .6), T(.32, .1), T(.05, -.2), T(-.32, -.12), T(-.46, .22), T(-.34, .9), T(-.38, 1.5), T(-.42, 2.05), T(-.26, 2.45)];
  el('path', { d: smooth(body), fill: C.shirt, stroke: shade(C.shirt, .7), 'stroke-width': 2 }, g);
  if (!o.shorts || true) el('path', { d: smooth([T(.37, .55), T(.33, .05), T(.05, -.22), T(-.32, -.14), T(-.46, .22), T(-.4, .55)]), fill: C.pants, stroke: shade(C.pants, .7), 'stroke-width': 1.6 }, g);
  if (o.vest) el('path', { d: smooth([T(.14, 2.42), T(.5, 2.1), T(.58, 1.6), T(.46, .95), T(.2, .8), T(.18, 1.6), T(.05, 2.3)]), fill: o.vest, stroke: shade(o.vest, .65), 'stroke-width': 1.4 }, g);
  leg(1, true);
  // 목 · 머리
  chain(g, [T(.04, 2.3), neckTop], [.19 * s, .17 * s], C.skin);
  var hg = el('g', { transform: 'translate(' + f1(hc[0]) + ' ' + f1(hc[1]) + ') rotate(' + f1(dir * ht) + ') scale(' + dir + ' 1)' }, g), q = s;
  // 옆얼굴 (오른쪽을 봄): 이마 · 코 · 입술 · 턱 · 뒤통수
  el('path', { d: smooth([[-.06 * q, -.52 * q], [.24 * q, -.46 * q], [.38 * q, -.26 * q], [.4 * q, -.1 * q], [.48 * q, .04 * q], [.4 * q, .1 * q], [.4 * q, .22 * q], [.36 * q, .34 * q], [.24 * q, .44 * q], [.04 * q, .44 * q], [-.12 * q, .3 * q], [-.38 * q, .14 * q], [-.44 * q, -.16 * q], [-.32 * q, -.42 * q]]), fill: C.skin, stroke: shade(C.skin, .74), 'stroke-width': 1.3 }, hg);
  el('path', { d: smooth([[-.14 * q, -.06 * q], [-.04 * q, -.08 * q], [-.02 * q, .06 * q], [-.1 * q, .14 * q], [-.18 * q, .06 * q]]), fill: shade(C.skin, .9), stroke: shade(C.skin, .74), 'stroke-width': 1 }, hg);
  el('path', { d: 'M' + (.2 * q) + ' ' + (-.1 * q) + ' q' + (.05 * q) + ' ' + (-.04 * q) + ' ' + (.11 * q) + ' 0', stroke: INK, 'stroke-width': .055 * q, fill: 'none', 'stroke-linecap': 'round' }, hg);
  el('ellipse', { cx: .27 * q, cy: -.08 * q, rx: .035 * q, ry: .045 * q, fill: INK }, hg);
  el('path', { d: 'M' + (.18 * q) + ' ' + (-.2 * q) + ' q' + (.08 * q) + ' ' + (-.04 * q) + ' ' + (.17 * q) + ' ' + (-.01 * q), stroke: shade(C.hair, .9), 'stroke-width': .045 * q, fill: 'none', 'stroke-linecap': 'round' }, hg);
  el('path', { d: 'M' + (.27 * q) + ' ' + (.25 * q) + ' q' + (.06 * q) + ' ' + (.02 * q) + ' ' + (.11 * q) + ' ' + (-.01 * q), stroke: shade(C.skin, .55), 'stroke-width': .035 * q, fill: 'none', 'stroke-linecap': 'round' }, hg);
  if (o.helmet) {
    el('path', { d: smooth([[-.48 * q, .06 * q], [-.5 * q, -.3 * q], [-.3 * q, -.56 * q], [.06 * q, -.6 * q], [.34 * q, -.44 * q], [.44 * q, -.22 * q], [o.mask ? .3 * q : .62 * q, -.16 * q], [.2 * q, -.2 * q], [-.1 * q, -.06 * q], [-.2 * q, .12 * q]]), fill: o.helmet, stroke: shade(o.helmet, .65), 'stroke-width': 1.3 }, hg);
    if (o.flap !== false && !o.mask) el('path', { d: smooth([[-.28 * q, -.08 * q], [-.06 * q, -.1 * q], [.02 * q, .1 * q], [-.1 * q, .26 * q], [-.3 * q, .16 * q]]), fill: o.helmet, stroke: shade(o.helmet, .65), 'stroke-width': 1.2 }, hg);
    if (o.mask) {
      el('path', { d: 'M' + (.32 * q) + ' ' + (-.36 * q) + ' Q' + (.66 * q) + ' ' + (-.2 * q) + ' ' + (.6 * q) + ' ' + (.2 * q) + ' Q' + (.54 * q) + ' ' + (.52 * q) + ' ' + (.2 * q) + ' ' + (.56 * q), stroke: '#2B2B2B', 'stroke-width': .07 * q, fill: 'none', 'stroke-linecap': 'round' }, hg);
      [-.14, .02, .18, .34].forEach(function (y) { el('path', { d: 'M' + (.3 * q) + ' ' + (y * q) + ' L' + (.62 * q - Math.abs(y - .05) * .3 * q) + ' ' + (y * q), stroke: '#2B2B2B', 'stroke-width': .05 * q, 'stroke-linecap': 'round' }, hg); });
      el('path', { d: 'M' + (.46 * q) + ' ' + (-.3 * q) + ' L' + (.46 * q) + ' ' + (.5 * q), stroke: '#2B2B2B', 'stroke-width': .05 * q }, hg);
      el('path', { d: 'M' + (.3 * q) + ' ' + (-.3 * q) + ' Q' + (-.1 * q) + ' ' + (.1 * q) + ' ' + (.04 * q) + ' ' + (.48 * q), stroke: '#2B2B2B', 'stroke-width': .06 * q, fill: 'none' }, hg);
    }
  } else if (o.cap) {
    el('path', { d: smooth([[-.44 * q, -.06 * q], [-.42 * q, -.38 * q], [-.1 * q, -.6 * q], [.26 * q, -.5 * q], [.4 * q, -.26 * q], [.72 * q, -.2 * q], [.38 * q, -.16 * q], [-.1 * q, -.18 * q]]), fill: o.cap, stroke: shade(o.cap, .65), 'stroke-width': 1.2 }, hg);
  } else {
    el('path', { d: smooth([[-.46 * q, .12 * q], [-.48 * q, -.24 * q], [-.28 * q, -.54 * q], [.06 * q, -.6 * q], [.32 * q, -.5 * q], [.42 * q, -.3 * q], [.26 * q, -.32 * q], [.1 * q, -.28 * q], [-.02 * q, -.16 * q], [-.08 * q, -.1 * q], [-.22 * q, -.14 * q], [-.26 * q, .06 * q]]), fill: C.hair }, hg);
    if (o.pony) el('path', { d: smooth([[-.42 * q, -.3 * q], [-.62 * q, -.22 * q], [-.72 * q, .1 * q], [-.62 * q, .42 * q], [-.54 * q, .14 * q], [-.42 * q, -.08 * q]]), fill: C.hair }, hg);
  }
  arm(1, true);
  if (o.after) o.after(g, J);
  return J;
}
function humanFront(p, o) {
  var s = o.s, g = el('g', {}, p), x = o.x;
  var C = { skin: o.skin || SKIN, shirt: o.shirt || '#2F6FB0', pants: o.pants || '#33415C', shoe: o.shoe || '#2B2B2B', hair: o.hair || HAIR };
  var hipY = o.ground - 3.95 * s, shY = hipY - 2.45 * s, hcY = shY - .86 * s, J = { hands: [] };
  var spL = [x - .78 * s, shY + .2 * s], spR = [x + .78 * s, shY + .2 * s];
  if (o.shadow !== false) el('ellipse', { cx: x, cy: o.ground + .12 * s, rx: 1.5 * s, ry: .2 * s, fill: 'rgba(0,0,0,.13)' }, g);
  var arms = (o.arms || []).map(function (a, i) { var sp = i ? spR : spL; return { sp: sp, h: a.to, e: ik(sp, a.to, 1.42 * s, 1.25 * s, a.bend || (i ? -1 : 1)), a: a }; });
  // 다리
  [-1, 1].forEach(function (sd) { var hp = [x + sd * .36 * s, hipY + .1 * s], ft = [x + sd * (.42 + (o.stance || 0)) * s, o.ground - .16 * s], kn = lerp(hp, ft, .5); kn[0] += sd * .04 * s;
    chain(g, [hp, kn, lerp(kn, ft, .3), ft], [.42 * s, .27 * s, .28 * s, .16 * s], C.pants);
    el('path', { d: smooth([[ft[0] - .2 * s, o.ground - .26 * s], [ft[0] + .2 * s, o.ground - .26 * s], [ft[0] + .26 * s + sd * .06 * s, o.ground], [ft[0] - .26 * s + sd * .06 * s, o.ground]]), fill: C.shoe }, g); });
  // 몸통: 어깨 · 겨드랑이 · 허리 · 엉덩이
  el('path', { d: smooth([[x, shY - .12 * s], [x + .62 * s, shY - .02 * s], [x + .9 * s, shY + .24 * s], [x + .74 * s, shY + .9 * s], [x + .6 * s, shY + 1.6 * s], [x + .66 * s, hipY], [x, hipY + .12 * s], [x - .66 * s, hipY], [x - .6 * s, shY + 1.6 * s], [x - .74 * s, shY + .9 * s], [x - .9 * s, shY + .24 * s], [x - .62 * s, shY - .02 * s]]), fill: C.shirt, stroke: shade(C.shirt, .7), 'stroke-width': 2 }, g);
  el('path', { d: 'M' + (x - .64 * s) + ' ' + (hipY - .26 * s) + ' L' + (x + .64 * s) + ' ' + (hipY - .26 * s) + ' L' + (x + .68 * s) + ' ' + (hipY + .2 * s) + ' L' + (x - .68 * s) + ' ' + (hipY + .2 * s) + ' Z', fill: C.pants }, g);
  chain(g, [[x, shY], [x, shY - .34 * s]], [.19 * s, .17 * s], C.skin);
  el('path', { d: 'M' + (x - .2 * s) + ' ' + (shY - .05 * s) + ' Q' + x + ' ' + (shY + .16 * s) + ' ' + (x + .2 * s) + ' ' + (shY - .05 * s), fill: shade(C.skin, .92), stroke: shade(C.shirt, .7), 'stroke-width': 1.4 }, g);
  // 팔
  arms.forEach(function (A, i) { var fm = lerp(A.e, A.h, .35); chain(g, [A.sp, A.e, fm, A.h], [.23 * s, .16 * s, .17 * s, .11 * s], C.skin); chain(g, [A.sp, lerp(A.sp, A.e, .45)], [.26 * s, .22 * s], C.shirt);
    var ang = Math.atan2(A.h[1] - A.e[1], A.h[0] - A.e[0]); hand(g, A.h, ang, s, C.skin, { fist: A.a.fist !== false, flip: !i }); J.hands.push(A.h); });
  // 머리 (두 눈 · 코 · 입 · 귀)
  [-1, 1].forEach(function (sd) { el('ellipse', { cx: x + sd * .4 * s, cy: hcY + .04 * s, rx: .08 * s, ry: .13 * s, fill: shade(C.skin, .92), stroke: shade(C.skin, .74), 'stroke-width': 1 }, g); });
  el('path', { d: smooth([[x, hcY - .52 * s], [x + .36 * s, hcY - .4 * s], [x + .41 * s, hcY], [x + .3 * s, hcY + .34 * s], [x, hcY + .5 * s], [x - .3 * s, hcY + .34 * s], [x - .41 * s, hcY], [x - .36 * s, hcY - .4 * s]]), fill: C.skin, stroke: shade(C.skin, .74), 'stroke-width': 1.3 }, g);
  [-1, 1].forEach(function (sd) { el('ellipse', { cx: x + sd * .15 * s, cy: hcY - .02 * s, rx: .04 * s, ry: .05 * s, fill: INK }, g); el('path', { d: 'M' + (x + sd * .07 * s) + ' ' + (hcY - .13 * s) + ' q' + (sd * .08 * s) + ' ' + (-.04 * s) + ' ' + (sd * .16 * s) + ' 0', stroke: shade(C.hair, .9), 'stroke-width': .045 * s, fill: 'none', 'stroke-linecap': 'round' }, g); });
  el('path', { d: 'M' + x + ' ' + (hcY + .02 * s) + ' l' + (-.04 * s) + ' ' + (.13 * s) + ' l' + (.06 * s) + ' ' + (.01 * s), stroke: shade(C.skin, .6), 'stroke-width': .03 * s, fill: 'none', 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M' + (x - .1 * s) + ' ' + (hcY + .27 * s) + ' q' + (.1 * s) + ' ' + (.05 * s) + ' ' + (.2 * s) + ' 0', stroke: shade(C.skin, .55), 'stroke-width': .035 * s, fill: 'none', 'stroke-linecap': 'round' }, g);
  el('path', { d: smooth([[x - .44 * s, hcY + .06 * s], [x - .46 * s, hcY - .36 * s], [x - .2 * s, hcY - .6 * s], [x + .2 * s, hcY - .6 * s], [x + .46 * s, hcY - .36 * s], [x + .44 * s, hcY + .06 * s], [x + .36 * s, hcY - .22 * s], [x + .1 * s, hcY - .3 * s], [x - .2 * s, hcY - .26 * s], [x - .38 * s, hcY - .2 * s]]), fill: C.hair }, g);
  return J;
}
/* 번지점프 하는 사람 (머리가 아래, 발목이 원점, 앞모습) */
function jumper(g, flail) {
  g.innerHTML = ''; var a = flail || 0, s = 9.5;
  limb(g, [[-3, 0], [-4, 36]], 6.4, '#33415C'); limb(g, [[3, 0], [4, 36]], 6.4, '#33415C');
  el('rect', { x: -9, y: -7, width: 18, height: 9, rx: 4, fill: '#F5B400' }, g);
  el('path', { d: 'M-9 34 L9 34 L8 64 Q0 68 -8 64 Z', fill: '#2F6FB0', stroke: shade('#2F6FB0', .72), 'stroke-width': 1.2 }, g);
  [-1, 1].forEach(function (sd) { var sp = [sd * 8, 60], e = [sd * (17 + a * .6), 70], h = [sd * (20 + a * 1.2), 84]; limb(g, [sp, e, h], 4, SKIN); limb(g, [sp, [sp[0] + (e[0] - sp[0]) * .5, sp[1] + (e[1] - sp[1]) * .5]], 5.4, '#2F6FB0'); el('circle', { cx: h[0], cy: h[1], r: 2.6, fill: SKIN }, g); });
  limb(g, [[0, 64], [0, 68]], 3.4, SKIN);
  el('ellipse', { cx: 0, cy: 74, rx: 6.4, ry: 7.6, fill: SKIN, stroke: shade(SKIN, .78), 'stroke-width': 1 }, g);
  el('path', { d: 'M-6.6 74 Q-7 84 0 84 Q7 84 6.6 74 Q4 78 0 78 Q-4 78 -6.6 74 Z', fill: HAIR }, g);
  [-1, 1].forEach(function (sd) { el('ellipse', { cx: sd * 2.4, cy: 72, rx: .9, ry: 1.1, fill: INK }, g); });
  el('path', { d: 'M-1.8 68.5 q1.8 -1 3.6 0', stroke: shade(SKIN, .6), 'stroke-width': .8, fill: 'none' }, g);
}
function ball(p, x, y, r, kind) {
  var c = { base: ['#FFC08A', '#E06A1A'], golf: ['#FFFFFF', '#CFD4DA'], bb: ['#FFFFFF', '#D5D9DF'], volley: ['#FFFFFF', '#D9DEE6'], yel: ['#FFE29A', '#F0A020'] }[kind || 'yel'];
  var g = el('g', {}, p), f = grad(p.ownerSVGElement || p, 'radialGradient', [[0, c[0]], [1, c[1]]], { cx: '.35', cy: '.35', r: '.75' });
  el('circle', { cx: x, cy: y, r: r, fill: f }, g);
  if (kind === 'base') { el('path', { d: 'M' + (x - r) + ' ' + y + 'h' + 2 * r + 'M' + x + ' ' + (y - r) + 'v' + 2 * r, stroke: '#8A3A0A', 'stroke-width': 1.4, opacity: .55 }, g); }
  if (kind === 'volley') { el('path', { d: 'M' + (x - r * .9) + ' ' + (y - r * .3) + 'Q' + x + ' ' + (y + r * .2) + ' ' + (x + r * .9) + ' ' + (y - r * .3) + 'M' + (x - r * .2) + ' ' + (y - r * .95) + 'Q' + (x + r * .3) + ' ' + y + ' ' + (x - r * .1) + ' ' + (y + r * .95), stroke: '#2F6FB0', 'stroke-width': 2, fill: 'none', opacity: .8 }, g); }
  if (kind === 'bb') { el('path', { d: 'M' + (x - r * .55) + ' ' + (y - r * .8) + 'Q' + (x - r * .1) + ' ' + y + ' ' + (x - r * .55) + ' ' + (y + r * .8) + 'M' + (x + r * .55) + ' ' + (y - r * .8) + 'Q' + (x + r * .1) + ' ' + y + ' ' + (x + r * .55) + ' ' + (y + r * .8), stroke: '#D23B2E', 'stroke-width': Math.max(1, r * .16), fill: 'none' }, g); }
  if (kind === 'golf') { for (var i = 0; i < 7; i++) el('circle', { cx: x + Math.cos(i) * r * .5, cy: y + Math.sin(i * 1.7) * r * .5, r: 1.1, fill: '#B8BEC6' }, g); }
  return g;
}
function speedLines(p, x, y, dx, dy, n) { for (var i = 0; i < (n || 3); i++) { var o = (i - 1) * 9; el('path', { d: 'M' + (x - dy * o / 20) + ' ' + (y + dx * o / 20) + 'l' + dx + ' ' + dy, stroke: '#9AA6B2', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .7 }, p); } }

var DRAW = {};
var ANIM = [];   // 움직이는 그림: {svg, step(dt), draw()}

/* ===== 1차시 도입 · 번지점프 (움직이는 그래픽: 줄이 늘어나 있을 때만 탄성력) ===== */
DRAW.bungee = function (svg) {
  el('rect', { width: 580, height: 330, fill: grad(svg, 'linearGradient', [[0, '#9CC7F0'], [1, '#DCEEFB']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  var cl = grad(svg, 'linearGradient', [[0, '#5E7D54'], [1, '#7C9C6E']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  el('path', { d: 'M0 330 L0 70 Q40 90 60 140 Q80 200 70 330 Z', fill: cl }, svg);
  el('path', { d: 'M580 330 L580 60 Q540 90 525 150 Q505 220 520 330 Z', fill: cl }, svg);
  el('path', { d: 'M60 312 Q290 300 520 312 L520 330 L60 330 Z', fill: grad(svg, 'linearGradient', [[0, '#5BB6C9'], [1, '#3A8FA6']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 34, width: 580, height: 14, fill: '#5B4636' }, svg); el('rect', { x: 0, y: 46, width: 580, height: 4, fill: '#3E2F24' }, svg);
  for (var x = 6; x < 580; x += 26) el('rect', { x: x, y: 18, width: 4, height: 16, fill: '#6E5644' }, svg);
  el('rect', { x: 0, y: 16, width: 580, height: 4, fill: '#6E5644' }, svg);
  var AX = 250, AY = 48, S = 6.2;        // 1 m = 6.2 px
  el('rect', { x: AX - 8, y: AY - 2, width: 16, height: 8, rx: 3, fill: '#F5B400' }, svg);
  var cord = el('path', { fill: 'none', stroke: '#E8402F', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg), man = el('g', {}, svg);
  var fG = el('path', { fill: RED }, svg), fE = el('path', { fill: BLUE }, svg);
  var tG = txt(svg, 0, 0, '중력', { c: RED, s: 18, w: 800 }), tE = txt(svg, 0, 0, '탄성력', { c: BLUE, s: 18, w: 800, a: 'end' });
  var note = txt(svg, 566, 300, '', { s: 15, a: 'end' });
  // 질량 60 kg, 줄 자연 길이 12 m, 용수철 상수 141 N/m, 약한 공기 저항
  var m = 60, g = 9.8, L0 = 12, k = 141, c = 22, d = 0, v = 0, t = 0, GPX = 34;
  function draw() {
    var ankY = AY + d * S, comY = ankY + 40, st = Math.max(0, d - L0), eL = GPX * k * st / (m * g);
    if (st > 0) cord.setAttribute('d', 'M' + AX + ' ' + AY + ' L' + AX + ' ' + ankY);
    else { var sag = (L0 - d) * S * .5; cord.setAttribute('d', 'M' + AX + ' ' + AY + ' C' + (AX + 30 + sag * .35) + ' ' + (AY + sag * .9 + d * S * .25) + ' ' + (AX + 26 + sag * .35) + ' ' + (ankY - 10) + ' ' + AX + ' ' + ankY); }
    jumper(man, Math.max(0, Math.min(10, -v * 1.2))); man.setAttribute('transform', 'translate(' + AX + ' ' + ankY + ')');
    fG.setAttribute('d', ap(AX + 28, comY, AX + 28, comY + GPX, 7)); tG.setAttribute('x', AX + 40); tG.setAttribute('y', comY + GPX - 4);
    fE.setAttribute('d', eL > 2 ? ap(AX - 26, ankY, AX - 26, ankY - eL, 7) : ''); tE.setAttribute('x', AX - 36); tE.setAttribute('y', ankY - Math.max(eL, 14) + 14); tE.style.opacity = eL > 2 ? 1 : 0;
    note.textContent = st > 0 ? '줄이 늘어나 있어요' : '줄이 처져 있어요';
  }
  function step(dt) { for (var i = 0; i < 8; i++) { var h = dt / 8, Fe = d > L0 ? k * (d - L0) : 0; v += (g - Fe / m - c / m * v) * h; d += v * h; } t += dt; if (t > 14) { d = 0; v = 0; t = 0; } }
  ANIM.push({ svg: svg, step: step, draw: draw, still: function () { d = 16.2; v = 0; draw(); } }); draw();
};

/* ===== 1차시 예상 카드 (상황만) ===== */
DRAW.can = function (svg) {
  bg(svg, 360, 220, '#F4F5F7'); el('ellipse', { cx: 160, cy: 201, rx: 54, ry: 7, fill: 'rgba(0,0,0,.14)' }, svg);
  var cx = 160, top = 36, bot = 198, w = 74, l = cx - w / 2, r = cx + w / 2;
  var cg = grad(svg, 'linearGradient', [[0, '#8C949D'], [.22, '#E3E7EB'], [.42, '#FFFFFF'], [.68, '#C3C9D0'], [1, '#7E868F']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  // 쥔 곳이 안쪽으로 조금 오목하게 찌그러진 캔
  el('path', { d: 'M' + l + ' ' + (top + 10) + ' L' + l + ' 88 Q' + (l + 9) + ' 118 ' + l + ' 150 L' + l + ' ' + (bot - 6) + ' Q' + cx + ' ' + (bot + 6) + ' ' + r + ' ' + (bot - 6) + ' L' + r + ' 150 Q' + (r - 7) + ' 118 ' + r + ' 88 L' + r + ' ' + (top + 10) + ' Z', fill: cg, stroke: '#9AA3AD', 'stroke-width': 1.2 }, svg);
  el('ellipse', { cx: cx, cy: top + 10, rx: w / 2, ry: 9, fill: '#D5DAE0', stroke: '#9AA3AD', 'stroke-width': 2 }, svg);
  el('ellipse', { cx: cx, cy: top + 10, rx: w / 2 - 7, ry: 6, fill: '#C2C8CF' }, svg); el('rect', { x: cx - 9, y: top + 5, width: 18, height: 8, rx: 4, fill: '#AEB5BD' }, svg);
  el('path', { d: 'M' + l + ' 160 L' + r + ' 160 L' + r + ' 186 L' + l + ' 186 Z', fill: '#E8402F', opacity: .85 }, svg);
  [[l + 6, 84, 10, 6], [l + 10, 150, 12, -5], [r - 10, 86, -9, 7]].forEach(function (q) { el('path', { d: 'M' + q[0] + ' ' + q[1] + ' l' + q[2] + ' ' + q[3] + ' l' + (q[2] * .4) + ' ' + (q[3] * 1.6), stroke: '#7E868F', 'stroke-width': 1.3, fill: 'none', opacity: .8 }, svg); });
  // 오른쪽에서 감싸 쥔 손: 손등 · 손목은 캔 오른쪽, 네 손가락이 캔 앞면을 돌아 왼쪽 가장자리까지 (엄지는 캔 뒤쪽이라 안 보임)
  var sk = SKIN, ed = shade(SKIN, .74);
  el('path', { d: smooth([[360, 70], [300, 76], [262, 86], [236, 96], [222, 120], [232, 150], [262, 160], [300, 166], [360, 172]]), fill: sk, stroke: ed, 'stroke-width': 1.5 }, svg);
  el('path', { d: 'M360 66 L318 70 Q312 120 318 176 L360 178 Z', fill: '#4A6FA5' }, svg);
  [[96, 0], [113, 3], [130, 1], [146, -7]].forEach(function (f, i) {
    var y = f[0], tip = l + 4 - f[1], rr = [8.4, 8.2, 7.8, 6.6][i];
    chain(svg, [[236, y + 1], [196, y - 1], [cx - 10, y - 2], [tip + 6, y]], [rr, rr * .96, rr * .92, rr * .82], sk, ed);
    el('ellipse', { cx: tip + 3, cy: y, rx: 3.6, ry: rr * .58, fill: '#F7D9C4', stroke: ed, 'stroke-width': .8 }, svg);
    [184, cx - 18].forEach(function (kx) { el('path', { d: 'M' + kx + ' ' + (y - rr * .6) + ' q-2 ' + (rr * .6) + ' 0 ' + (rr * 1.2), stroke: ed, 'stroke-width': 1, fill: 'none', opacity: .65 }, svg); });
  });
  el('path', { d: 'M232 104 Q228 120 234 142', stroke: ed, 'stroke-width': 1.1, fill: 'none', opacity: .6 }, svg);
  [[l - 10, 92, -12, -8], [l - 10, 150, -12, 8], [r + 4, 60, 10, -8]].forEach(function (q) { el('path', { d: 'M' + q[0] + ' ' + q[1] + ' l' + q[2] + ' ' + q[3], stroke: GRAY, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg); });
  txt(svg, 60, 212, '세게 쥐는 순간', { c: '#6e6e73', s: 13, a: 'middle' });
};
/* 골프: 채가 내려와 정지한 공에 닿는 순간까지만 (움직이는 그래픽) */
DRAW.golf = function (svg) {
  el('rect', { width: 360, height: 220, fill: grad(svg, 'linearGradient', [[0, '#CFE8FA'], [1, '#EEF7FD']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('path', { d: 'M0 70 Q60 52 130 66 Q200 48 270 62 Q320 54 360 64 L360 100 L0 100 Z', fill: '#8DBF7E', opacity: .7 }, svg);
  el('path', { d: 'M0 166 Q180 156 360 166 L360 220 L0 220 Z', fill: '#6DBB5A' }, svg);
  for (var i = 0; i < 40; i++) el('path', { d: 'M' + (i * 9 + 3) + ' ' + (170 + (i % 3) * 3) + ' l2 -7', stroke: '#5AA548', 'stroke-width': 1.5 }, svg);
  var bx = 236, by = 158, br = 5.5;
  el('rect', { x: bx - 1.5, y: by + br - 1, width: 3, height: 10, fill: '#F5F5F5' }, svg);
  var ghosts = el('g', {}, svg), club = el('g', {}, svg);
  ball(svg, bx, by, br, 'golf'); txt(svg, 300, 136, '정지한 공', { c: '#4b5563', s: 14, a: 'middle' });
  // 채: 길이 약 1 m(= 215 px), 손은 화면 위쪽 밖, 맞는 순간 채는 거의 수직
  var Lc = 215, Rh = 10, PX = bx - br - 17, PY = by - 2 - (Rh + Lc), phi0 = 60, T = .9, t = 0, hold = 0;
  function at(ph, R) { return [PX - R * Math.sin(rad(ph)), PY + R * Math.cos(rad(ph))]; }
  function drawClub(g, ph, op) {
    var h = at(ph, Rh), hd = at(ph, Rh + Lc), gr = at(ph, Rh + 46);
    var e = el('g', { opacity: op }, g);
    el('path', { d: 'M' + h + 'L' + hd, stroke: '#9AA3AD', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, e);
    el('path', { d: 'M' + h + 'L' + gr, stroke: '#1F2937', 'stroke-width': 6, 'stroke-linecap': 'round' }, e);
    var a = -ph, hg = el('g', { transform: 'translate(' + hd[0] + ' ' + hd[1] + ') rotate(' + a + ')' }, e);
    el('path', { d: 'M-2 -6 L4 -4 L16 4 Q19 10 13 12 L-4 12 Q-8 10 -6 4 Z', fill: '#3A3F46', stroke: '#22262B', 'stroke-width': 1 }, hg);
    el('path', { d: 'M5 -1 L14 6', stroke: '#8A9099', 'stroke-width': 1.4 }, hg);
  }
  function draw() {
    var u = Math.min(1, t / T), ph = phi0 * (1 - u * u); club.innerHTML = ''; ghosts.innerHTML = '';
    if (u > .15 && u < 1) [.12, .07, .03].forEach(function (d, k) { var uu = Math.max(0, u - d * 2.2); drawClub(ghosts, phi0 * (1 - uu * uu), .12 + k * .06); });
    drawClub(club, ph, 1);
    if (u >= 1) [[-12, -8], [-14, 2], [-10, 11]].forEach(function (q) { el('path', { d: 'M' + (bx + q[0] - 10) + ' ' + (by + q[1]) + ' l-7 ' + (q[1] / 3), stroke: GRAY, 'stroke-width': 2, 'stroke-linecap': 'round' }, club); });
  }
  function step(dt) { if (t < T) t += dt; else { hold += dt; if (hold > 1.4) { t = 0; hold = 0; } } }
  ANIM.push({ svg: svg, step: step, draw: draw, still: function () { t = T; draw(); } }); draw();
};
DRAW.catch = function (svg) {
  bg(svg, 360, 220, '#F1F3EC'); el('rect', { x: 0, y: 198, width: 360, height: 22, fill: '#C9A27A' }, svg);
  el('path', { d: 'M226 198 L300 198 L292 192 L234 192 Z', fill: '#FFFFFF' }, svg);   // 홈 플레이트
  human(svg, { x: 276, ground: 198, s: 24, dir: -1, lean: 24, head: -14, long: true, shirt: '#2F5FA8', pants: '#D1D5DB', helmet: '#1F2937', mask: true, vest: '#374151', guards: '#1F2937',
    legs: [{ h: 84, k: -28 }, { h: 76, k: -34 }],
    arms: [{ s: 22, e: 70, fist: true }, { s: 62, e: 88, noHand: true }],
    after: function (g, J) {   // 미트: 손바닥을 공 쪽(왼쪽)으로 펴 든 포수 미트
      var h = J.hands[1], m = el('g', { transform: 'translate(' + (h[0] - 8) + ' ' + (h[1] - 4) + ')' }, g);
      el('path', { d: smooth([[6, -22], [-10, -24], [-20, -10], [-21, 8], [-10, 20], [6, 18], [12, 4], [12, -12]]), fill: grad(svg, 'radialGradient', [[0, '#C8743C'], [1, '#6E3612']], { cx: '.35', cy: '.4', r: '.8' }), stroke: '#4E250C', 'stroke-width': 1.5 }, m);
      el('path', { d: 'M-12 -12 Q-4 -2 -12 10', stroke: '#4E250C', 'stroke-width': 1.6, fill: 'none' }, m);
      el('path', { d: 'M4 -18 L4 14', stroke: '#8A4B20', 'stroke-width': 1.2 }, m);
    } });
  ball(svg, 84, 128, 6.5, 'bb'); speedLines(svg, 66, 128, -30, 0, 3);
  moveDir(svg, 104, 154, 196, 154, '날아오는 공', 104, 176);
};
DRAW.volley = function (svg) {
  el('rect', { width: 360, height: 220, fill: grad(svg, 'linearGradient', [[0, '#FFE9C7'], [1, '#FFF6E8']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 200, width: 360, height: 20, fill: '#E7B97A' }, svg);
  // 리시브 자세: 무릎을 굽혀 낮추고, 두 팔을 곧게 모아 허리 아래 앞쪽에 받침을 만든다
  var J = human(svg, { x: 262, ground: 200, s: 20, dir: -1, lean: 34, head: -26, shirt: '#2563EB', pants: '#1E3A8A', shorts: true, shoe: '#F3F4F6', pony: true, hair: '#2B1B12',
    legs: [{ h: 44, k: -12 }, { h: 26, k: -20 }],
    arms: [{ s: 36, e: 36, fist: true }, { s: 34, e: 34, fist: true }] });
  var tgt = lerp(J.elbows[1], J.hands[1], .55);
  ball(svg, 92, 70, 11, 'volley'); speedLines(svg, 74, 60, -24, -14, 3);
  moveDir(svg, 112, 86, tgt[0] - 18, tgt[1] - 14, '날아오는 공', 76, 132);
};
/* 확인 문제 · 배트 스윙 (움직이는 그래픽)
   배트는 어깨 뒤에서 내려와 몸 앞을 돌아 나옴. 맞는 순간 배트는 공이 오는 길에 거의 수직이라 보는 사람 쪽으로 향해 짧아 보이고,
   공은 배트 끝에서 약 20 % 안쪽(스위트 스폿)에 맞음. 멈춘 화면에서 공에 작용하는 힘 화살표 */
DRAW.bat = function (svg) {
  bg(svg, 460, 400, '#FFFFFF'); el('rect', { x: 0, y: 362, width: 460, height: 38, fill: '#E9DFD1' }, svg);
  var layer = el('g', {}, svg), fx = el('g', {}, svg);
  var Lb = 152, T = 1.15, t = 0, hold = 0;
  // 화면에 보이는 배트 각도(도, 오른쪽 0 · 아래 +)와 보이는 길이 비율, 손 위치
  var K = [[0, -64, 1, [328, 104]], [.4, -6, .97, [300, 162]], [.72, 52, .82, [266, 192]], [1, 106, .68, [248, 196]]];
  function key(u) { for (var i = 1; i < K.length; i++) if (u <= K[i][0]) { var a = K[i - 1], b = K[i], q = (u - a[0]) / (b[0] - a[0]); return { ang: a[1] + (b[1] - a[1]) * q, len: a[2] + (b[2] - a[2]) * q, h: lerp(a[3], b[3], q) }; } var z = K[K.length - 1]; return { ang: z[1], len: z[2], h: z[3] }; }
  var wood = grad(svg, 'linearGradient', [[0, '#EBD3A8'], [1, '#B98A52']], { x1: 0, y1: 0, x2: 1, y2: 1 });
  function batShape(g, k, op) {
    var ux = Math.cos(rad(k.ang)), uy = Math.sin(rad(k.ang)), Lp = Lb * k.len, w = 1 + (1 - k.len) * .9;   // 가까이 올수록 굵어 보임
    var knob = [k.h[0] - ux * 10, k.h[1] - uy * 10], tip = [k.h[0] + ux * Lp, k.h[1] + uy * Lp];
    var e = el('g', { opacity: op }, g);
    chain(e, [knob, lerp(knob, tip, .38), lerp(knob, tip, .78), tip], [3.6 * w, 3.4 * w, 7 * w, 7.4 * w], op < 1 ? '#D8B98C' : '#D2AE78', op < 1 ? 'none' : '#8A6235');
    if (op === 1) { el('circle', { cx: knob[0], cy: knob[1], r: 5 * w, fill: '#B98A52' }, e); if (k.len < .75) el('ellipse', { cx: tip[0], cy: tip[1], rx: 7.4 * w, ry: 7.4 * w * (.4 + .6 * (1 - k.len)), fill: '#C89A62', stroke: '#8A6235', 'stroke-width': 1, transform: 'rotate(' + k.ang + ' ' + tip[0] + ' ' + tip[1] + ')' }, e); }
    return lerp(knob, tip, .8 + .02);
  }
  var C1 = (function () { var k = key(1), ux = Math.cos(rad(k.ang)), uy = Math.sin(rad(k.ang)), Lp = Lb * k.len; return [k.h[0] + ux * (Lp * .8), k.h[1] + uy * (Lp * .8)]; })();
  function draw() {
    var u = Math.min(1, t / T), w = u * u * (1.6 - .6 * u), k = key(w);
    layer.innerHTML = ''; fx.innerHTML = '';
    if (u > .25) [.22, .14, .07].forEach(function (d, i) { var ww = Math.max(0, w - d); batShape(layer, key(ww), .14 + i * .07); });
    human(layer, { x: 318, ground: 362, s: 38, dir: -1, lean: 14 + 6 * w, head: -10, shirt: '#F3F4F6', pants: '#F3F4F6', shoe: '#1F2937', helmet: '#1D4ED8',
      legs: [{ h: 22 + 6 * w, k: 8 }, { h: -20, k: -10 }],
      arms: [{ to: [k.h[0] + 7 * Math.cos(rad(k.ang + 180)), k.h[1] + 7 * Math.sin(rad(k.ang + 180))], bend: w > .5 ? 1 : -1, fist: true }, { to: k.h, bend: w > .5 ? 1 : -1, fist: true }],
      after: function (g) { batShape(g, k, 1); } });
    // 공: 투수 쪽(왼쪽)에서 수평으로 날아와 u = 1 일 때 스위트 스폿에 닿음
    var bt = Math.max(0, (u - .35) / .65), bxp = -14 + (C1[0] - 9 - -14) * bt, byp = C1[1];
    if (u < 1) { ball(fx, bxp, byp, 7, 'bb'); if (bt > 0) speedLines(fx, bxp - 12, byp, -22, 0, 3); }
    else {
      el('ellipse', { cx: C1[0] - 8, cy: C1[1], rx: 5.4, ry: 8.4, fill: '#FFFFFF', stroke: '#C9CED6', 'stroke-width': 1.4 }, fx);
      el('path', { d: 'M' + (C1[0] - 10) + ' ' + (C1[1] - 6) + ' q3 6 0 12', stroke: '#D23B2E', 'stroke-width': 1.3, fill: 'none' }, fx);
      arrow(fx, C1[0] - 9, C1[1], C1[0] - 100, C1[1], RED, 7); txt(fx, C1[0] - 82, C1[1] - 14, '힘', { c: RED, s: 22, w: 800 });
      [[-14, -12], [-14, 12]].forEach(function (q) { el('path', { d: 'M' + (C1[0] + q[0]) + ' ' + (C1[1] + q[1]) + ' l-8 ' + (q[1] / 2), stroke: GRAY, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, fx); });
    }
  }
  function step(dt) { if (t < T) t += dt; else { hold += dt; if (hold > 2.6) { t = 0; hold = 0; } } }
  ANIM.push({ svg: svg, step: step, draw: draw, still: function () { t = T; draw(); } }); draw();
};
/* ===== 2차시 힘의 평형의 예 (두 힘은 같은 직선 위, 물체 가운데에서) ===== */
DRAW.eq3 = function (svg) {
  bg(svg, 800, 260, '#fff');
  function lab(x, y, s, c, a) { txt(svg, x, y, s, { c: c, s: 16, a: a || 'start' }); }
  // 책상 위의 책
  el('rect', { x: 30, y: 150, width: 210, height: 12, rx: 3, fill: '#A0703F' }, svg); el('rect', { x: 44, y: 162, width: 10, height: 80, fill: '#8A5D33' }, svg); el('rect', { x: 216, y: 162, width: 10, height: 80, fill: '#8A5D33' }, svg);
  el('rect', { x: 80, y: 124, width: 110, height: 26, rx: 4, fill: '#2F6FB0' }, svg); el('rect', { x: 84, y: 128, width: 102, height: 18, rx: 2, fill: '#F2F2F2' }, svg); el('rect', { x: 80, y: 124, width: 12, height: 26, rx: 3, fill: '#24588F' }, svg);
  el('circle', { cx: 135, cy: 137, r: 4, fill: INK }, svg);
  arrow(svg, 135, 137, 135, 62, BLUE, 6); arrow(svg, 135, 137, 135, 212, RED, 6);
  lab(143, 76, '떠받치는 힘', BLUE); lab(143, 210, '중력', RED); txt(svg, 135, 254, '책상 위의 책', { s: 15, a: 'middle', c: '#4b5563' });
  // 물 위에 뜬 오리 인형
  el('rect', { x: 290, y: 150, width: 210, height: 92, fill: '#BFE3F4' }, svg); el('path', { d: 'M290 150 q26 -6 52 0 t52 0 t52 0 t52 0', stroke: '#7CC3E3', 'stroke-width': 3, fill: 'none' }, svg);
  var dk = el('g', { transform: 'translate(395 148)' }, svg);
  el('path', { d: 'M-40 -6 Q-42 22 0 22 Q40 22 44 -8 Q20 -4 6 -18 Q-20 -20 -40 -6 Z', fill: '#FFD23F' }, dk);
  el('circle', { cx: 22, cy: -30, r: 17, fill: '#FFD23F' }, dk); el('path', { d: 'M36 -30 L52 -26 L36 -22 Z', fill: '#F28C28' }, dk); el('circle', { cx: 27, cy: -34, r: 2.4, fill: INK }, dk);
  el('rect', { x: 290, y: 150, width: 210, height: 92, fill: 'rgba(120,190,225,.35)' }, svg);
  el('circle', { cx: 395, cy: 150, r: 4, fill: INK }, svg);
  arrow(svg, 395, 150, 395, 84, BLUE, 6); arrow(svg, 395, 150, 395, 216, RED, 6);
  lab(403, 96, '부력', BLUE); lab(403, 214, '중력', RED); txt(svg, 395, 254, '물 위에 뜬 오리 인형', { s: 15, a: 'middle', c: '#4b5563' });
  // 멈춰 있는 스프링 놀이기구
  el('rect', { x: 600, y: 226, width: 120, height: 14, rx: 3, fill: '#6B7280' }, svg);
  var sp = 'M660 226'; for (var i = 1; i <= 8; i++) sp += ' L' + (660 + (i % 2 ? 16 : -16)) + ' ' + (226 - i * 9); el('path', { d: sp + ' L660 150', stroke: '#9CA3AF', 'stroke-width': 6, fill: 'none', 'stroke-linejoin': 'round' }, svg);
  el('path', { d: 'M616 150 Q660 126 704 150 L700 160 L620 160 Z', fill: '#F28CB1' }, svg); el('circle', { cx: 700, cy: 132, r: 9, fill: '#F28CB1' }, svg);
  el('circle', { cx: 660, cy: 128, r: 4, fill: INK }, svg);
  arrow(svg, 660, 128, 660, 60, BLUE, 6); arrow(svg, 660, 128, 660, 200, RED, 6);
  lab(668, 72, '탄성력', BLUE); lab(668, 196, '중력', RED); txt(svg, 660, 254, '멈춰 있는 스프링 놀이기구', { s: 15, a: 'middle', c: '#4b5563' });
};

/* ===== 4차시 생활 속 탄성력 (상황만) ===== */
DRAW.key = function (svg) {
  bg(svg, 480, 230, '#F5F6F8');
  el('path', { d: 'M40 156 L440 156 L470 212 L10 212 Z', fill: '#3A3F46' }, svg);
  for (var r = 0; r < 2; r++) for (var c = 0; c < 9; c++) el('rect', { x: 40 + c * 44 + r * 14, y: 164 + r * 22, width: 38, height: 16, rx: 4, fill: '#565C64' }, svg);
  el('rect', { x: 200, y: 128, width: 64, height: 30, rx: 7, fill: '#E9ECF0' }, svg); el('rect', { x: 200, y: 152, width: 64, height: 8, rx: 3, fill: '#B9BFC7' }, svg);
  var sk = SKIN, ed = shade(SKIN, .76);
  // 오른쪽 위에서 내려온 손: 검지만 펴서 자판을 누름, 나머지 손가락은 말아 쥠
  el('path', { d: 'M480 10 L350 34 Q322 40 314 60 L322 92 L480 92 Z', fill: '#4A6FA5' }, svg);
  el('path', { d: 'M360 34 Q300 30 280 52 Q262 74 270 96 Q284 116 316 112 Q350 106 362 84 Z', fill: sk, stroke: ed, 'stroke-width': 1.5 }, svg);
  el('path', { d: 'M282 66 Q258 86 244 118 Q240 128 248 130 Q256 132 260 122 Q272 96 292 80 Z', fill: sk, stroke: ed, 'stroke-width': 1.5 }, svg);   // 검지
  el('ellipse', { cx: 249, cy: 124, rx: 4, ry: 5, fill: '#F7D9C4' }, svg);
  [[290, 104], [304, 110], [318, 110]].forEach(function (q) { el('path', { d: 'M' + (q[0] - 6) + ' ' + (q[1] - 6) + ' q6 12 12 0', stroke: ed, 'stroke-width': 1.3, fill: sk }, svg); });
  el('path', { d: 'M300 42 Q284 30 268 38', stroke: ed, 'stroke-width': 1.2, fill: 'none' }, svg);
  moveDir(svg, 210, 40, 210, 112, '누른다', 156, 80);
};
DRAW.watch = function (svg) {
  bg(svg, 480, 230, '#FFFFFF');
  var sk = SKIN, ed = shade(SKIN, .74);
  // 위에서 본 왼팔: 팔뚝 → 손목 → 손등 · 손가락 (손목 폭 약 6 cm, 손 길이 약 18 cm)
  el('path', { d: smooth([[-20, 70], [80, 74], [170, 84], [236, 90], [236, 142], [170, 148], [80, 158], [-20, 164]]), fill: sk, stroke: ed, 'stroke-width': 1.5 }, svg);
  [[-24, 70, 8, 6.6], [-8, 76, 8.4, 7], [9, 72, 8.2, 6.8], [25, 56, 7.4, 6]].forEach(function (f) { var y = 116 + f[0], b = [318, y], t = [318 + f[1], y + f[0] * .12];
    chain(svg, [b, lerp(b, t, .5), t], [f[2], f[2] * .94, f[3]], sk, ed);
    el('ellipse', { cx: t[0] - 3, cy: t[1], rx: f[3] * .62, ry: f[3] * .58, fill: '#F7D9C4', stroke: ed, 'stroke-width': .8 }, svg);
    [.38, .7].forEach(function (k) { var q = lerp(b, t, k); el('path', { d: 'M' + q[0] + ' ' + (q[1] - f[2] * .5) + ' q2 ' + (f[2] * .5) + ' 0 ' + f[2], stroke: ed, 'stroke-width': .9, fill: 'none', opacity: .6 }, svg); }); });
  chain(svg, [[262, 92], [290, 72], [318, 60]], [11, 9, 7.6], sk, ed);   // 엄지
  el('ellipse', { cx: 314, cy: 62, rx: 4.6, ry: 4.2, fill: '#F7D9C4', stroke: ed, 'stroke-width': .8, transform: 'rotate(-30 314 62)' }, svg);
  el('path', { d: smooth([[230, 90], [262, 86], [300, 88], [326, 90], [334, 116], [328, 144], [300, 148], [262, 146], [230, 142]]), fill: sk, stroke: ed, 'stroke-width': 1.5 }, svg);
  [100, 116, 132].forEach(function (y, i) { el('path', { d: 'M' + (322 - i) + ' ' + (y - 3) + ' q4 3 0 6', stroke: ed, 'stroke-width': 1, fill: 'none', opacity: .6 }, svg); });
  // 손목을 감싼 밴드 + 시계
  var bd = grad(svg, 'linearGradient', [[0, '#2E3A59'], [1, '#4A5B85']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  el('path', { d: 'M190 80 Q208 77 226 80 L226 152 Q208 155 190 152 Z', fill: bd }, svg);
  for (var i = 0; i < 5; i++) el('path', { d: 'M' + (193 + i * 7) + ' 84 v64', stroke: '#6B7BA8', 'stroke-width': 1.4 }, svg);
  el('rect', { x: 182, y: 92, width: 52, height: 48, rx: 12, fill: '#1F2937' }, svg); el('rect', { x: 188, y: 98, width: 40, height: 36, rx: 8, fill: '#93C5FD' }, svg);
  txt(svg, 208, 121, '10:28', { s: 12, a: 'middle', c: '#0b2545' });
  txt(svg, 208, 196, '늘어나는 밴드', { s: 15, a: 'middle', c: '#4b5563' });
};
DRAW.band = function (svg) {
  bg(svg, 480, 230, '#F4F1FA'); el('rect', { x: 0, y: 212, width: 480, height: 18, fill: '#DCD5EA' }, svg);
  var s = 22, x = 240, g0 = 212, shY = g0 - 6.4 * s;
  var L = [x - 3.05 * s, shY + .95 * s], R = [x + 3.05 * s, shY + .95 * s];
  var bands = el('g', {}, svg);
  humanFront(svg, { x: x, ground: g0, s: s, shirt: '#16A34A', pants: '#334155', stance: .18, arms: [{ to: L, bend: -1 }, { to: R, bend: 1 }] });
  // 두 발로 밟은 밴드를 양손으로 옆으로 들어 올림 (밴드는 발밑에서 손까지 곧게 늘어남)
  var fL = [x - .62 * s, g0 - 2], fR = [x + .62 * s, g0 - 2];
  [[fL, L], [fR, R]].forEach(function (b) { el('path', { d: 'M' + b[0] + ' L' + b[1], stroke: '#F59E0B', 'stroke-width': 5, 'stroke-linecap': 'round' }, bands); });
  el('path', { d: 'M' + fL + ' L' + fR, stroke: '#F59E0B', 'stroke-width': 5 }, svg);
  [L, R].forEach(function (h) { el('rect', { x: h[0] - 4, y: h[1] - 9, width: 8, height: 18, rx: 4, fill: '#1F2937' }, bands); });
  moveDir(svg, 400, 170, 400, 78, '당긴다', 412, 128);
};
/* ===== 5차시 겹쳐 끼운 두 책 (움직이는 그래픽: 당겨도 빠지지 않음) ===== */
DRAW.books = function (svg) {
  el('rect', { width: 740, height: 440, fill: grad(svg, 'linearGradient', [[0, '#FFF1F4'], [1, '#FFFFFF']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 404, width: 740, height: 36, fill: '#F3E5E8' }, svg);
  var dyn = el('g', {}, svg), t = 0;
  // 확대: 책장이 한 장씩 번갈아 끼워진 모습 (고정)
  el('circle', { cx: 370, cy: 98, r: 76, fill: '#fff', stroke: '#E5DCCD', 'stroke-width': 3 }, svg);
  for (var j = 0; j < 7; j++) { var yy = 56 + j * 12.5; el('path', { d: 'M304 ' + yy + ' L392 ' + yy, stroke: '#8B5CF6', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg); el('path', { d: 'M348 ' + (yy + 6) + ' L436 ' + (yy + 6), stroke: '#10B981', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg); }
  txt(svg, 370, 192, '책장을 한 장씩 번갈아 겹침', { s: 16, a: 'middle', c: '#4b5563' });
  function books(g, by) {
    el('rect', { x: 300, y: by - 18, width: 26, height: 36, rx: 4, fill: '#7C3AED' }, g);
    el('rect', { x: 414, y: by - 18, width: 26, height: 36, rx: 4, fill: '#059669' }, g);
    for (var k = 0; k < 9; k++) { var y = by - 15 + k * 3.4; el('path', { d: 'M322 ' + y + ' L' + (k % 2 ? 412 : 396) + ' ' + y, stroke: k % 2 ? '#C4B5FD' : '#F5F3FF', 'stroke-width': 2.6 }, g); el('path', { d: 'M418 ' + (y + 1.7) + ' L' + (k % 2 ? 344 : 330) + ' ' + (y + 1.7), stroke: k % 2 ? '#A7F3D0' : '#ECFDF5', 'stroke-width': 2.6 }, g); }
    el('path', { d: 'M344 ' + (by - 20) + ' L344 ' + (by + 20) + ' M396 ' + (by - 20) + ' L396 ' + (by + 20), stroke: '#E5DCCD', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, g);
  }
  function draw() {
    var u = .5 - .5 * Math.cos(t * 2.4), lean = -16 - 8 * u, by = 268;
    dyn.innerHTML = '';
    human(dyn, { x: 196 - 8 * u, ground: 404, s: 33, dir: 1, lean: lean, head: 6, shirt: '#2F6FB0', pants: '#33415C', hair: '#7A3E1D', legs: [{ h: -16, k: -8 }, { h: 26, k: 12 }], arms: [{ to: [306, by + 4], bend: 1 }, { to: [312, by - 2], bend: 1 }] });
    human(dyn, { x: 544 + 8 * u, ground: 404, s: 33, dir: -1, lean: lean, head: 6, shirt: '#F59E0B', pants: '#334155', hair: '#2B1B12', pony: true, legs: [{ h: -16, k: -8 }, { h: 26, k: 12 }], arms: [{ to: [434, by + 4], bend: -1 }, { to: [428, by - 2], bend: -1 }] });
    books(dyn, by);
    [[300, -1], [440, 1]].forEach(function (q) { arrow(dyn, q[0] + q[1] * 12, by - 46, q[0] + q[1] * (40 + 26 * u), by - 46, GRAY, 4); });
    txt(dyn, 370, by - 40, '양쪽에서 당긴다', { s: 17, a: 'middle', c: '#4b5563' });
  }
  ANIM.push({ svg: svg, step: function (dt) { t += dt; }, draw: draw, still: draw }); draw();
};
/* ===== 7차시 스키 (움직이는 그래픽: 비탈을 내려가며 점점 빨라짐) ===== */
DRAW.ski = function (svg) {
  el('rect', { width: 880, height: 500, fill: grad(svg, 'linearGradient', [[0, '#BFE0F7'], [1, '#F2F9FE']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('path', { d: 'M0 300 L120 210 L210 260 L330 170 L460 250 L560 200 L700 280 L880 220 L880 500 L0 500 Z', fill: '#DCE8F2' }, svg);
  el('path', { d: 'M120 210 L150 232 L170 222 M330 170 L362 196 L392 188', stroke: '#fff', 'stroke-width': 6, fill: 'none', 'stroke-linejoin': 'round' }, svg);
  var th = 32 * Math.PI / 180, x0 = 40, y0 = 90, L = 760, x1 = x0 + L * Math.cos(th), y1 = y0 + L * Math.sin(th);
  el('path', { d: 'M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + ' L' + x1 + ' 500 L' + x0 + ' 500 Z', fill: '#FFFFFF' }, svg);
  el('path', { d: 'M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1, stroke: '#B8C7D3', 'stroke-width': 3 }, svg);
  [[160, 0], [300, 1], [450, 0], [610, 1]].forEach(function (q) { var d = q[0], px = x0 + d * Math.cos(th), py = y0 + d * Math.sin(th); el('path', { d: 'M' + (px + 70) + ' ' + (py + 64) + ' l0 -46', stroke: '#6B7280', 'stroke-width': 3 }, svg); el('path', { d: 'M' + (px + 70) + ' ' + (py + 18) + ' l22 7 l-22 7 Z', fill: q[1] ? '#2563EB' : '#E8402F' }, svg); });
  var fx = el('g', {}, svg), sk = el('g', {}, svg), deg = th * 180 / Math.PI;
  function skier(g) {
    var u = [Math.cos(th), Math.sin(th)];
    el('path', { d: 'M' + (-46 * u[0]) + ' ' + (-46 * u[1]) + ' L' + (52 * u[0]) + ' ' + (52 * u[1]) + ' q8 -2 10 -10', stroke: '#E8402F', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }, g);
    human(g, { x: -8, ground: -4, s: 17, dir: 1, lean: 58, head: -44, shadow: false, long: true, shirt: '#F59E0B', pants: '#1F3A68', shoe: '#1F2937', helmet: '#2563EB',
      legs: [{ h: 92, k: -28 }, { h: 86, k: -32 }],
      arms: [{ s: 40, e: 96, fist: true }, { s: 36, e: 92, fist: true }],
      after: function (gg, J) { J.hands.forEach(function (h) { el('path', { d: 'M' + h[0] + ' ' + h[1] + ' l-46 ' + 8, stroke: '#4B5563', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, gg); }); } });
  }
  skier(sk);
  var s = 0, v = 0, S = (L - 140) / 90, a = 9.8 * Math.sin(th), hold = 0;   // 활강로 90 m, 마찰은 작아서 무시
  function draw() {
    var d = 40 + Math.min(s, 90) * S, x = x0 + d * Math.cos(th), y = y0 + d * Math.sin(th);
    sk.setAttribute('transform', 'translate(' + x + ' ' + y + ')'); fx.innerHTML = '';
    var n = Math.min(4, Math.floor(v / 5));    // 빨라질수록 눈보라와 바람 선이 길어짐
    for (var i = 0; i < n; i++) { var k = (i - 1.5) * 12, len = 10 + v * 2.2; el('path', { d: 'M' + (x - 60 - k * .4) + ' ' + (y - 50 + k) + ' l' + (-len * Math.cos(th)) + ' ' + (-len * Math.sin(th)), stroke: '#9AA6B2', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .6 }, fx); }
    if (v > 3) for (var j = 0; j < 6; j++) el('circle', { cx: x - 50 - j * (4 + v * .25), cy: y - 4 - (j % 3) * 4, r: 3 + (j % 2), fill: '#E6EEF5' }, fx);
  }
  function step(dt) { if (s < 88) { v += a * dt; s += v * dt; } else { hold += dt; if (hold > 1.4) { s = 0; v = 0; hold = 0; } } }
  ANIM.push({ svg: svg, step: step, draw: draw, still: function () { s = 45; v = 20; draw(); } }); draw();
};
DRAW.wheel = function (svg) {
  el('rect', { width: 880, height: 500, fill: grad(svg, 'linearGradient', [[0, '#FFD9B0'], [1, '#FFF4E6']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 460, width: 880, height: 40, fill: '#D6C2A8' }, svg);
  var cx = 440, cy = 230, R = 172, N = 10;
  el('path', { d: 'M' + (cx - 120) + ' 460 L' + cx + ' ' + cy + ' L' + (cx + 120) + ' 460', stroke: '#6B7280', 'stroke-width': 12, fill: 'none' }, svg);
  var rot = el('g', {}, svg), cars = el('g', {}, svg);
  el('circle', { cx: cx, cy: cy, r: R, fill: 'none', stroke: '#9CA3AF', 'stroke-width': 6 }, rot);
  for (var i = 0; i < N; i++) { var q = i * 2 * Math.PI / N; el('path', { d: 'M' + cx + ' ' + cy + ' L' + (cx + R * Math.cos(q)) + ' ' + (cy + R * Math.sin(q)), stroke: '#C4C9D0', 'stroke-width': 3 }, rot); }
  el('circle', { cx: cx, cy: cy, r: 14, fill: '#4B5563' }, svg);
  var cols = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'];
  var ang = 0, w = 2 * Math.PI / 24;   // 24초에 한 바퀴, 일정한 빠르기
  function draw() {
    rot.setAttribute('transform', 'rotate(' + (ang * 180 / Math.PI) + ' ' + cx + ' ' + cy + ')'); cars.innerHTML = '';
    for (var i = 0; i < N; i++) { var q = ang + i * 2 * Math.PI / N, x = cx + R * Math.cos(q), y = cy + R * Math.sin(q);
      el('path', { d: 'M' + x + ' ' + y + ' L' + x + ' ' + (y + 14), stroke: '#6B7280', 'stroke-width': 3 }, cars);
      el('rect', { x: x - 22, y: y + 12, width: 44, height: 32, rx: 9, fill: cols[i % 5] }, cars); el('rect', { x: x - 16, y: y + 17, width: 32, height: 12, rx: 4, fill: '#E0F2FE' }, cars); }   // 객차는 늘 아래로 매달림
  }
  function step(dt) { ang += w * dt; }
  ANIM.push({ svg: svg, step: step, draw: draw, still: draw }); draw();
};
DRAW.shoot = function (svg) {
  el('rect', { width: 880, height: 500, fill: grad(svg, 'linearGradient', [[0, '#E0E7FF'], [1, '#F8FAFF']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 440, width: 880, height: 60, fill: '#D9A066' }, svg); for (var i = 0; i < 12; i++) el('path', { d: 'M' + (i * 80) + ' 440 v60', stroke: '#C98F57', 'stroke-width': 2 }, svg);
  var S = 82, gx = 150, gy = 440;     // 1 m = 82 px
  var hx = gx + 4.6 * S, hy = gy - 3.05 * S;
  el('rect', { x: hx + 40, y: hy - 120, width: 10, height: 120 + 3.05 * S, fill: '#6B7280' }, svg);
  el('rect', { x: hx + 26, y: hy - 110, width: 10, height: 110, fill: '#fff', stroke: '#9CA3AF', 'stroke-width': 3 }, svg);
  el('path', { d: 'M' + (hx - 22) + ' ' + hy + ' L' + (hx + 26) + ' ' + hy, stroke: '#EF4444', 'stroke-width': 5 }, svg);
  el('path', { d: 'M' + (hx - 20) + ' ' + hy + ' L' + (hx - 12) + ' ' + (hy + 34) + ' M' + (hx + 24) + ' ' + hy + ' L' + (hx + 14) + ' ' + (hy + 34) + ' M' + (hx + 2) + ' ' + hy + ' L' + (hx + 1) + ' ' + (hy + 36), stroke: '#CBD5E1', 'stroke-width': 2 }, svg);
  var hs = 18.5, Jp = human(svg, { x: gx, ground: gy, s: hs, dir: 1, lean: -4, head: -16, shirt: '#2563EB', pants: '#1E3A8A', shoe: '#F3F4F6', legs: [{ h: 6, k: 0 }, { h: -6, k: -2 }], arms: [{ to: [gx + 20, gy - 178], bend: 1 }, { to: [gx + 12, gy - 182], bend: 1 }] });
  var rx = gx + 18, ry = gy - 194;   // 두 손 위에서 떠남 (높이 약 2.4 m)
  var th = 52 * Math.PI / 180, dx = (hx - rx) / S, dy = (ry - hy) / S, v = Math.sqrt(9.8 * dx * dx / (2 * Math.cos(th) * Math.cos(th) * (dx * Math.tan(th) - dy)));
  var trail = el('g', {}, svg), bl = el('g', {}, svg), t = 0, T = dx / (v * Math.cos(th)), hold = 0, last = -1;
  function pos(tt) { return [rx + v * Math.cos(th) * tt * S, ry - (v * Math.sin(th) * tt - 4.9 * tt * tt) * S]; }
  function draw() { var p = pos(Math.min(t, T)); bl.innerHTML = ''; ball(bl, p[0], p[1], 11, 'base'); }
  function step(dt) { if (t < T) { t += dt; var k = Math.floor(t / .1); if (k !== last && t < T) { last = k; var p = pos(t); el('circle', { cx: p[0], cy: p[1], r: 9, fill: 'rgba(224,106,26,.18)' }, trail); } } else { hold += dt; if (hold > 1.2) { t = 0; hold = 0; last = -1; trail.innerHTML = ''; } } }
  txt(svg, 860, 40, '0.1초마다의 위치', { s: 18, a: 'end', c: '#4b5563' });
  ANIM.push({ svg: svg, step: step, draw: draw, still: function () { t = T * .45; draw(); } }); draw();
};

/* ===== 7차시 무엇이 변할까? (상황만) ===== */
DRAW.slope = function (svg) {
  bg(svg, 480, 220, '#fff'); el('rect', { x: 0, y: 196, width: 480, height: 24, fill: '#EDEBF2' }, svg);
  el('path', { d: 'M40 196 L40 46 L420 196 Z', fill: grad(svg, 'linearGradient', [[0, '#B9A7C9'], [1, '#8E7BA3']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('path', { d: 'M40 46 L420 196', stroke: '#6E5A86', 'stroke-width': 3 }, svg);
  var a = Math.atan2(150, 380), bx = 40 + 150 * Math.cos(a), by = 46 + 150 * Math.sin(a), r = 22, nx = Math.sin(a), ny = -Math.cos(a);
  ball(svg, bx + nx * r, by + ny * r, r, 'yel');
  var sx = bx + nx * (r + 34) + 10, sy = by + ny * (r + 34) + 4;
  moveDir(svg, sx, sy, sx + 150 * Math.cos(a), sy + 150 * Math.sin(a), '');
  var t = txt(svg, sx + 70, sy - 4, '움직이는 방향', { c: '#6e6e73', s: 15 }); t.setAttribute('transform', 'rotate(' + (a * 180 / Math.PI) + ' ' + (sx + 70) + ' ' + (sy - 4) + ')');
};
DRAW.fall = function (svg) {
  el('rect', { width: 480, height: 220, fill: grad(svg, 'linearGradient', [[0, '#BFDDF6'], [1, '#EAF5FD']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 14, width: 480, height: 12, fill: '#5B4636' }, svg); for (var x = 6; x < 480; x += 26) el('rect', { x: x, y: 2, width: 4, height: 12, fill: '#6E5644' }, svg);
  el('rect', { x: 222, y: 24, width: 16, height: 7, rx: 3, fill: '#F5B400' }, svg);
  el('path', { d: 'M230 28 C320 70 330 120 268 104 C232 96 236 84 240 88', fill: 'none', stroke: '#E8402F', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
  var g = el('g', { transform: 'translate(240 92)' }, svg); jumper(g, 6);
  [[-30, 0], [0, -8], [30, 0]].forEach(function (q) { el('path', { d: 'M' + (240 + q[0]) + ' ' + (60 + q[1]) + ' l0 -24', stroke: '#8EA4B8', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .7 }, svg); });
  moveDir(svg, 370, 70, 370, 205, '움직이는 방향', 382, 130);
  txt(svg, 24, 206, '아직 줄이 처져 있어요', { c: '#6e6e73', s: 14 });
};
DRAW.toss = function (svg) {
  bg(svg, 480, 220, '#fff'); el('rect', { x: 0, y: 200, width: 480, height: 20, fill: '#EDEBF2' }, svg);
  var s = 17, x = 210, shY = 202 - 6.4 * s;
  humanFront(svg, { x: x, ground: 202, s: s, shirt: '#D93E5B', pants: '#334155', stance: .1, arms: [{ to: [x - .5 * s, shY - 2.35 * s], bend: -1, fist: false }, { to: [x + .5 * s, shY - 2.35 * s], bend: 1, fist: false }] });
  ball(svg, x, 22, 12, 'base');
  moveDir(svg, 290, 150, 290, 22, '곧게 위로', 302, 110);
};

/* ---------- 그리기 · 움직이기 ---------- */
function init() {
  document.querySelectorAll('svg.ill[data-ill]').forEach(function (s) { if (s.__done) return; var f = DRAW[s.dataset.ill]; if (!f) return; s.__done = true; try { f(s); } catch (e) { console.warn('ill', s.dataset.ill, e); } });
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) { ANIM.forEach(function (a) { a.still(); }); return; }
  var t0 = performance.now();
  function frame(now) {
    var dt = Math.min(.04, (now - t0) / 1000); t0 = now;
    ANIM.forEach(function (a) { var sc = a.svg.closest('.scene'), panel = a.svg.closest('.panel'); if (sc && !sc.classList.contains('active')) return; if (!a.svg.getBoundingClientRect().width) return; a.step(dt); a.draw(); });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
window.ILL = { draw: DRAW };
})();
