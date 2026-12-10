/* ---------- 전기 8차시 코일 주위의 자기장 · 바늘을 돌려라 ----------
   코일의 감긴 방향 + 전지의 (+)극 → 코일의 N극 → 나침반 바늘의 N극 방향
   - 바늘 문제: 바늘을 손가락으로 돌려 놓는다 / N극 문제: N극이 되는 코일의 끝을 누른다
   - 코일 끝·속에서는 코일 속 자기장과 같은 방향, 코일 옆(위·아래)에서는 반대 방향
   - 60초 · 점수 = 맞힌 수 − 틀린 수 · 처음 3문제만 앞쪽 도선에 전류 화살표를 보여 줌
   - 지구 자기장은 코일 자기장에 견주어 약하다고 보고 무시 (화면에 밝힘) · 까닭은 답한 뒤에만 */
const E8 = { gate: true, id: 'needle', n: 8, title: '바늘을 돌려라', link: '8차시 전류가 흐르는 코일 주위의 자기장',
  how: '코일이 감긴 방향과 전지를 보고, 나침반 바늘을 끌어 N극(빨간 쪽)이 가리킬 방향에 놓아요. 「N극이 되는 끝」 문제는 코일의 한쪽 끝을 눌러요. 60초 동안 계속돼요.',
  note: '기록 기준: 60초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 전지는 볼록한 쪽이 (+)극이에요. 코일의 자기장이 세서 지구 자기장은 무시해요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 앞쪽 도선의 전류 방향을 먼저 찾고 오른손을 대 볼래요. 감긴 방향이 바뀌면 N극도 바뀌니까요.',
  G(w) { return { x: 550, y: 262, half: 130, a: 58, n: 6, wind: w }; },
  init() { this.ok = 0; this.no = 0; this.cnt = 0; this.left = 60; this.q = null; this.hold = 0; this.t = 0; this.next();
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      this.left -= dt; if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() {
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    this.cnt++;
    const wind = pick([1, -1]), plusLeft = Math.random() < .5, nRight = window.EECoil8.northRight(wind, plusLeft ? 1 : -1);
    const type = this.cnt === 2 || (this.cnt > 3 && Math.random() < .3) ? 'pole' : 'needle';
    const POS = [{ k: '왼쪽 끝 밖', x: 300, y: 262, s: 1 }, { k: '오른쪽 끝 밖', x: 800, y: 262, s: 1 }, { k: '코일 위', x: 550, y: 136, s: -1 }, { k: '코일 아래', x: 550, y: 390, s: -1 }, { k: '코일 속', x: 550, y: 262, s: 1 }];
    const pos = this.cnt === 1 ? POS[1] : pick(POS);
    this.q = { wind, plusLeft, nRight, type, pos, ans: (nRight ? 1 : -1) * pos.s > 0 ? 0 : Math.PI, ang: pick([-Math.PI / 2, Math.PI / 2]), arrows: this.cnt <= 3, res: null };
    this.drag = false;
  },
  judge(ok, why) { const q = this.q; ok ? this.ok++ : this.no++; q.res = { ok, why }; this.hold = ok ? 1.4 : 2.8; },
  rule() { const q = this.q; return '앞쪽 전류가 ' + (q.nRight ? '아래' : '위') + '로 흘러요 → ' + (q.nRight ? '오른쪽' : '왼쪽') + ' 끝이 N극'; },
  aim(e) { const p = pt(e), q = this.q; if (Math.hypot(p.x - q.pos.x, p.y - q.pos.y) > 8) q.ang = Math.atan2(p.y - q.pos.y, p.x - q.pos.x); },
  down(e) { const q = this.q; if (this.done || !q || q.res) return; const p = pt(e);
    if (q.type === 'needle') { if (Math.hypot(p.x - q.pos.x, p.y - q.pos.y) < 105) { this.drag = true; this.start0 = q.ang; this.aim(e); } return; }
    if (Math.abs(p.y - 262) > 95) return; const right = p.x > 550; if (Math.abs(p.x - 550) < 40 || Math.abs(p.x - 550) > 315) return;
    q.chose = right; this.judge(right === q.nRight, this.rule()); },
  move(e) { if (this.drag && this.q && !this.q.res) this.aim(e); },
  up() { const q = this.q; if (!this.drag || !q || q.res) return; this.drag = false;
    const d = Math.atan2(Math.sin(q.ang - q.ans), Math.cos(q.ang - q.ans));
    if (Math.abs(Math.cos(q.ang)) < .5) return;   // 위·아래를 향한 채로 놓으면 아직 답하지 않은 것
    this.judge(Math.abs(d) < Math.PI / 2, this.rule() + (q.pos.s < 0 ? ' · 코일 옆에서는 코일 속과 반대 방향' : '')); q.ang = Math.cos(q.ang) > 0 ? 0 : Math.PI; },
  draw() {
    const C = window.EECoil8; cx.clearRect(0, 0, W, H); const q = this.q; if (!q || !C) return;
    const G = this.G(q.wind), L = [G.x - G.half, G.y + G.a], R = [G.x + G.half, G.y + G.a], by = 486;
    C.coilBack(cx, G, 10);
    C.line(cx, [L, [L[0], 450], [360, 450], [360, by], [q.plusLeft ? 500 : 511, by]], '#c9733a', 6); C.line(cx, [R, [R[0], 450], [740, 450], [740, by], [q.plusLeft ? 589 : 600, by]], '#c9733a', 6);
    C.coilFront(cx, G, 10);
    // 전지 : 볼록한 돌기 쪽이 (+)
    const px = q.plusLeft ? 498 : 602, mx = q.plusLeft ? 602 : 498, s = q.plusLeft ? 1 : -1;
    C.box(cx, 510, by - 24, 80, 48, 8, '#3d4f63', '#b9c8d8', 2); C.box(cx, q.plusLeft ? 510 : 566, by - 24, 24, 48, 6, '#b8452f');
    C.box(cx, q.plusLeft ? 499 : 590, by - 11, 11, 22, 3, '#d9e1ea');
    text('+', px - 22 * s, by - 32, '#FF8A7A', 30, 'center'); text('−', mx + 22 * s, by - 32, '#cfd8e2', 30, 'center');
    if (q.arrows || q.res) C.frontArrows(cx, G, q.plusLeft ? 1 : -1, this.t, 11);
    if (q.type === 'needle') {
      C.disc(cx, q.pos.x, q.pos.y, 58, 'rgba(255,214,10,.14)');
      C.compass(cx, q.pos.x, q.pos.y, 50, q.res ? q.ans : q.ang);
      text('나침반(' + q.pos.k + ')의 바늘을 돌려 놓아요', 550, 66, '#f5f5f7', 28, 'center');
    } else {
      text('N극이 되는 코일의 끝을 눌러요', 550, 66, '#FFD60A', 28, 'center');
      [[320, '왼쪽 끝', false], [780, '오른쪽 끝', true]].forEach((a) => {
        const right = q.res && a[2] === q.nRight;
        C.box(cx, a[0] - 72, 234, 144, 56, 14, right ? '#E8432E' : 'rgba(255,255,255,.08)', right ? '#fff' : '#FFD60A', 2);
        text(right ? 'N극' : a[1], a[0], 271, '#fff', 26, 'center');
      });
    }
    if (q.res) { text(q.res.ok ? '정답!' : '아쉬워요', 550, 540, q.res.ok ? '#30D158' : '#FF6A3D', 28, 'center'); text(q.res.why, 550, 572, '#d6d6db', 21, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 592, W - 120, 12); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 592, (W - 120) * this.left / 60, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
