/* ---------- 날씨와 기후 변화 5차시 · 바람 타고 배달 ----------
   범선을 위아래(남북)로 끌어 위도를 고르면 그 위도의 바람이 배를 동서로 민다. 바람 띠는 숨겨 둠.
   서쪽(아메리카)으로 갈 때는 무역풍(0~30°) 또는 극동풍, 동쪽(유럽)으로 갈 때는 편서풍(30~60°)을 타야 빨리 닿는다.
   배달 성공 횟수가 기록 · 60초. 바다·땅 모양은 간단히 그린 그림, 배 속력은 과장 */
const DLV_Y = (l) => 590 - l * 8, DLV_L = (y) => (590 - y) / 8;
const DLV_CL = [[-3, 172], [6, 137], [12, 147], [17, 201], [22, 211], [27, 181], [32, 157], [38, 147], [43, 186], [48, 226], [53, 186], [58, 147], [64, 128], [75, 167]];
const DLV_CR = [[-3, 972], [4, 933], [8, 889], [14, 869], [20, 889], [26, 918], [31, 938], [36, 957], [41, 943], [46, 967], [51, 987], [57, 957], [63, 982], [75, 992]];
const DLV_I = (T, l) => { l = Math.max(-3, Math.min(75, l)); for (let i = 0; i < T.length - 1; i++) if (l <= T[i + 1][0]) { const u = (l - T[i][0]) / (T[i + 1][0] - T[i][0]); return T[i][1] + (T[i + 1][1] - T[i][1]) * u; } return T[T.length - 1][1]; };
const DLV_SM = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const DLV_W = (lat) => { const a = Math.abs(lat); if (a < 30) return [-DLV_SM(a / 7) * DLV_SM((30 - a) / 5), -.45 * DLV_SM(a / 7) * DLV_SM((30 - a) / 5)];
  if (a < 60) { const k = DLV_SM((a - 30) / 5) * DLV_SM((60 - a) / 5); return [k, .35 * k]; } const k = DLV_SM((a - 60) / 5) * DLV_SM((90 - a) / 10); return [-.9 * k, -.35 * k]; };
