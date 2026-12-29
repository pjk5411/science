/* ---------- 날씨와 기후 변화 8차시 · 구름 생길까? (확신 걸기 방식, 확신 카드는 공통 틀 반영 뒤에 붙임) ----------
   왼쪽 장면을 보고 오른쪽 큰 단추로 답한다. 답하면 장면이 실제로 움직여(공기 덩어리가 올라가고, 뚜껑이 열리고…) 결과를 보여 준다.
   문항 4종류: ① 두 공기 덩어리 중 구름이 더 낮게 생기는 쪽(기온·이슬점 막대, 숫자 없음) ② 올라가는/내려가는 공기에서 구름이 생길까 사라질까
               ③ 상승 기류 세기 → 적운형/층운형 ④ 페트병(향 연기·뚜껑 열 때 온도)
   맞으면 +1, 틀리면 −1 · 50초. 비·빙정·병합(9차시)과 전선(12차시)은 다루지 않음. 높이·크기는 과장 */
const CLD = { gate: true, id: 'cloud', n: 8, title: '구름 생길까?', link: '8차시 구름 생성',
  how: '왼쪽 장면을 보고 오른쪽 단추로 답해요. 답하면 장면이 움직여 결과를 보여 줘요. 50초 동안 계속돼요. 높이와 크기는 과장했어요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 기온과 이슬점 차이가 작은 공기일수록 구름이 낮게 생긴다는 걸 알고 골랐더니 맞았어요.',
  ui() { return ''; },
  GY: 540, AN: 1.6,
  make() {
    const kinds = ['low', 'move', 'shape', 'bottle'].filter((k) => k !== this.lastK);
    const k = this.cnt < 4 ? ['low', 'move', 'shape', 'bottle'][this.cnt] : kinds[Math.floor(Math.random() * kinds.length)];
    this.lastK = k; this.cnt++;
    const R = (a) => a[Math.floor(Math.random() * a.length)];
    if (k === 'low') {
      const same = Math.random() < .15, gA = R([2, 4, 6, 8, 10]), gB = same ? gA : R([2, 4, 6, 8, 10].filter((g) => g !== gA)), TA = R([20, 22, 24, 26]), TB = R([20, 22, 24, 26]);
      return { k, A: { T: TA, Td: TA - gA }, B: { T: TB, Td: TB - gB }, q: '공기를 올리면 구름이 더 낮게 생기는 쪽은?', opts: [['A', '더 낮게'], ['B', '더 낮게'], ['같은', '높이']],
        ans: gA === gB ? 2 : gA < gB ? 0 : 1, why: '기온과 이슬점의 차이가 작을수록 조금만 올라가도 이슬점에 도달해서 구름이 낮게 생겨요.' };
    }
    if (k === 'move') {
      const v = R(['hillUp', 'hillDown', 'warmUp', 'sink']), up = v === 'hillUp' || v === 'warmUp';
      return { k, v, q: v === 'sink' ? '구름 속 공기가 아래로 내려가면?' : v === 'hillDown' ? '산을 넘어 내려가는 공기의 구름은?' : v === 'hillUp' ? '바람에 밀려 산을 오르는 공기는?' : '데워진 땅에서 올라가는 공기는?',
        opts: [['구름이', '생겨요'], ['구름이', '사라져요']], ans: up ? 0 : 1,
        why: up ? '올라가면 단열 팽창으로 온도가 낮아져요. 이슬점에 도달하면 수증기가 응결해 구름이 생겨요.' : '내려가면 단열 압축으로 온도가 높아져요. 이슬점보다 높아지면 물방울이 증발해 구름이 사라져요.' };
    }
    if (k === 'shape') {
      const s = Math.random() < .5;
      return { k, s, q: '이 상승 기류로 생기는 구름은?', opts: [['적운형', '위로 솟음'], ['층운형', '옆으로 퍼짐']], ans: s ? 0 : 1,
        why: s ? '공기가 강하게 올라가면 위로 높이 솟는 적운형 구름이 생겨요.' : '공기가 약하게 올라가면 옆으로 넓게 퍼지는 층운형 구름이 생겨요.' };
    }
    if (Math.random() < .55) { const sA = Math.random() < .5, same = Math.random() < .2;
      return { k, v: 'smoke', sA: same ? false : sA, sB: same ? false : !sA, q: '뚜껑을 열면 더 뿌옇게 흐려지는 병은?', opts: [['A', '병'], ['B', '병'], ['똑같아요', '']], ans: same ? 2 : sA ? 0 : 1,
        why: same ? '두 병 모두 향 연기가 없으니 흐려지는 정도도 같아요.' : '향 연기의 작은 알갱이가 응결핵이 되어 수증기가 더 잘 응결해요.' }; }
    return { k, v: 'temp', q: '눌러 둔 병의 뚜껑을 열면 병 속 공기 온도는?', opts: [['높아져요', ''], ['낮아져요', ''], ['그대로예요', '']], ans: 1,
      why: '뚜껑을 열면 병 속 공기가 갑자기 팽창해서 온도가 낮아져요. 이슬점에 이르면 병 속이 흐려져요.' };
  },
  init() { this.ok = 0; this.no = 0; this.left = 50; this.cnt = 0; this.lastK = ''; this.anim = 0; this.res = null; this.t = 0; this.q = this.make();
    loop((dt) => { if (this.done) return false; this.left -= dt; this.t += dt;
      if (this.anim > 0) { this.anim -= dt; if (this.anim <= 0) { this.anim = 0; this.res = null; this.q = this.make(); } }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; }
      this.draw(); }); },
  /* 오른쪽 단추 자리 */
  btn(i) { const n = this.q.opts.length, h = n === 2 ? 190 : 140, gap = 18, top = 100 + (450 - (n * h + (n - 1) * gap)) / 2; return { x: 740, y: top + i * (h + gap), w: 330, h }; },
  down(e) { if (this.done || this.anim > 0 || !this.q) return; const p = pt(e);
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) {
      const good = i === this.q.ans; good ? this.ok++ : this.no++; this.res = { k: i, good }; this.anim = this.AN;
      msg((good ? '정답! ' : '아쉬워요. ') + this.q.why, good ? 'ok' : 'no'); return; } } },
  /* 구름 덩이 */
  puff(x, y, r, a) { const g = cx.createRadialGradient(x - r * .25, y - r * .3, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(.7, 'rgba(232,237,244,' + a * .9 + ')'); g.addColorStop(1, 'rgba(225,230,238,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); },
  cloud(x, yb, s, a, k) { if (a < .02) return; k = k || 1; const w = (520 - 380 * s) * k, ht = (20 + 210 * s) * k;
    /* 구름 덩이 자리: 시드 고정 난수(mulberry32) — 격자점 대각선 줄 대신 돔 모양 안에 고른 랜덤 분포 */
    const rnd = seedRnd(7717 + Math.round(s * 1000) + Math.round(k * 100));
    for (let i = 0; i < 26; i++) { const u = rnd() * 2 - 1, v = rnd(), rr = rnd(), dome = 1 - u * u * (.25 + .75 * s); this.puff(x + u * w / 2, yb - 10 * k - v * ht * dome, (18 + 30 * s) * k * (.75 + .4 * rr), a); } },
  sky(x0, w) { const g = cx.createLinearGradient(0, 100, 0, this.GY); g.addColorStop(0, '#0d2340'); g.addColorStop(1, '#3a78ad'); cx.fillStyle = g; cx.beginPath(); cx.roundRect(x0, 100, w, 470, 20); cx.fill();
    cx.fillStyle = '#5b7a40'; cx.beginPath(); cx.roundRect(x0, this.GY, w, 30, [0, 0, 20, 20]); cx.fill(); },
  parcel(x, y, r, col) { cx.fillStyle = 'rgba(255,179,64,.2)'; cx.strokeStyle = col || '#ffb340'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); cx.stroke(); cx.setLineDash([]); },
  sm(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); },
  scene(u) {
    const q = this.q, GY = this.GY;
    this.sky(20, 690);
    if (q.k === 'low') { const K = 200;
      [['A', q.A, 190], ['B', q.B, 520]].forEach(([nm, o, x]) => { const zc = (o.T - o.Td) / 8, top = Math.max((q.A.T - q.A.Td) / 8, (q.B.T - q.B.Td) / 8) + .35, z = u * top;
        if (z > zc) { this.cloud(x, GY - zc * K, .3, Math.min(1, (z - zc) * 4), .45); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 2; cx.setLineDash([6, 6]); cx.beginPath(); cx.moveTo(x - 110, GY - zc * K); cx.lineTo(x + 110, GY - zc * K); cx.stroke(); cx.setLineDash([]); }
        this.parcel(x, GY - 34 - z * K, 30 + 10 * u);
        text(nm, x, GY - 26 - z * K, '#fff', 30, 'center');
        /* 기온·이슬점 막대 (숫자 없음) */
        const bx = x + 60, s = 6; [[o.T, '#ff6b6b', '기온'], [o.Td, '#64d2ff', '이슬점']].forEach(([v, col, lb], j) => {
          cx.fillStyle = 'rgba(8,12,20,.7)'; cx.fillRect(bx + j * 52 - 4, GY - 30 * s - 4, 30, 30 * s + 4); cx.fillStyle = col; cx.fillRect(bx + j * 52, GY - v * s, 22, v * s);
          if (j === 1) { cx.fillStyle = 'rgba(255,255,255,.25)'; for (let yy = GY - v * s; yy < GY; yy += 8) cx.fillRect(bx + j * 52, yy, 22, 3); }
          text(lb, bx + j * 52 + 11, GY + 24, col, 15, 'center'); }); });
      text('막대: 빨강 = 기온, 줄무늬 파랑 = 이슬점', 34, 128, '#c7c7cc', 16, 'left');
    } else if (q.k === 'move') { const v = q.v, up = v === 'hillUp' || v === 'warmUp';
      if (v === 'hillUp' || v === 'hillDown') { cx.fillStyle = '#4f6e38'; cx.beginPath(); cx.moveTo(60, GY); cx.quadraticCurveTo(365, 40, 670, GY); cx.fill();
        const f = v === 'hillUp' ? .15 + .3 * u : .55 + .3 * u, x = 60 + 610 * f, y = GY - 2 * f * (1 - f) * (GY - 40) - 44;
        const tx = 610, ty = -2 * (1 - 2 * f) * (GY - 40), L = Math.hypot(tx, ty), ux = tx / L, uy = ty / L;
        const cl = v === 'hillUp' ? this.sm((u - .4) * 3) : 1 - this.sm(u * 2.2); this.parcel(x, y, 34);
        if (cl > .02) this.cloud(x, y + 24, .15, cl, .28);
        arrow(x + ux * 50, y + uy * 50 - 30, x + ux * 120, y + uy * 120 - 30, '#ffd60a', 5);
        text('바람', 40, 470, '#ffd60a', 22, 'left'); arrow(40, 495, 130, 495, '#ffd60a', 4);
      } else { const x = 365, z0 = v === 'warmUp' ? 0 : .9, z = v === 'warmUp' ? .2 + u * .9 : z0 - u * .7, y = GY - 60 - z * 300;
        if (v === 'warmUp') { cx.fillStyle = 'rgba(255,120,60,.35)'; cx.fillRect(20, GY, 690, 30); text('햇빛에 데워진 땅', 365, GY + 22, '#fff', 18, 'center'); }
        const zc = .55, cl = v === 'warmUp' ? this.sm((z - zc) * 4) : 1 - this.sm((zc + .2 - z) * 3);
        if (cl > .02) this.cloud(x, y + 20, .25, cl, .35); this.parcel(x, y, 38);
        arrow(x + 80, y + (up ? 50 : -50), x + 80, y + (up ? -50 : 50), '#ffd60a', 6); text(up ? '올라감' : '내려감', x + 100, y + 8, '#ffd60a', 22, 'left'); }
    } else if (q.k === 'shape') { const s = q.s, h = s ? 260 : 80, w = s ? 16 : 6;
      arrow(560, GY - 10, 560, GY - 10 - h, '#ff9f0a', w); text('상승 기류 ' + (s ? '강함' : '약함'), 560, GY + 24, '#ffd60a', 18, 'center');
      for (let i = 0; i < 5; i++) { const ph = (this.t * (s ? .9 : .25) + i / 5) % 1; cx.globalAlpha = .5 * Math.sin(ph * Math.PI); arrow(160 + i * 70, GY - 20 - ph * 160, 160 + i * 70, GY - 50 - ph * 160, '#fff', s ? 4 : 2); } cx.globalAlpha = 1;
      if (u > 0) this.cloud(300, 330, s ? .95 : .05, this.sm(u * 1.6), .9);
    } else { const pop = this.sm(u * 2), fog = this.sm((u - .3) * 2);
      const one = (x, smoke, lab) => { cx.fillStyle = 'rgba(200,230,255,.18)'; cx.strokeStyle = '#bfe6ff'; cx.lineWidth = 4; cx.beginPath(); cx.roundRect(x - 80, 250, 160, 286, 30); cx.fill(); cx.stroke();
        cx.fillStyle = 'rgba(100,180,255,.45)'; cx.fillRect(x - 76, 492, 152, 40);
        cx.fillStyle = '#ff9f0a'; cx.fillRect(x - 30, 214 - pop * 70, 60, 36); if (pop > .1) text('뻥', x + 40, 200 - pop * 40, '#ffd60a', 22, 'left');
        if (smoke) for (let i = 0; i < 18; i++) { cx.fillStyle = 'rgba(150,150,150,.8)'; cx.beginPath(); cx.arc(x - 60 + ((i * 47) % 120), 280 + ((i * 83) % 200), 3, 0, 6.2832); cx.fill(); }
        cx.fillStyle = 'rgba(240,244,250,' + fog * (smoke ? .85 : .3) + ')'; cx.beginPath(); cx.roundRect(x - 76, 254, 152, 238, 26); cx.fill();
        if (lab) text(lab, x - 104, 300, '#fff', 34, 'center'); text(smoke ? '향 연기 있음' : '향 연기 없음', x, 562, smoke ? '#ffd60a' : '#fff', 19, 'center'); };
      if (q.v === 'smoke') { one(200, q.sA, 'A'); one(520, q.sB, 'B'); text('두 병 모두 따뜻한 물이 조금 있고, 똑같이 눌러 두었어요', 365, 128, '#c7c7cc', 17, 'center'); }
      else { one(260, false, ''); const T = 22 + 2 - 5 * fog; cx.fillStyle = 'rgba(8,12,20,.8)'; cx.beginPath(); cx.roundRect(440, 250, 220, 120, 16); cx.fill();
        text('병 속 공기', 550, 290, '#c7c7cc', 18, 'center'); text(u > 0 ? T.toFixed(0) + ' ℃' : '? ℃', 550, 345, '#fff', 38, 'center'); text('간이 가압 장치로 여러 번 눌렀어요', 365, 128, '#c7c7cc', 17, 'center'); } }
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const u = this.res ? 1 - this.anim / this.AN : 0;
    text(this.q.q, 365, 76, '#fff', 27, 'center');
    cx.save(); cx.beginPath(); cx.roundRect(20, 100, 690, 470, 20); cx.clip(); this.scene(u); cx.restore();
    this.q.opts.forEach((o, i) => { const b = this.btn(i), r = this.res, mine = r && r.k === i, right = r && i === this.q.ans;
      cx.fillStyle = mine ? (r.good ? '#0f3d1d' : '#4a1210') : right ? '#0f3d1d' : '#1c2a3d'; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 22); cx.fill();
      cx.strokeStyle = mine ? (r.good ? '#30d158' : '#ff453a') : right ? '#30d158' : '#0a84ff'; cx.lineWidth = mine || right ? 5 : 3; cx.stroke();
      text(o[0], b.x + b.w / 2, b.y + b.h / 2 + (o[1] ? -4 : 12), '#fff', 36, 'center'); if (o[1]) text(o[1], b.x + b.w / 2, b.y + b.h / 2 + 34, '#c7c7cc', 22, 'center');
      if (mine) text(r.good ? '○ 정답' : '✕ 아쉬워요', b.x + b.w - 14, b.y + 30, r.good ? '#30d158' : '#ff453a', 20, 'right');
      else if (right && r && !r.good) text('○ 정답', b.x + b.w - 14, b.y + 30, '#30d158', 20, 'right'); });
    text('높이·크기 과장 · 간단히 그린 그림', 1070, 588, '#a1a1a8', 16, 'right');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(30, 598, 1040, 12); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(30, 598, 1040 * this.left / 50, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
