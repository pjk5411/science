# 8장 · 재면 어떻게 될까? 그리고 왜 큰 물체는 안 그럴까? · jaeverse 과학 박재국  (build_quantum.py 가 불러 씀)
CAPS['8'] = {'a': '판 끌어 넣기 → 방향 돌리기 → 보내기', 'b': '판 장수 고르기', 'c': '알갱이 끌어 놓기 → 보내기', 'd': '물체 고르기'}
WHY = {'a': '7장의 궁금증: 재는 순간 상태는 어떻게 될까? 판 두 장 사이를 열어 봐요.',
       'b': '같은 90°를 나눠 바꾸면 어떨까?',
       'c': '왜 흔적이 남으면 무늬가 사라질까?',
       'd': '그럼 왜 큰 물체에서는 중첩이 안 보일까?'}

# 확인 문제 한 쪽 (학생 기기로 보내는 문제는 quantum/quantum-7.items.js)
def qq(sid, push, short, h1, opts, a, expl, script, last=False):
    rows = ''.join(f'<div class="opt">{t}' + ('<span class="hl qa"></span><span class="mark qa">정답</span>' if i == a else '') +
                   f'<span class="lv" style="position:absolute;right:{150 if i == a else 40}px;top:0;font-size:28px;color:var(--mute)" data-i="{i}"></span></div>'
                   for i, t in enumerate(opts))
    return f'''
<section class="scene s-dark qq" id="sc-{sid}" data-title="3 · 확인 문제 · {short}" data-sec="3" data-push="{push}"{' data-qcheck' if last else ''}>
  <div class="head"><div class="tag">확인 문제 · @@N@@/{TOTAL}</div><h1>{h1}</h1></div>
  <canvas class="abs qpic" style="left:120px;top:250px"></canvas>
  <div class="abs" style="left:800px;top:250px;width:1000px;display:grid;gap:16px">{rows}</div>
  <div class="abs card qa" style="transition-delay:.4s;left:120px;top:836px;width:1440px;padding:20px 36px"><div style="font-size:28px;line-height:1.5">{expl}</div></div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  {COPY}
  <div class="script">{script}</div>
</section>'''