const DLV = { gate: true, id: 'deliver', n: 5, title: '바람 타고 배달', link: '5차시 대기 대순환',
  how: '배를 위아래(남북)로 끌어 위도를 골라요. 바람이 배를 동서로 밀어요. 노란 해안에 닿으면 배달 성공! 60초 동안 계속돼요. 바람 띠는 숨겨져 있어요.',
  note: '기록 기준: 배달 성공 횟수예요. 많을수록 위예요. 바다·땅 모양은 간단히 그린 그림이에요.',
  better: 'high', fmt: (v) => v + '번 배달', ph: '예) 아메리카로 갈 때는 북위 20° 쯤의 무역풍을, 돌아올 때는 북위 45° 쯤의 편서풍을 탈래요.',
  ui() { return ''; },
  xl(l) { return DLV_I(DLV_CL, l) + 28; }, xr(l) { return DLV_I(DLV_CR, l) - 28; },
  init() {
    this.ok = 0; this.left = 60; this.t = 0; this.to = 'L'; this.lat = 38; this.x = this.xr(38); this.drag = null; this.trail = []; this.used = {};
    msg('유럽에서 아메리카(왼쪽 노란 해안)로 배달해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const u = Object.keys(this.used); finish(this.ok, '배달 ' + this.ok + '번' + (u.length ? ' · 탄 바람: ' + u.join(', ') : '')); return false; }
      this.tick(dt); this.draw(); });
  },
  tick(dt) {
    if (this.drag) return;
    const w = DLV_W(this.lat); this.x += w[0] * 150 * dt; this.lat = Math.max(1, Math.min(69, this.lat + w[1] * 1.2 * dt));
    const L = this.xl(this.lat), R = this.xr(this.lat); this.x = Math.max(L, Math.min(R, this.x));
    const lp = this.trail[this.trail.length - 1]; if (!lp || Math.hypot(lp[0] - this.x, (lp[1] - this.lat) * 8) > 6) this.trail.push([this.x, this.lat]); if (this.trail.length > 300) this.trail.shift();
    const arrived = this.to === 'L' ? this.x <= L + .5 : this.x >= R - .5;
    if (arrived) {
      const a = Math.round(this.lat / 5) * 5, belt = this.lat < 30 ? '무역풍' : this.lat < 60 ? '편서풍' : '극동풍'; this.ok++; this.used[belt] = 1;
      msg('배달 성공! 북위 약 ' + a + '°의 ' + belt + '을 탔어요. 이제 ' + (this.to === 'L' ? '유럽 쪽(오른쪽)' : '아메리카(왼쪽)') + '으로!', 'ok');
      this.to = this.to === 'L' ? 'R' : 'L'; this.trail = [];
    }
  },
  down(e) { if (this.done) return; const p = pt(e), sy = DLV_Y(this.lat); if (Math.abs(p.x - this.x) < 70 && p.y > sy - 80 && p.y < sy + 50) this.drag = { dy: sy - p.y }; },
  move(e) { if (!this.drag) return; const p = pt(e); this.lat = Math.max(2, Math.min(68, DLV_L(p.y + this.drag.dy))); this.x = Math.max(this.xl(this.lat), Math.min(this.xr(this.lat), this.x)); },
  up() { this.drag = null; },
  draw() {
    cx.clearRect(0, 0, W, H);
    const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#173f63'); g.addColorStop(1, '#1f5f8a'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.setLineDash([6, 8]); cx.lineWidth = 1.5; for (let l = 0; l <= 70; l += 10) { cx.strokeStyle = l ? 'rgba(255,255,255,.22)' : 'rgba(255,214,10,.55)'; cx.beginPath(); cx.moveTo(0, DLV_Y(l)); cx.lineTo(W, DLV_Y(l)); cx.stroke(); } cx.setLineDash([]);
    cx.fillStyle = '#5b7a40';
    cx.beginPath(); cx.moveTo(0, H); for (let l = -3; l <= 75; l++) cx.lineTo(DLV_I(DLV_CL, l), DLV_Y(l)); cx.lineTo(0, 0); cx.closePath(); cx.fill();
    cx.beginPath(); cx.moveTo(W, H); for (let l = -3; l <= 75; l++) cx.lineTo(DLV_I(DLV_CR, l), DLV_Y(l)); cx.lineTo(W, 0); cx.closePath(); cx.fill();
    /* 배달할 해안: 노란 띠 */
    const T = this.to === 'L' ? DLV_CL : DLV_CR, pul = .55 + .45 * Math.sin(this.t * 5);
    cx.strokeStyle = 'rgba(255,214,10,' + pul + ')'; cx.lineWidth = 8; cx.beginPath(); for (let l = 0; l <= 70; l++) { const x = DLV_I(T, l), y = DLV_Y(l); if (l) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke();
    for (let l = 0; l <= 60; l += 10) text(l ? '북위 ' + l + '°' : '적도', 8, DLV_Y(l) + 6, l ? 'rgba(255,255,255,.85)' : '#ffd60a', 17, 'left');
    text('아메리카', 66, DLV_Y(44), '#f4f1de', 20, 'center'); text('유럽', W - 56, DLV_Y(47), '#f4f1de', 20, 'center'); text('아프리카', W - 60, DLV_Y(16), '#f4f1de', 20, 'center');
    if (this.trail.length > 1) { cx.setLineDash([4, 7]); cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 3; cx.beginPath(); this.trail.forEach((p, i) => { if (i) cx.lineTo(p[0], DLV_Y(p[1])); else cx.moveTo(p[0], DLV_Y(p[1])); }); cx.stroke(); cx.setLineDash([]); }
    /* 배 */
    const x = this.x, y = DLV_Y(this.lat) + 14 + Math.sin(this.t * 2.4) * 2, w = DLV_W(this.lat);
    if (this.drag) { cx.fillStyle = 'rgba(255,214,10,.2)'; cx.beginPath(); cx.arc(x, y - 26, 50, 0, 6.2832); cx.fill(); }
    cx.fillStyle = '#8a5a2b'; cx.beginPath(); cx.moveTo(x - 30, y - 5); cx.lineTo(x + 30, y - 5); cx.lineTo(x + 21, y + 9); cx.lineTo(x - 21, y + 9); cx.closePath(); cx.fill();
    cx.strokeStyle = '#4a3016'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, y - 5); cx.lineTo(x, y - 56); cx.stroke();
    cx.fillStyle = '#f4f1e6'; cx.beginPath(); cx.moveTo(x + 3, y - 52); cx.quadraticCurveTo(x + 23, y - 33, x + 3, y - 10); cx.closePath(); cx.fill(); cx.beginPath(); cx.moveTo(x - 3, y - 49); cx.quadraticCurveTo(x - 19, y - 31, x - 3, y - 12); cx.closePath(); cx.fill();
    const m = Math.hypot(w[0], w[1]); cx.fillStyle = '#ff453a';
    if (m > .05 && !this.drag) { const ux = w[0] / m, uy = -w[1] / m, L = 12 + 20 * m; cx.beginPath(); cx.moveTo(x, y - 56); cx.lineTo(x + ux * L - uy * 5, y - 56 + uy * L + ux * 5); cx.lineTo(x + ux * L * .9 + uy * 5, y - 56 + uy * L * .9 - ux * 5); cx.closePath(); cx.fill(); }
    else cx.fillRect(x - 2, y - 56, 5, 13);
    if (this.drag) text('북위 약 ' + Math.round(this.lat) + '°', x, y - 72, '#FFD60A', 22, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(200, 600, 700, 12); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(200, 600, 700 * this.left / 60, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '배달 <b>' + this.ok + '</b>번');
  } };
