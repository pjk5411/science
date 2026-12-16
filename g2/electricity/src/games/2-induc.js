/* ---------- 전기 2차시 정전기 유도 · 금속박 각도 맞추기 ----------
   대전체를 끌어 금속판에 가까이 가져가면 금속박이 벌어진다. 점선(목표 각도)에 맞춘 뒤 「고정하기」.
   5단계 · 기록 = 목표와의 각도 차이 합 (작을수록 위) · 각도는 거리에 따라 연속으로 변하는 설명용 모형
   막대의 부호는 처음부터 보이지만, 금속판·금속박이 어떤 전하를 띠는지는 고정한 뒤에만 보여 줌 */
const IND_T = [18, 34, 10, 44, 26], PLX = 400, PLY = 230, PVY = 330, FLEN = 120;
const E2 = { gate: true, id: 'induc', n: 2, title: '금속박 각도 맞추기', link: '2차시 정전기 유도',
  how: '대전된 막대를 손가락으로 끌어 금속판 가까이 가져가 보세요. 가까울수록 금속박이 더 벌어져요. 점선처럼 벌어지면 「고정하기」를 눌러요. 막대는 금속판에 닿지 않아요.',
  note: '기록 기준: 5단계에서 목표 각도와 얼마나 달랐는지를 모두 더한 값이에요. 작을수록 위예요. 각도는 거리에 따른 변화를 보여 주는 모형이에요.',
  ph: '예) 대전체가 가까울수록 금속박이 더 벌어져요. 다음에는 막대를 천천히 움직여 각도를 맞춰 볼래요.',
  better: 'low', fmt: (v) => v + '° 차이',
  ui() { return '<button class="gb" data-r="fix">고정하기</button><button class="gb" data-r="next" style="display:none">다음 단계 →</button>'; },
  bind() { CTL.querySelector('[data-r=fix]').onclick = () => this.fix(); CTL.querySelector('[data-r=next]').onclick = () => this.advance(); },
  init() { this.r = 0; this.err = 0; this.newRound(); },
  newRound() { this.sign = Math.random() < .5 ? 1 : -1; this.tip = { x: 790, y: 110 }; this.ph = 0; this.drag = false; this.res = null; this.th = this.angle();
    CTL.querySelector('[data-r=fix]').style.display = ''; CTL.querySelector('[data-r=next]').style.display = 'none'; msg(''); this.draw(); },
  angle() { const d = Math.hypot(this.tip.x - PLX, this.tip.y - PLY); return 60 * Math.pow(Math.max(0, 1 - (d - 44) / 380), 1.5); },
  place(e) { const q = pt(e); let x = Math.max(40, Math.min(W - 270, q.x)), y = Math.max(70, Math.min(PLY - 30, q.y)), dx = x - PLX, dy = y - PLY, d = Math.hypot(dx, dy);
    if (d < 44) { x = PLX + dx / d * 44; y = PLY + dy / d * 44; } this.tip = { x: x, y: y }; this.th = this.angle(); },
  down(e) { if (this.ph) return; this.drag = true; this.place(e); this.draw(); },
  move(e) { if (this.drag && !this.ph) { this.place(e); this.draw(); } },
  up() { this.drag = false; },
  fix() { if (this.ph || this.done) return; this.ph = 1; const e = Math.round(Math.abs(this.th - IND_T[this.r])); this.err += e; this.res = e;
    msg('금속박은 막대와 같은 종류의 전하를 띠어요. 금속 안의 자유전자가 이동했기 때문이에요. (목표와 ' + e + '° 차이)', e <= 4 ? 'ok' : '');
    CTL.querySelector('[data-r=fix]').style.display = 'none'; const nb = CTL.querySelector('[data-r=next]'); nb.style.display = ''; nb.textContent = this.r + 1 >= IND_T.length ? '결과 보기' : '다음 단계 →'; this.draw(); },
  advance() { this.r++; if (this.r >= IND_T.length) { this.done = true; this.draw(); finish(this.err, '다섯 번의 각도 차이를 모두 더했어요'); return; } this.newRound(); },
  foils(th, col, dash) { cx.strokeStyle = col; cx.lineWidth = dash ? 3 : 8; cx.lineCap = 'round'; cx.setLineDash(dash ? [8, 8] : []);
    [-1, 1].forEach((s) => { const a = th * Math.PI / 180; cx.beginPath(); cx.moveTo(PLX, PVY); cx.lineTo(PLX + s * FLEN * Math.sin(a), PVY + FLEN * Math.cos(a)); cx.stroke(); }); cx.setLineDash([]); },
  draw() {
    cx.clearRect(0, 0, W, H); if (this.r === undefined) return;
    const tx = this.tip.x, ty = this.tip.y; cx.strokeStyle = this.sign > 0 ? '#FF6A3D' : '#64D2FF'; cx.lineWidth = 26; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(tx, ty); cx.lineTo(tx + 230, ty); cx.stroke();
    text(this.sign > 0 ? '(+) 대전체' : '(−) 대전체', tx + 130, ty - 26, '#fff', 24, 'center');
    cx.strokeStyle = '#6e7681'; cx.lineWidth = 5; cx.strokeRect(PLX - 110, 300, 220, 250); cx.fillStyle = 'rgba(120,170,255,.07)'; cx.fillRect(PLX - 110, 300, 220, 250);
    cx.strokeStyle = '#c9ced6'; cx.lineWidth = 10; cx.beginPath(); cx.moveTo(PLX, PLY + 4); cx.lineTo(PLX, PVY); cx.stroke();
    cx.fillStyle = '#d8dde6'; cx.beginPath(); cx.roundRect(PLX - 70, PLY - 14, 140, 18, 8); cx.fill();
    this.foils(IND_T[this.r], '#8a8f98', true); this.foils(this.th, '#FFD60A', false);
    cx.fillStyle = '#c9ced6'; cx.beginPath(); cx.arc(PLX, PVY, 9, 0, 6.2832); cx.fill();
    if (!this.drag && !this.ph && Math.hypot(this.tip.x - 790, this.tip.y - 110) < 1) text('☝ 막대를 끌어 보세요', 910, 190, '#FFD60A', 24, 'center');
    if (this.ph) { const sg = (v) => (v > 0 ? '+' : '−'), c = '#FFD60A';
      text(sg(-this.sign), PLX - 96, PLY - 24, c, 34); text(sg(-this.sign), PLX + 82, PLY - 24, c, 34);
      const a = this.th * Math.PI / 180; [-1, 1].forEach((s) => { for (let k = 1; k <= 2; k++) text(sg(this.sign), PLX + s * (FLEN * k / 2.6) * Math.sin(a) + s * 14, PVY + (FLEN * k / 2.6) * Math.cos(a) + 8, c, 30, 'center'); }); }
    text('점선 = 목표 각도 · 노란 선 = 지금 각도', 60, H - 22, '#a1a1a8', 20);
    hud('<b>' + Math.min(this.r + 1, IND_T.length) + ' / ' + IND_T.length + '단계</b>', '<b>' + Math.round(this.th) + '°</b> → 목표 <b>' + IND_T[this.r] + '°</b>');
  } };