SCENES = f'''
<section class="scene s-black" id="sc-cover" data-title="표지 · 8장 재면 어떻게 될까?">
  <canvas id="coverCv" class="abs" style="left:0;top:0;width:1920px;height:1080px"></canvas>
  <div class="abs" style="left:120px;top:150px;width:1000px;text-shadow:0 4px 24px rgba(0,0,0,.85)">
    <div class="mid mute">양자역학 · 8장 측정</div>
    <div style="font-size:120px;font-weight:700;letter-spacing:-.03em;line-height:1.14;margin-top:30px">재면<br>어떻게 될까?</div>
  </div>
  <div class="abs card" style="left:120px;top:760px;width:1680px;padding:28px 48px;background:rgba(18,18,20,.84)">
    <div class="mid mute">생각 열기</div>
    <div class="big" style="margin-top:8px;font-size:50px;color:#FFD60A">세로 판과 가로 판 사이에 판을 하나 더 끼우면 빛이 달라질까?</div>
  </div>
  {COPY}
  <div class="script">7장 끝에서 이런 궁금증이 남았어요. 광자를 재는 순간 상태는 정확히 어떻게 될까요? 오늘은 편광판 사이에 판을 하나 더 끼워서 알아봐요. 그리고 왜 큰 물체에서는 이런 이상한 성질이 보이지 않는지도 알아봐요. 모든 결과는 컴퓨터 모의실험이에요.</div>
</section>''' + lab('a', '판 사이에 한 장 끼우기', '세로 판과 가로 판 사이에 판을 끼워 봐요',
    ['판을 끼워도 계속 하나도 못 지나간다', '판을 끼우면 지나가는 광자가 생긴다', '판을 끼우면 모두 지나간다'],
    [('run', '광자 40개 보내기')],
    '가운데 판이 광자를 재고, 지나간 광자의 상태를 <b>판의 방향</b>으로 바꿔요. 그래서 가로 판을 지날 확률이 생겨요.',
    '세로로 선 광자는 가로 판을 지나지 못해요. 그런데 사이에 45° 판을 끼우면 지나가는 광자가 생겨요. 가운데 판을 지난 광자는 45° 상태가 되어서, 가로 판 앞에서 다시 확률이 생기기 때문이에요. 판은 빛을 재는 장치이고, 재는 일이 상태를 바꿔요. 컴퓨터 모의실험이에요.<details><summary>수식 보기 (고등학생·교사·심화)</summary>세로 → θ 판 → 가로를 모두 지날 확률은 cos²θ × cos²(90° − θ) = (sin 2θ)² ÷ 4예요. θ = 45°에서 가장 커서 1/4이에요. 판이 없으면 cos²90° = 0이에요.</details>',
    '먼저 가운데 판 없이 보내고, 그다음 판을 끌어 가운데에 끼워 방향을 돌려 보내게 해요. 결과는 광자를 보낸 뒤에만 나타나고 아래에 쌓여요.'
  ) + lab('b', '판을 여러 장으로', '같은 90°를 판 여러 장으로 나누면?',
    ['판이 많을수록 더 적게 지나간다', '판이 많을수록 더 많이 지나간다', '판 수와 상관없이 똑같다'],
    [('n1', '판 1장'), ('n2', '판 2장'), ('n3', '판 3장'), ('n6', '판 6장')],
    '세로를 가로로 바꿀 때 판을 더 <b>잘게 나눌수록</b> 더 많은 광자가 지나가요. 한 번에 바뀌는 각도가 작을수록 덜 잃기 때문이에요.',
    '판이 한 장이면 0°에서 90°로 한 번에 바뀌어서 지나갈 수 없어요. 판이 2장이면 45°씩, 6장이면 15°씩 바뀌어요. 한 번에 바뀌는 각도가 작을수록 판 하나를 지날 확률이 높아서 끝까지 지나는 광자가 늘어요. 컴퓨터 모의실험이에요.<details><summary>수식 보기 (고등학생·교사·심화)</summary>판 n장이면 (cos²(90°/n))ⁿ이에요. n = 2는 1/4, n = 3은 약 0.42, n = 6은 약 0.66이고, n이 커질수록 1에 가까워져요.</details>',
    '네 가지 장수를 모두 눌러 보게 해요. 결과는 누른 뒤에 막대로 나타나고 아래에 쌓여서 마지막에 비교해요.'
  ) + lab('c', '흔적과 무늬', '흔적이 남으면 무늬는 어떻게 될까?',
    ['흔적이 남아도 무늬는 그대로다', '흔적이 남을수록 무늬가 흐려진다', '흔적이 남으면 무늬가 더 선명해진다'],
    [('run', '광자 700개 보내기')],
    '지나가는 광자의 길을 알아낼 <b>흔적</b>이 남을수록 간섭무늬가 흐려져요. 이렇게 흔적 때문에 무늬가 사라지는 현상을 <b>결어긋남</b>이라고 한다.',
    '두 틈을 지나는 광자는 두 길이 더해져서 무늬를 만들어요. 그런데 알갱이가 부딪히며 어느 틈으로 갔는지 알아낼 흔적이 남으면 두 길이 더해지지 못해서 무늬가 흐려져요. 사람이 봐서 바뀌는 것이 아니라, 길을 알아낼 흔적이 남았기 때문이에요. 이렇게 주위와 얽혀 흔적이 남아 무늬가 사라지는 현상을 결어긋남이라고 한다. 컴퓨터 모의실험이에요.<details><summary>수식 보기 (고등학생·교사·심화)</summary>무늬 선명도 V는 알갱이 하나가 남기는 흔적의 겹침 정도 r를 곱해 가요. 이 모의에서는 r = 0.6이라 알갱이 n개면 V = 0.6ⁿ이에요.</details>',
    '먼저 알갱이 없이 보내고, 그다음 알갱이를 틈 곁 점선 상자 안으로 끌어다 놓고 보내게 해요. 3개 넘게 놓은 경우까지 비교해요. 결과는 보낸 뒤에만 나타나고 아래에 쌓여요.'
  ) + lab('d', '큰 물체는?', '큰 물체에서는 왜 중첩이 안 보일까?',
    ['크기와 상관없이 똑같이 흐려진다', '클수록 훨씬 빨리 흐려진다', '클수록 더 오래 남는다'],
    [('o0', '광자'), ('o1', '먼지'), ('o2', '모래알'), ('o3', '공')],
    '큰 물체일수록 주위 알갱이와 부딪히는 수가 많아서 흔적이 <b>훨씬 빨리</b> 쌓여요. 그래서 일상의 큰 물체에서는 중첩이 보이지 않아요.',
    '광자는 주위와 거의 부딪히지 않아서 무늬가 오래 남아요. 먼지, 모래알, 공으로 커질수록 부딪히는 알갱이가 늘어서 흔적이 빨리 쌓이고 무늬가 순식간에 사라져요. 그래서 큰 물체는 중첩이 없어서가 아니라, 흔적이 너무 빨리 쌓여서 우리가 볼 수 없어요. 시간 비율은 모양을 보이려는 모의 값이에요. 컴퓨터 모의실험이에요.',
    '네 물체를 모두 눌러 곡선을 모아 비교하게 해요. 곡선은 누른 뒤에 그려져요. 시간 비율은 실제 값이 아니라 모양을 보이려는 값이라고 밝혀요.'
  ) + qq('qq1', 'q-mid', '가운데 판', '45° 판을 끼우면 왜 빛이 지나갈까?',
    ['① 판이 광자를 재면서 상태를 판 방향으로 바꾸기 때문이다.', '② 판이 빛을 더 밝게 만들기 때문이다.', '③ 광자가 판을 피해서 돌아가기 때문이다.', '④ 두 판 사이가 가까워져서 빛이 새기 때문이다.'], 0,
    '판은 광자를 재요. <span class="acc">지나간 광자는 판의 방향 상태가 되어서</span> 다음 판을 지날 확률이 생겨요.',
    '세로 판과 가로 판 사이에 45° 판을 끼우면 빛이 지나가요. 왜일까요? 판이 광자를 재면 상태가 바뀐다는 걸 떠올려요. (정답 단계) 1번이에요. 가운데 판을 지난 광자는 45° 상태가 되고, 가로 판 앞에서 다시 지날 확률이 생겨요.'
  ) + qq('qq2', 'q-split', '판 나누기', '같은 90°를 판 6장으로 나누면?',
    ['① 한 장일 때처럼 거의 지나가지 못한다.', '② 한 장일 때보다 훨씬 많이 지나간다.', '③ 모두 지나가서 100%가 된다.', '④ 판이 많을수록 더 적게 지나간다.'], 1,
    '한 번에 바뀌는 각도가 15°로 작아져서 <span class="acc">훨씬 많이 지나가요.</span> 이 모의에서는 약 3분의 2였어요.',
    '세로를 가로로 바꾸는데 판을 한 장 쓰면 하나도 지나가지 못해요. 6장으로 나누면 어떻게 될까요? (정답 단계) 2번이에요. 15°씩 조금씩 바꾸면 훨씬 많이 지나가요. 100%는 아니고 약 3분의 2예요.'
  ) + qq('qq3', 'q-trace', '무늬가 사라지는 이유', '길 흔적이 남으면 간섭무늬는 왜 흐려질까?',
    ['① 사람이 보고 있어서 광자가 마음을 바꾸기 때문이다.', '② 길을 알아낼 흔적이 남아 두 길이 더해지지 못한다.', '③ 광자가 모두 사라지기 때문이다.', '④ 스크린이 고장 나기 때문이다.'], 1,
    '사람이 봐서가 아니에요. <span class="acc">길을 알아낼 흔적이 남았기 때문</span>이에요.',
    '알갱이가 부딪히며 어느 틈으로 갔는지 흔적이 남으면 간섭무늬가 흐려져요. 왜일까요? 사람이 봐서일까요? (정답 단계) 2번이에요. 사람이 봐서가 아니라 길을 알아낼 흔적이 남아서, 두 길이 더해지지 못하기 때문이에요.',
    last=True
  )
