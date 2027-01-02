/* 혼자 보는 방문자용 길 안내 (2027-01-02) · jaeverse 과학
   실험 → OX → 점수 → 수업 → OX 다시. 수업 내용은 그대로 두고 앞뒤만 잇는다.
   functions/_middleware.js ⑦ 이 「차시 주소?go=1」 화면에만 이 파일과 go.css 를 넣는다. 선생님·학생 화면에는 들어가지 않는다.
   차시마다 정할 것: LIST 의 { sim 첫 장면, say·after 팍티클 말(OX 답은 말하지 않는다), map OX 번호별 다시 볼 장면, next 다음 궁금증, split 옆으로 긴 그림 나누기 }
   문제와 정답은 수업의 「수업 전 OX」「수업 후 OX」 장면에서 읽는다. 점수와 보던 곳은 그 기기에만 남는다. */
(function () {
  'use strict';
  var LIST = {
    "electricity-6": {"sim": "sc-light", "say": "이번엔 네가 전구를 빼 봐! 어느 쪽이 꺼질까?", "after": "봤어? 그럼 왜 그런지도 알아?", "split": {"cmpCv": {"w": 1680, "parts": [[20, 820, "직렬연결 (한 줄)", "#C98A00"], [860, 820, "병렬연결 (나란히)", "#0A84C8"]]}},
    "map": {"1": ["sc-light", "sc-compare"], "2": ["sc-light", "sc-compare"], "3": ["sc-build", "sc-q-meter"], "4": ["sc-use", "sc-q-strip"]},
    "next": {"q": "우리 집 전기요금은 어떻게 정해질까?", "href": "/g2/electricity/lesson7"}},
    "force-6": {"sim": "sc-buoy", "say": "정말 물이 밀어 올릴까? 저울로 재 보자!", "after": "눈금 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-drop", "sc-buoy"], "2": ["sc-bottle"], "3": ["sc-bottle", "sc-buoy"], "4": ["sc-buoy"]},
    "next": {"q": "공을 찰 때, 힘의 방향에 따라 공의 운동은 어떻게 달라질까?", "href": "/g1/force/lesson7"}},
    "gas-3": {"sim": "sc-weights", "say": "추를 더 올려 봐! 공기는 어떻게 될까?", "after": "쪼그라든 거 봤어? 그럼 왜 그런지도 알아?", "map": {"1": ["sc-weights", "sc-boyle"], "2": ["sc-pick"], "3": ["sc-pick", "sc-hits"], "4": ["sc-hits"]},
    "next": {"q": "산에 오르면 과자 봉지는 왜 빵빵해질까?", "href": "/g1/gas/gas4"},
    "split": {"hitSvg": {"w": 1680, "parts": [[20, 740, "왼쪽 · 부피 V", "#a1a1a6", 55, 445], [780, 620, "오른쪽 · 부피 V/2", "#a1a1a6", 55, 445], [1410, 260, "얼마나 더 자주 부딪힐까?", "#FFD60A", 150, 210, "52%"]]}}},
    "heat-3": {"sim": "sc-chain", "say": "불을 켜 봐! 막대 속에서 무슨 일이 생길까?", "after": "입자들 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-chain"], "2": ["sc-ir"], "3": ["sc-feel", "sc-q-cold"], "4": ["sc-chain", "sc-use"]},
    "next": {"q": "불에 닿지도 않았는데 왜 뜨거울까?", "href": "/g1/heat/lesson4"},
    "split": {"chCv": {"w": 1680, "parts": [[0, 1610, "", "", 92, 362], [1160, 420, "", "", 452, 40, "72%"]]}}},
    "life-2": {"sim": "sc-press", "say": "똑같이 눌러 봐! 두 세포가 어떻게 달라질까?", "after": "모양 봤어? 그럼 세포 속도 알아?", "map": {"1": ["sc-explore", "sc-parts"], "2": ["sc-onion"], "3": ["sc-explore", "sc-parts"], "4": ["sc-job", "sc-shape"]},
    "next": {"q": "세포가 모이면 무엇이 될까?", "href": "/g1/life/lesson3"}},
    "solar-7": {"sim": "sc-half", "say": "달을 돌려 봐! 모양이 어떻게 바뀔까?", "after": "모양 바뀌는 거 봤어? 그럼 왜 그런지도 알아?", "map": {"1": ["sc-half"], "2": ["sc-half"], "3": ["sc-cal"], "4": ["sc-cal", "sc-q-pos"]},
    "next": {"q": "한낮에 태양이 사라졌다고?", "href": "/g1/solar/lesson8"},
    "split": {"hfCv": {"w": 1680, "parts": [[20, 900, "", "", 0, 640, "64%"], [1050, 612, "", "", 30, 600, "42%"]]},
    "clCv": {"w": 1680, "parts": [[0, 1680, "해 질 무렵 (왼쪽 동쪽, 오른쪽 서쪽)", "#ff9f0a", 0, 316], [0, 1680, "해 뜰 무렵 (왼쪽 동쪽, 오른쪽 서쪽)", "#FFD60A", 324, 316]]},
    "mcCv": {"w": 1680, "tap": 1, "parts": [[0, 1080, "날짜를 눌러 보세요", "#a1a1a6", 0, 640], [1105, 575, "", "", 0, 640, "55%"]]}}},
    "state-5": {"sim": "sc-dry", "say": "드라이아이스를 봉지에 넣어 봐! 저울은 어떻게 될까?", "after": "저울 숫자 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-conc", "sc-dry"], "2": ["sc-conc"], "3": ["sc-vol"], "4": ["sc-vol", "sc-q-water"]},
    "next": {"q": "얼음이 녹을 때 열은 어떻게 될까?", "href": "/g1/state/lesson6"}},
    "property-3": {"sim": "sc-fizz", "say": "이번엔 탄산수야! 따뜻하면 어떻게 될까?", "after": "기포 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-gas"], "2": ["sc-fizz", "sc-temp"], "3": ["sc-syr", "sc-press"], "4": ["sc-gas"]},
    "next": {"q": "얼음이 많으면, 녹는 온도도 높아질까?", "href": "/g2/property/lesson4"}},
    "light-5": {"sim": "sc-stage", "say": "조명을 바꿔 봐! 딸기는 무슨 색으로 보일까?", "after": "색이 바뀌었지? 그럼 왜 그런지도 알아?", "map": {"1": ["sc-look", "sc-c1"], "2": ["sc-box", "sc-c1"], "3": ["sc-c1"], "4": ["sc-stage", "sc-c2"]},
    "next": {"q": "화면에는 노란색 전구가 없는데, 노란색은 어떻게 보일까?", "href": "/g2/light/lesson6"}},
    "animal-6": {"sim": "sc-loop", "say": "적혈구를 끌고 한 바퀴 돌아 봐! 어디 어디를 지날까?", "after": "한 바퀴 돌았어? 그럼 이것도 알아?", "map": {"1": ["sc-look", "sc-c4"], "2": ["sc-c2", "sc-loop"], "3": ["sc-probe", "sc-c3"], "4": ["sc-c1"]},
    "next": {"q": "들이마신 공기는 몸속 어디까지 갈까?", "href": "/g2/animal/lesson7"}},
    "plant-1": {"sim": "sc-willow", "say": "5년을 보내 봐! 흙은 얼마나 줄었을까?", "after": "무게 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-willow"], "2": ["sc-co2"], "3": ["sc-c2"], "4": ["sc-c1"]},
    "next": {"q": "빛이 더 밝으면 양분을 더 많이 만들 수 있을까?", "href": "/g2/plant/lesson2"}},
    "star-4": {"sim": "sc-iron", "say": "쇠를 직접 달궈 봐! 무슨 색부터 빛날까?", "after": "색 봤어? 그럼 별도 알아?", "map": {"1": ["sc-temp", "sc-c2"], "2": ["sc-sky", "sc-c1"], "3": ["sc-c1", "sc-c3"], "4": ["sc-temp", "sc-c2"]},
    "next": {"q": "밤하늘의 뿌연 띠, 은하수의 정체는 무엇일까?", "href": "/g2/star/lesson5"}},
    "crust-6": {"sim": "sc-journey", "say": "돌을 끌어서 보내 봐! 무엇으로 바뀔까?", "after": "돌이 바뀌었지? 그럼 이것도 알아?", "map": {"1": ["sc-journey", "sc-cycle"], "2": ["sc-under"], "3": ["sc-surface"], "4": ["sc-ring", "sc-cycle"]},
    "next": {"q": "단단한 바위가 어떻게 식물이 자라는 흙이 될까?", "href": "/g2/crust/lesson7"}},
    "element-4": {"sim": "sc-atom", "say": "리튬을 직접 만들어 봐! 전자 하나를 빼면?", "after": "만들어 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-c2"], "2": ["sc-c3"], "3": ["sc-atom", "sc-c3"], "4": ["sc-look", "sc-c1"]},
    "next": {"q": "원소들을 양성자 수 차례로 늘어놓으면 어떤 규칙이 보일까?", "href": "/g2/element/lesson5"}},
    "motion-3": {"sim": "sc-tube", "say": "공기를 쏙 빼고 떨어뜨려 봐! 깃털은 어떻게 될까?", "after": "떨어지는 거 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-tube", "sc-c5"], "2": ["sc-drop", "sc-c2"], "3": ["sc-c3", "sc-q-mass"], "4": ["sc-c4"]},
    "next": {"q": "가방을 들고 가만히 서 있으면, 과학에서는 일을 한 걸까?", "href": "/g3/motion/lesson4"}},
    "reaction-6": {"sim": "sc-box", "say": "원자를 떼었다 붙여 봐! 저울은 어떻게 될까?", "after": "원자 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-box", "sc-reason"], "2": ["sc-box", "sc-reason"], "3": ["sc-wool", "sc-sum"], "4": ["sc-sugar"]},
    "next": {"q": "화합물을 이루는 원소의 질량비는 일정할까?", "href": "/g3/reaction/lesson7"},
    "split": {"eqCv": {"w": 1640, "parts": [[40, 860, "반응 전", "#6e6e73", 0, 200], [880, 760, "반응 후", "#6e6e73", 0, 200]]}}},
    "weather-8": {"sim": "sc-parcel", "say": "공기를 위로 끌어 올려 봐! 어디서 구름이 생길까?", "after": "구름 봤어? 그럼 왜 생기는지도 알아?", "map": {"1": ["sc-bottle", "sc-concept"], "2": ["sc-concept", "sc-shape"], "3": ["sc-intro", "sc-parcel"], "4": ["sc-shape"]},
    "next": {"q": "구름 속 작은 물방울은 어떻게 빗방울이 될까?", "href": "/g3/weather/lesson9"}},
    "ocean-7": {"sim": "sc-gyre", "say": "바람을 불어 봐! 바닷물은 어떻게 흐를까?", "after": "물길 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-cause"], "2": ["sc-fan", "sc-cause"], "3": ["sc-gyre", "sc-ring"], "4": ["sc-ring", "sc-warm"]},
    "next": {"q": "바다 쓰레기는 왜 한곳에 모일까?", "href": "/g3/ocean/lesson8"}},
    "repro-9": {"sim": "sc-split", "say": "숨어 있던 초록 y, 생식세포에 직접 담아 봐!", "after": "다 담았어? 그럼 이것도 알아?", "map": {"1": ["sc-c1"], "2": ["sc-c2"], "3": ["sc-split", "sc-c3"], "4": ["sc-chip", "sc-c4"]},
    "next": {"q": "씨의 색과 모양, 두 가지가 함께 유전되면 어떻게 될까?", "href": "/g3/repro/lesson10"}},
    "sense-8": {"sim": "sc-way", "say": "신호를 끌어 봐! 어디를 지나갈까?", "after": "길이 봤어? 그럼 이것도 알아?", "map": {"1": ["sc-q-why"], "2": ["sc-way", "sc-c2"], "3": ["sc-c1", "sc-c3"], "4": ["sc-c1", "sc-sort"]},
    "next": {"q": "키가 자라는 것처럼 오래 걸리는 몸의 변화는 무엇이 조절할까?", "href": "/g3/sense/lesson9"}}
  };
  var ID = window.JV_GO, C = LIST[ID], L = window.LESSON, d = document, FULL = location.pathname + '#1';
  if (!C || !L) return;
  var $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wrap = $('#wrap'), stage = $('#stage'), scenes = $$('.scene'); scenes.forEach(function (s, i) { if (!s.id) s.id = 'jb-s' + (i + 1); }); var ids = scenes.map(function (s) { return s.id; });
  /* 문제와 정답은 수업의 「수업 전 OX」「수업 후 OX」 장면에서 그대로 읽는다 */
  var qs = $$('#sc-ox-pre .card .mid').map(function (m) { var x = $('span[style*="flex:1"]', m); return x ? x.textContent.trim() : ''; }).filter(Boolean);
  var as = $$('#sc-ox-post .card .qa').map(function (x) { return x.textContent.trim().charAt(0); });
  if (!qs.length || qs.length !== as.length || as.some(function (a) { return a !== 'O' && a !== 'X'; })) return;
  var SKIP = /^sc-(cover\d*|join|ox-pre|ox-post|write)$/;
  var ALL = ids.filter(function (i) { return !SKIP.test(i); });
  var KEY = 'jaeverse.go.' + ID, st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var good = function (a) { return as.filter(function (x, i) { return a && a[i] === x; }).length; };

  var bar = d.createElement('div'); bar.id = 'jb-bar';
  var ov = d.createElement('div'); ov.id = 'jb-ov'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '생각 확인');
  d.body.appendChild(bar); d.body.appendChild(ov); d.documentElement.classList.add('jb');

  /* ---------- 세로 화면: 가로 무대 대신 위에서 아래로 읽는 배치 ---------- */
  stage.classList.add('nonav'); d.body.classList.add('nonav');   /* 수업 엔진의 「화면 절반 눌러 넘기기·쓸어 넘기기」를 아래 막대까지 모두 끈다 */
  var VW = 720, port = false, big = $$('#stage [style*="font-size"]');
  var cv0 = $$('.scene canvas.abs').filter(function (c) { return c.offsetWidth > 1400 || parseInt(c.style.width) > 1400; });
  cv0.forEach(function (c) { if (c.style.width !== '1920px') { var w = d.createElement('div'); w.className = 'jb-pan'; c.parentNode.insertBefore(w, c); w.appendChild(c); } });
  /* 그림 위에 겹친 투명 손잡이 판은 그림과 한 묶음으로 둔다 */
  $$('.scene>div.abs[aria-hidden]').forEach(function (h) {
    var g = h.previousElementSibling; if (!g || g.tagName.toLowerCase() !== 'svg' || g.style.left !== h.style.left || g.style.top !== h.style.top) return;
    var w = d.createElement('div'); w.className = 'jb-stack'; g.parentNode.insertBefore(w, g); w.appendChild(g); w.appendChild(h);
  });
  /* 나란히 놓인 그림 카드는 두 줄로 */
  scenes.forEach(function (s) {
    var m = $$('.mdl.abs', s).filter(function (x) { return x.parentNode === s; }); if (m.length < 2) return;
    var w = d.createElement('div'); w.className = 'jb-grid'; s.insertBefore(w, m[0]); m.forEach(function (x) { w.appendChild(x); });
    var t = d.createElement('p'); t.className = 'jb-tip'; t.textContent = '맞는 그림을 눌러 보세요.'; w.insertAdjacentElement('afterend', t);
    w.addEventListener('click', function (e) { var x = e.target.closest('.mdl'); if (!x || x.dataset.m === 'o') return; t.style.display = 'none'; $$('.st', s).forEach(function (y) { y.classList.add('on'); }); });
  });
  /* 혼자 보는 사람에게 필요 없는 말: 활동지 번호, 태블릿 제출 안내 */
  $$('.scene .tag').forEach(function (t) { if (t.children.length === 0) t.textContent = t.textContent.replace(/\s*\(활동지[^)]*\)/, ''); });
  $$('#sc-end *').forEach(function (e) { if (!e.children.length && /나가기 질문/.test(e.textContent)) e.style.display = 'none'; });
  $$('.scene .pickhint').forEach(function (e) { e.textContent = e.textContent.replace('왼쪽에서 하나 골라', '하나 골라'); });   /* 세로 화면에서는 고르는 단추가 위에 있다 */
  /* 옆으로 긴 그림: 세로 화면에서는 나눠서 위아래로 모두 보여 준다 */
  Object.keys(C.split || {}).forEach(function (id) {
    var src = d.getElementById(id); if (!src) return;
    var box = d.createElement('div'), sc = src.closest('.scene'), full = C.split[id].w, vec = src.tagName.toLowerCase() === 'svg', seen = ''; box.className = 'jb-split';
    var parts = C.split[id].parts.map(function (q) {
      var f = d.createElement('figure'), t = d.createElement('figcaption'), c = vec ? d.createElementNS('http://www.w3.org/2000/svg', 'svg') : d.createElement('canvas');
      if (vec) c.setAttribute('viewBox', q[0] + ' ' + (q[4] || 0) + ' ' + q[1] + ' ' + (q[5] || 400)); c.style.width = q[6] || '100%';
      if (q[2]) { t.textContent = q[2]; t.style.color = q[3]; f.appendChild(t); } f.appendChild(c); box.appendChild(f);
      if (C.split[id].tap) { c.style.touchAction = 'manipulation'; c.addEventListener('click', function (e) {   /* 나눈 그림을 눌러도 원래 그림이 눌린 것처럼 */
        var b = c.getBoundingClientRect(), H = full * src.height / src.width, x = q[0] + (e.clientX - b.left) * q[1] / b.width, y = (q[4] || 0) + (e.clientY - b.top) * (q[5] || H) / b.height;
        src.getBoundingClientRect = function () { return { left: 0, top: 0, right: full, bottom: H, width: full, height: H, x: 0, y: 0 }; };
        src.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: y })); delete src.getBoundingClientRect;
      }); }
      return [c, q];
    });
    var host = src.closest('.jb-pan') || src; host.insertAdjacentElement('afterend', box); host.classList.add('jb-whole');
    (function copy() {
      if (port && sc.classList.contains('active') && vec) { var h = src.innerHTML; if (h !== seen) { seen = h; parts.forEach(function (a) { a[0].innerHTML = h; }); } }
      else if (port && sc.classList.contains('active') && src.width) parts.forEach(function (a) {
        var c = a[0], q = a[1], u = src.width / full, w = Math.round(q[1] * u), y = Math.round((q[4] || 0) * u), h = q[5] ? Math.round(q[5] * u) : src.height, k = c.getContext('2d');
        if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
        k.clearRect(0, 0, w, h); k.drawImage(src, Math.round(q[0] * u), y, w, h, 0, 0, w, h);
      });
      requestAnimationFrame(copy);
    })();
  });
  function layout() {
    var p = innerWidth < 760 && innerHeight > innerWidth, side = !p && innerHeight < 480;
    d.documentElement.classList.toggle('jb-side', side);
    wrap.style.bottom = side ? '0px' : bar.offsetHeight + 'px'; var hm = $('#jb-home'), top = hm && !side && innerWidth < 1000; d.documentElement.classList.toggle('jb-top1', !!top); wrap.style.top = top ? '46px' : '0px';
    wrap.style.right = side ? bar.offsetWidth + 'px' : '0px';
    if (p !== port) {
      port = p; d.documentElement.classList.toggle('jb-port', p);
      big.forEach(function (e) {
        if (!e.hasAttribute('data-fs')) e.setAttribute('data-fs', e.style.fontSize);
        var v = parseFloat(e.getAttribute('data-fs'));
        e.style.fontSize = p ? Math.max(29, Math.min(42, v)) + 'px' : e.getAttribute('data-fs');
      });
    }
    if (!p) { stage.style.marginBottom = stage.style.marginRight = ''; window.dispatchEvent(new Event('jb-fit')); return; }
    var k = wrap.clientWidth / VW;
    stage.style.setProperty('--k', k);
    stage.style.marginBottom = -(1 - k) * stage.offsetHeight + 'px'; stage.style.marginRight = -(1 - k) * VW + 'px';
  }
  var busy = false;
  function relayout() { if (busy) return; busy = true; layout(); window.dispatchEvent(new Event('resize')); layout(); busy = false; }
  addEventListener('resize', function () { if (!busy) { busy = true; layout(); busy = false; requestAnimationFrame(relayout); } });
  if (window.ResizeObserver) new ResizeObserver(function () { if (port) layout(); }).observe(stage);

  function go(id, full) {
    var i = ids.indexOf(id); if (i < 0) return;
    L.show(i, full ? 99 : 0, true); wrap.scrollTop = 0; relayout();
  }
  function setBar(html) { bar.innerHTML = html; relayout(); }

  /* ---------- ① 시뮬 ---------- */
  var tried = false;
  function sim() {
    ov.hidden = true; st.at = null; go(C.sim, false);
    var back = st.list && st.pos > 0 ? '<button type="button" class="jb-t" data-a="resume">이어서 보기 ' + (st.pos + 1) + '/' + st.list.length + '</button>' : '';
    setBar('<div class="jb-say"><img src="/parkticle/go.webp" alt="" width="52" height="52"><p>' + esc(tried ? C.after : C.say) + '</p></div><div class="jb-r"><button type="button" class="jb-b' + (tried ? ' on' : '') + '" data-a="quiz">나 제대로 알고 있나? <b>OX ' + qs.length + '문제</b></button>' + back + '</div>');
  }
  var sc = d.getElementById(C.sim);
  sc.addEventListener('pointerup', function (e) { if (!tried && e.target.closest('canvas,svg,input,button,.btn,.jb-stack') && ov.hidden && !st.at) { tried = true; setTimeout(function () { if (ov.hidden && !st.at) { $('.jb-say p', bar).textContent = C.after; $('.jb-b', bar).classList.add('on'); relayout(); } }, 1600); } });

  /* ---------- ② ④ OX ---------- */
  var CLASSIC = '<a class="jb-t jb-f" href="' + FULL + '">원래 수업 화면으로 보기</a>';
  var ans, n, post;
  function quiz(isPost) { post = isPost; ans = []; n = 0; draw(); }
  function card(h) { ov.innerHTML = '<div class="jb-c">' + h + '</div>'; ov.hidden = false; ov.scrollTop = 0; var f = $('[data-f]', ov); if (f) f.focus({ preventScroll: true }); }
  function draw() {
    card('<div class="jb-top"><button type="button" class="jb-x" data-a="' + (n ? 'backq' : post ? 'lastscene' : 'sim') + '">← ' + (n ? '앞 문제' : post ? '수업으로' : '실험으로') + '</button><span>' + (post ? '다시 풀기 ' : '') + (n + 1) + ' / ' + qs.length + '</span></div>' +
      '<h2 tabindex="-1" data-f>' + esc(qs[n]) + '</h2><p class="jb-s">맞으면 O, 틀리면 X를 눌러 보세요.</p><div class="jb-ox"><button type="button" data-o="O" aria-label="O, 맞다">O</button><button type="button" data-o="X" aria-label="X, 틀리다">X</button></div>');
  }
  function list(a) { return '<ul class="jb-l">' + qs.map(function (q, i) { var ok = a[i] === as[i]; return '<li class="' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '맞음' : '다시') + '</b><span>' + esc(q) + (post || ok ? ' <i>정답 ' + as[i] + '</i>' : '') + '</span></li>'; }).join('') + '</ul>'; }
  function wrongList(a) { var o = []; qs.forEach(function (q, i) { if (a[i] !== as[i]) (C.map[i + 1] || []).forEach(function (s) { if (o.indexOf(s) < 0 && ids.indexOf(s) >= 0) o.push(s); }); }); return ALL.filter(function (s) { return o.indexOf(s) >= 0; }); }
  function result() {
    var g = good(ans), t = qs.length;
    if (!post) {
      st.pre = ans.slice(); save();
      var w = wrongList(ans);
      card('<p class="jb-n">' + t + '개 중 <b>' + g + '개</b></p><h2 tabindex="-1" data-f>' + (g === t ? '다 맞았어요! 왜 그런지도 설명할 수 있나요?' : '왜 그런지 확인해 볼까요?') + '</h2>' + list(ans) +
        (w.length ? '<button type="button" class="jb-b on" data-a="wrong">틀린 것만 확인하기 <b>' + w.length + '장면</b></button>' : '') +
        '<button type="button" class="jb-b' + (w.length ? '' : ' on') + '" data-a="all">처음부터 제대로 보기 <b>' + ALL.length + '장면</b></button><button type="button" class="jb-t" data-a="sim">실험 더 해 보기</button>' + CLASSIC);
    } else {
      var b = good(st.pre); st.post = ans.slice(); st.pos = 0; st.list = null; save();
      card((st.pre ? '<div class="jb-cmp"><p>처음<b>' + b + '개</b></p><p class="now">지금<b>' + g + '개</b></p></div>' : '<p class="jb-n">' + t + '개 중 <b>' + g + '개</b></p>') +
        '<h2 tabindex="-1" data-f>' + (g === t ? '이제 제대로 아는 거예요!' : g > b ? '처음보다 더 알게 됐어요!' : '헷갈리는 것만 한 번 더 볼까요?') + '</h2>' + list(ans) +
        (g < t ? '<button type="button" class="jb-b on" data-a="wrong2">틀린 것만 다시 보기</button>' : '') +
        '<a class="jb-b' + (g < t ? '' : ' on') + '" href="' + C.next.href + '"><span>다음 궁금증</span><b>' + esc(C.next.q) + '</b></a>' +
        (g < t || (st.mode === 'wrong') ? '<button type="button" class="jb-b" data-a="all">처음부터 제대로 보기 <b>' + ALL.length + '장면</b></button>' : '') + '<button type="button" class="jb-t" data-a="sim">실험으로 돌아가기</button>' + CLASSIC);
    }
  }

  /* ---------- ③ 수업 ---------- */
  function lesson(l, pos, mode) { st.list = l; st.pos = pos || 0; if (mode) st.mode = mode; st.at = 1; save(); ov.hidden = true; step(); }
  function step() {
    var last = st.pos >= st.list.length - 1, id = st.list[st.pos];
    var pk = $('.jb-grid', d.getElementById(id)); go(id, !pk); if (pk) { pk.nextElementSibling.style.display = ''; $$('.st', d.getElementById(id)).forEach(function (y) { y.classList.remove('on'); }); }
    setBar('<div class="jb-p" role="progressbar" aria-valuemin="1" aria-valuemax="' + st.list.length + '" aria-valuenow="' + (st.pos + 1) + '" aria-label="수업 진행"><i style="width:' + (st.pos + 1) / st.list.length * 100 + '%"></i></div><div class="jb-r"><button type="button" class="jb-t" data-a="prev">' + (st.pos ? '이전' : '실험으로') + '</button><span class="jb-k">' + (st.pos + 1) + ' / ' + st.list.length + '</span><button type="button" class="jb-b on" data-a="next">' + (last ? 'OX 다시 풀기' : '다음') + '</button></div>');
  }
  function next() { if (st.pos >= st.list.length - 1) { quiz(true); return; } st.pos++; save(); step(); }
  function prev() { if (!st.pos) { sim(); return; } st.pos--; save(); step(); }

  var A = {
    sim: sim, quiz: function () { quiz(false); }, next: next, prev: prev,
    backq: function () { n--; ans.pop(); draw(); }, lastscene: function () { ov.hidden = true; },
    wrong: function () { lesson(wrongList(ans), 0, 'wrong'); }, wrong2: function () { lesson(wrongList(ans), 0); }, all: function () { lesson(ALL, 0, 'all'); },
    resume: function () { st.at = 1; step(); }
  };
  function act(e) {
    var o = e.target.closest('[data-o]');
    if (o) { ans.push(o.dataset.o); n++; if (n < qs.length) draw(); else result(); return; }
    var b = e.target.closest('[data-a]'); if (b) A[b.dataset.a]();
  }
  bar.addEventListener('click', act); ov.addEventListener('click', act);
  ['click', 'pointerdown', 'touchstart', 'touchend'].forEach(function (t) { [bar, ov].forEach(function (x) { x.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); }); });

  /* 보기를 직접 누르는 문제: 수업에서는 태블릿으로 답하던 것 */
  $$('.scene .opt').forEach(function (o) { o.tabIndex = 0; o.setAttribute('role', 'button'); });
  function pick(o) {
    var s = o.closest('.scene'); if (s.classList.contains('show-ans')) return;
    $$('.opt', s).forEach(function (x) { x.classList.remove('jb-no'); });
    if (!$('.mark', o)) o.classList.add('jb-no');
    var b = $('.ansbtn', s); if (b) b.click();
    if (port) setTimeout(function () { var q = $('.card.qa', s); if (q) q.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 250);
  }
  /* 카드를 고르면 아래에 나오는 그림이 다 보이게 */
  wrap.addEventListener('click', function (e) {
    var o = port && e.target.closest('.pick'), g = o && o.closest('.scene>.abs'), c = g && g.nextElementSibling;
    if (c && c.querySelector('canvas')) setTimeout(function () { c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60);
  });
  /* 화면 절반 눌러 넘기기·쓸어 넘기기·방향키는 길 안내 단추로 모은다 */
  wrap.addEventListener('click', function (e) {
    var o = e.target.closest('.opt'); if (o) { e.stopPropagation(); pick(o); return; }
    if (!e.target.closest('button,a,input,.btn,.mdl,.pick,.rvc,[onclick]')) e.stopPropagation();
  }, true);
  ['touchstart', 'touchend', 'touchmove'].forEach(function (t) { wrap.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
  addEventListener('keydown', function (e) {
    var t = e.target;
    if (ov.hidden && t.classList && t.classList.contains('opt') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopImmediatePropagation(); pick(t); return; }
    if (/^(INPUT|TEXTAREA)$/.test(t.tagName)) return;
    if (!ov.hidden) { if (/^[oxOX]$/.test(e.key) && $('.jb-ox', ov)) $('[data-o="' + e.key.toUpperCase() + '"]', ov).click(); e.stopImmediatePropagation(); return; }
    if (st.at && e.key === 'ArrowRight') next(); else if (st.at && e.key === 'ArrowLeft') prev();
    if (e.key !== 'Tab') e.stopImmediatePropagation();
  }, true);
  wrap.addEventListener('contextmenu', function (e) { e.preventDefault(); e.stopPropagation(); }, true);
  $$('.scene .gm').forEach(function (g) { var t = d.createElement('p'); t.className = 'jb-turn'; t.textContent = '휴대폰을 가로로 돌리면 더 크게 할 수 있어요.'; g.parentNode.insertBefore(t, g.nextSibling); });
  var hb = d.createElement('a'); hb.id = 'jb-home'; hb.textContent = '← 수업 목록'; hb.href = '/lessons'; d.body.appendChild(hb);
  sim();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(relayout);
  addEventListener('load', relayout);
  window.JV_GO_TEST = { st: st, all: ALL, as: as };
})();
