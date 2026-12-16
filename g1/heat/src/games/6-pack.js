
/* ---------- 열 6차시 찜질팩 만들기 ----------
   전자레인지가 주는 열 E = 60 kJ, 팩 부피 500 mL. 질량 m = 밀도 × 부피 × 채운 비율
   가장 높은 온도 Tmax = 20 + E/(m·c) · 60 ℃를 넘으면 화상 위험(0분)
   식는 모형 G = 0.35 W/K → 40 ℃ 이상 유지 시간 = (m·c/G)·ln((Tmax−20)/20) · 기록 = 분(높을수록 위) */
const PACK_M = [['물', 1.0, 4186, '#64D2FF'], ['모래', 1.6, 830, '#E3B04B'], ['식용유', .92, 1970, '#d9b23a'], ['철 가루', 3.0, 450, '#8a8f96']];
const H6 = { gate: true, id: 'pack', n: 6, title: '찜질팩 만들기', link: '6차시 비열',
  how: '찜질팩에 넣을 재료를 누르고, 아래 막대로 얼마나 채울지 정해요. 「데우고 재기」를 누르면 전자레인지로 똑같은 열을 준 뒤 식는 모습을 보여 줘요. 60 ℃가 넘으면 화상 위험이라 실패예요. 40 ℃ 이상을 오래 지킬수록 좋아요.',
  note: '기록 기준: 찜질팩이 40 ℃ 이상을 유지한 시간(분)이에요. 높을수록 위예요. 재료의 실제 비열과 밀도로 계산해요.',
  ph: '예) 비열이 큰 재료는 열을 더 많이 품어요. 다음에는 채우는 양을 바꿔서 40 ℃ 유지 시간을 비교해 볼래요.',
  better: 'high', fmt: (v) => v.toFixed(1) + '분',
  ui() { return '<div class="grow"><span>채우기</span><input type="range" min="20" max="100" step="2" value="60" data-r="f"><span class="val" data-r="fv">60 %</span></div><button class="gb" data-r="run">데우고 재기</button>'; },
  bind() { const f = CTL.querySelector('[data-r=f]'); f.oninput = () => { this.fill = +f.value; CTL.querySelector('[data-r=fv]').textContent = f.value + ' %'; this.draw(); };
    CTL.querySelector('[data-r=run]').onclick = () => this.run(); },
  init() { this.mi = 0; this.fill = 60; this.anim = -1; this.draw(); },
  calc() { const m = PACK_M[this.mi], mass = m[1] * .5 * this.fill / 100, C = mass * m[2], Tmax = 20 + 60000 / C, tau = C / .35;
    const keep = Tmax > 60 ? 0 : Tmax <= 40 ? 0 : tau * Math.log((Tmax - 20) / 20) / 60; return { mass, C, Tmax, tau, keep }; },
  down(e) { if (this.anim >= 0) return; const p = pt(e); PACK_M.forEach((m, i) => { const x = 30 + i * 150; if (p.x > x && p.x < x + 136 && p.y > 70 && p.y < 150) this.mi = i; }); this.draw(); },
  run() { if (this.anim >= 0) return; this.anim = 0; CTL.querySelector('[data-r=run]').disabled = true;
    loop((dt) => { this.anim = Math.min(1, this.anim + dt / 6); this.draw(); if (this.anim >= 1) { const r = this.calc(), v = Math.round(r.keep * 10) / 10; this.done = true;
      finish(v, PACK_M[this.mi][0] + ' ' + Math.round(r.mass * 1000) + ' g · 최고 ' + r.Tmax.toFixed(0) + ' ℃' + (r.Tmax > 60 ? ' (화상 위험)' : '')); return false; } }); },
  draw() {
    cx.clearRect(0, 0, W, H); const r = this.calc();
    PACK_M.forEach((m, i) => { const x = 30 + i * 150, on = i === this.mi; cx.fillStyle = on ? '#0A84FF' : '#2c2c2e'; cx.beginPath(); cx.roundRect(x, 70, 136, 80, 14); cx.fill();
      text(m[0], x + 68, 118, on ? '#fff' : '#d1d1d6', 22, 'center'); });
    // 찜질팩 그림
    const px = 60, py = 200, pw = 500, ph = 220; cx.strokeStyle = '#d1d1d6'; cx.lineWidth = 4; cx.beginPath(); cx.roundRect(px, py, pw, ph, 40); cx.stroke();
    cx.save(); cx.beginPath(); cx.roundRect(px, py, pw, ph, 40); cx.clip(); cx.fillStyle = PACK_M[this.mi][3]; cx.globalAlpha = .75; cx.fillRect(px, py + ph * (1 - this.fill / 100), pw, ph * this.fill / 100); cx.restore(); cx.globalAlpha = 1;
    text(PACK_M[this.mi][0] + ' ' + Math.round(r.mass * 1000) + ' g', px + pw / 2, py + ph + 40, '#f5f5f7', 24, 'center');
    // 그래프
    const gx = W * .6, gy = 70, gw = W * .36, gh = 380, Y = (T) => gy + gh - (T - 20) / 100 * gh; cx.strokeStyle = '#8e8e93'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(gx, gy + gh); cx.lineTo(gx + gw, gy + gh); cx.stroke();
    [[60, '#FF453A', '60 ℃ 화상 위험'], [40, '#30D158', '40 ℃']].forEach(([T, col, l]) => { cx.setLineDash([6, 6]); cx.strokeStyle = col; cx.beginPath(); cx.moveTo(gx, Y(T)); cx.lineTo(gx + gw, Y(T)); cx.stroke(); cx.setLineDash([]); text(l, gx + gw, Y(T) - 6, col, 15, 'right'); });
    text('0', gx, gy + gh + 18, '#6e6e73', 14, 'center'); text('2시간', gx + gw, gy + gh + 18, '#6e6e73', 14, 'center');
    if (this.anim >= 0) { const N = 80, up = Math.round(N * this.anim); cx.strokeStyle = '#FF9F0A'; cx.lineWidth = 4; cx.beginPath();
      for (let k = 0; k <= up; k++) { const t = k / N * 7200, T = 20 + (r.Tmax - 20) * Math.exp(-t / r.tau), x = gx + k / N * gw; k ? cx.lineTo(x, Y(Math.min(120, T))) : cx.moveTo(x, Y(Math.min(120, T))); } cx.stroke();
      text('최고 ' + r.Tmax.toFixed(0) + ' ℃', gx + gw / 2, gy - 18, r.Tmax > 60 ? '#FF453A' : '#FF9F0A', 26, 'center'); }
    hud('<b>' + PACK_M[this.mi][0] + '</b>', '채우기 <b>' + this.fill + ' %</b>');
  } };