SCENES += f'''
<section class="scene s-black" id="sc-end" data-title="정리 · 8장">
  <div class="head"><div class="tag">정리</div><h1>오늘 배운 것</h1></div>
  <div class="abs" style="left:660px;top:122px;width:1200px;font-size:36px;line-height:1.4;font-weight:700;color:#FFD60A">재면 상태가 바뀌고, 흔적이 남으면 무늬가 사라져요!</div>
  <div class="abs" style="left:120px;top:220px;width:1680px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px">{card(1,'재면 바뀌어요','지나간 광자는<br>판의 방향이 돼요')}{card(2,'흔적과 무늬','길 흔적이 남으면<br>간섭무늬가 사라져요')}{card(3,'열린 문제','재는 일이 정확히 무엇인지는<br>해석이 갈려요')}</div>
  <div class="abs card st" data-s="4" style="left:120px;top:850px;width:1470px;padding:22px 40px">
    <div class="mute mid">다음 시간 궁금증</div>
    <div class="big" style="margin-top:6px;font-size:40px;color:#FFD60A">재는 일이 정확히 무엇인지, 과학자들은 어떻게 생각할까?</div>
  </div>
  {COPY}
  <div class="script">판은 광자를 재는 장치예요. 재면 광자의 상태가 바뀌어서, 사이에 판을 끼우면 지나가는 광자가 생겨요. 그리고 길을 알아낼 흔적이 남으면 간섭무늬가 사라져요. 큰 물체는 흔적이 너무 빨리 쌓여서 중첩을 볼 수 없어요. 다만 재는 일이 정확히 무엇인지는 아직 해석이 갈리는 열린 문제예요.</div>
</section>
'''
