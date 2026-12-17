// 반 협동 보스전 연결 (모든 단원 공통 · live-tv.js 가 불러옴)
// 학생 태블릿의 게임 판(iframe, 주소에 solo=1)과 학생 앱(student.html) 사이를 잇는다.
//  - 학생 앱 → 게임: {type:'boss', cfg:{seed,max,fin,k,seq}, team, hp:{seq,hp,max,fin,beat}}
//      cfg  = 선생님이 보낼 때 정한 보스 설정(반 인원에 맞춘 체력 · 마지막 한 방 체력 · 모둠 수)
//      team = 이 학생의 모둠 번호(0부터, TV 와 같은 나눔) · hp = TV 가 모아 센 지금 보스 체력
//  - 게임 → 학생 앱: {type:'bosshit', ok:true|false, fin:true|false}  (한 문제 풀 때마다)
//      학생 앱이 맞힘(hit)·틀림(miss)·마지막 한 방 맞힘(fhit) 개수를 이 학생의 기록에 더해 저장하고, TV 가 모두 더해 보스 체력을 센다.
// 게임 코드는 window.BOSSNET 만 본다:
//   BOSSNET.live  : 수업에 연결되어 반 보스와 이어졌는지 (아니면 게임이 혼자 쓰는 보스로 한다)
//   BOSSNET.cfg / team / hp : 위 값 (hp 는 TV 가 새로 셀 때마다 바뀜)
//   BOSSNET.hit(ok, fin) : 한 문제 결과 보내기
//   BOSSNET.on(fn) : 값이 바뀔 때 부를 함수
// TV·선생님 화면(solo 아님)에서는 아무것도 하지 않는다.
// 만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지
(function () {
  if (window.BOSSNET) return;
  const solo = /[?&]solo=1/.test(location.search) && window.parent !== window;
  const fns = [];
  const B = window.BOSSNET = {
    live: false, cfg: null, team: 0, hp: null,
    hit(ok, fin) { if (!solo || !B.live) return; try { parent.postMessage({ type: 'bosshit', ok: !!ok, fin: !!fin }, '*'); } catch (e) {} },
    on(fn) { fns.push(fn); }
  };
  if (!solo) return;
  addEventListener('message', (ev) => {
    const d = ev.data; if (ev.source !== window.parent || !d || d.type !== 'boss' || !d.cfg) return;
    const c = d.cfg; if (!(c.max > 0)) return;
    B.cfg = { seed: c.seed | 0, max: c.max | 0, fin: c.fin | 0, k: c.k | 0 || 3, seq: c.seq || 0 };
    B.team = Math.max(0, d.team | 0); B.live = true;
    if (d.hp && d.hp.seq === B.cfg.seq) B.hp = { hp: +d.hp.hp, max: +d.hp.max || B.cfg.max, fin: +d.hp.fin || B.cfg.fin, beat: d.hp.beat || 0 };
    fns.forEach((f) => { try { f(B); } catch (e) {} });
  });
  try { parent.postMessage({ type: 'bossready' }, '*'); } catch (e) {}
})();
