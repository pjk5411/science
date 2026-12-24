# 16차시 · 양자 암호: 도청하면 들킬까? · jaeverse 과학 박재국  (build_quantum.py 가 불러 씀)
CAPS['16'] = {'a': '기준 고르기 → 보내기', 'b': '도청자 켜고 끄기 → 보내기', 'c': '두 경우 모두', 'd': '두 경우 모두'}
WHY = {'a': '15차시의 궁금증: 어디에 쓸 수 있을까? 먼저 광자로 비트를 보내 봐요.',
       'b': '누가 몰래 재면 티가 날까?',
       'c': '왜 하필 약 25%일까?',
       'd': '얽힌 쌍으로는 어떻게 확인할까?'}

# 확인 문제 한 쪽 (학생 기기로 보내는 문제는 quantum/quantum-16.items.js)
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
<section class="scene s-black" id="sc-cover" data-title="표지 · 16차시 양자 암호">
  <canvas id="coverCv" class="abs" style="left:0;top:0;width:1920px;height:1080px"></canvas>
  <div class="abs" style="left:120px;top:150px;width:1000px;text-shadow:0 4px 24px rgba(0,0,0,.85)">
    <div class="mid mute">양자역학 · 16차시 양자 암호</div>
    <div style="font-size:120px;font-weight:700;letter-spacing:-.03em;line-height:1.14;margin-top:30px">몰래 재면<br>들킬까?</div>
  </div>
  <div class="abs card" style="left:120px;top:760px;width:1680px;padding:28px 48px;background:rgba(18,18,20,.84)">
    <div class="mid mute">생각 열기</div>
    <div class="big" style="margin-top:8px;font-size:50px;color:#FFD60A">광자에 비밀을 실어 보냈는데, 누가 중간에서 몰래 재면 알 수 있을까?</div>
  </div>
  {COPY}
  <div class="script">15차시에서 얽힘은 실제 실험으로 확인됐어요. 그럼 이 성질은 어디에 쓸 수 있을까요? 오늘은 광자를 재면 상태가 바뀐다는 11차시의 성질을, 비밀을 지키는 데 어떻게 쓰는지 알아봐요. 이 장은 원리만 다루고, 실제 암호 장치는 훨씬 복잡해요.</div>
</section>''' + lab('a', '광자로 비트 보내기', '광자로 0과 1을 보내 봐요',
    ['언제나 같은 결과가 나온다', '기준이 같을 때만 언제나 같다', '언제나 반반이다'],
    [('run', '광자 8개 보내기')],
    '<b>같은 기준</b>으로 보내고 재면 결과가 같아요. <b>다른 기준</b>이면 결과는 반반이라 알 수 없어요.',
    '기준 ＋는 0°(세로)와 90°(가로) 광자, 기준 ×는 45°와 135° 광자를 써요. 같은 기준으로 재면 11차시에서처럼 정해진 결과가 나와요. 다른 기준으로 재면 광자는 판 방향에서 45° 어긋나 있으니 통과할지는 반반이에요. 컴퓨터 모의실험이에요.',
    '화면의 A·B 상자를 눌러 기준을 바꾸고 광자를 보내요. 같은 기준과 다른 기준을 모두 해 보게 해요. 결과는 광자를 보낸 뒤에만 나타나고 아래에 쌓여요.',
    tip='같은 기준으로 재면 보낸 비트를 그대로 받아요. 기준이 다르면 반반이에요.'
  ) + lab('b', '도청자가 끼면', '누가 중간에서 몰래 재면?',
    ['달라진 결과는 나오지 않는다', '가끔 달라진 결과가 나온다', '언제나 달라진다'],
    [('run', '광자 16개 보내기')],
    '도청자가 끼면 같은 기준으로 받았는데도 <b>달라진 결과</b>가 섞여요. 광자를 재면 상태가 바뀌기 때문이에요.',
    '도청자는 A가 쓰는 기준을 몰라서 기준을 아무거나 골라 재고, 그 결과대로 다시 보내요. 기준이 틀리면 광자의 상태가 바뀌어서 B가 같은 기준으로 받아도 결과가 달라질 수 있어요. 사람이 봐서 바뀌는 게 아니라, 재는 일이 상태를 바꾸는 거예요. 컴퓨터 모의실험이에요.',
    '도청자 단추를 켜고 끄며 두 경우를 모두 해 보게 해요. 도청자의 기준은 광자를 보낸 뒤에만 보이고, 두 경우의 기록이 아래에 쌓여요.',
    tip='도청자가 중간에서 재면 광자의 상태가 바뀌어서 B의 결과가 달라질 수 있어요.'
  ) + lab('c', '왜 약 25%?', '왜 약 4분의 1이 달라질까?',
    ['0%', '약 25%', '약 50%'],
    [('good', '도청자가 맞는 기준'), ('bad', '도청자가 틀린 기준')],
    '도청자가 기준을 맞히면 <b>티가 안 나고</b>, 틀리면 <b>절반</b>이 달라져요. 맞을 확률이 ½이라 전체는 <b>약 ¼</b>이에요.',
    '도청자가 A와 같은 기준을 고를 확률은 ½이고, 이때는 아무것도 바뀌지 않아요. 다른 기준을 고를 확률도 ½인데, 이때는 B가 받은 결과가 반반으로 갈려요. 그래서 달라질 확률은 ½×0 + ½×½ = ¼예요. 모의실험은 매번 조금씩 달라요.<details><summary>수식 보기 (고등학생·교사·심화)</summary>오류율 Q = P(틀린 기준)·P(결과 달라짐 | 틀린 기준) = ½·½ = ¼. 광자를 하나씩 따지면 0 또는 1이고, 많이 모으면 ¼에 가까워져요.</details>',
    '두 단추를 모두 눌러 광자 40개씩 보내게 해요. 칸이 하나씩 켜지며 달라진 것이 빨간 칸으로 나와요. 두 경우를 다 보면 계산식이 나타나요.',
    tip='도청자가 다른 기준을 고를 확률 ½에, 그때 B가 달라질 확률 ½을 곱하면 ¼이에요.'
  ) + lab('d', '얽힘으로 확인', '얽힌 쌍으로 도청을 알아낼 수 있을까?',
    ['도청해도 점수는 85%로 그대로다', '점수가 75% 아래로 내려간다', '점수가 100%가 된다'],
    [('clean', '도청 없이 재기'), ('eve', '도청자 끼면 재기')],
    '도청자가 광자를 재면 얽힘이 끊겨서 점수가 <b>75% 아래</b>로 내려가요. 이 모의에서는 약 68%예요.',
    '14차시에서 얽힌 쌍은 75%를 넘어 약 85%가 나왔어요. 도청자가 한 광자를 재고 다시 보내면 두 광자는 더 이상 얽혀 있지 않고, 미리 정해진 답안지처럼 행동해요. 그러면 75%를 넘을 수 없어요. 그래서 점수가 내려가면 누가 끼었다고 의심할 수 있어요. 실제 장치는 잡음과 손실도 있어서 훨씬 조심스럽게 따져요. 컴퓨터 모의실험이에요.',
    '14차시의 점수 재기를 두 경우로 해 보게 해요. 쌍을 많이 모아 평균을 내요. 두 경우를 모두 해야 비교 설명이 나타나요.',
    tip='얽힌 쌍은 점수가 약 85%인데, 도청자가 끼면 75% 아래로 내려가요. (컴퓨터 모의)'
  ) + qq('qq1', 'q-same', '같은 기준인데 다르게', '같은 기준인데 B의 결과가 달라졌다면?',
    ['① 도청자가 광자를 재서 상태를 바꿨을 수 있다.', '② 광자가 빛보다 빠르게 신호를 보냈다.', '③ 반드시 도청자 때문이다.', '④ A가 몰래 마음을 바꿨다.'], 0,
    '재는 일은 광자의 상태를 바꿔요. <span class="acc">도청자가 있었을 수 있어요.</span> 다만 장치 잡음도 비슷한 결과를 내서 「반드시」라고는 할 수 없어요.',
    '같은 기준으로 보내고 받았는데 B의 결과가 A와 달랐어요. 왜일까요? 광자를 재면 상태가 바뀐다는 걸 떠올려요. (정답 단계) 1번이에요. 도청자가 있었을 수 있어요. 하지만 잡음도 원인이 될 수 있어서 반드시 도청이라고는 말할 수 없어요.'
  ) + qq('qq2', 'q-rate', '달라지는 비율', '도청자가 기준을 아무거나 골라 재면 몇 %가 달라질까?',
    ['① 0%', '② 약 25%', '③ 약 50%', '④ 약 75%'], 1,
    '기준을 맞힐 확률 ½일 때는 변화가 없고, 틀릴 확률 ½일 때는 절반이 달라져요. <span class="acc">½×½ = ¼, 약 25%</span>예요.',
    '도청자가 기준을 아무거나 골라 재고 다시 보내요. B가 같은 기준으로 받으면 몇 퍼센트가 달라질까요? (정답 단계) 2번, 약 25%예요. 맞는 기준이면 0, 틀린 기준이면 반반이라 ¼이에요.'
  ) + qq('qq3', 'q-ent', '얽힌 쌍으로 확인', '얽힌 쌍으로 14차시의 점수를 재는데 도청자가 끼면?',
    ['① 점수는 85%로 그대로다.', '② 점수가 75% 아래로 내려갈 수 있다.', '③ 점수가 100%가 된다.', '④ 도청자가 점수를 알려 준다.'], 1,
    '도청자가 재면 얽힘이 끊겨서 답안지처럼 행동해요. 그래서 <span class="acc">75% 아래로 내려가요.</span> 이 모의에서는 약 68%였어요.',
    '얽힌 쌍의 점수는 도청자가 없을 때 약 85%였어요. 도청자가 한 광자를 재고 다시 보내면 어떻게 될까요? (정답 단계) 2번이에요. 얽힘이 끊겨서 75%를 넘을 수 없어요. 점수가 내려가면 도청을 의심할 수 있어요.',
    last=True
  )
SCENES += f'''
<section class="scene s-black" id="sc-end" data-title="정리 · 16차시">
  <div class="head"><div class="tag">정리</div><h1>오늘 배운 것</h1></div>
  <div class="abs" style="left:660px;top:122px;width:1200px;font-size:36px;line-height:1.4;font-weight:700;color:#FFD60A">몰래 재면 흔적이 남아요!</div>
  <div class="abs" style="left:120px;top:220px;width:1680px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px">{card(1,'흔적이 남아요','기준을 몰라 재면<br>약 4분의 1이 달라져요')}{card(2,'얽힘으로도 확인','도청자가 끼면 점수가<br>75% 아래로 내려가요')}{card(3,'조심할 점','잡음과 도청을<br>구별해야 해요')}</div>
  <div class="abs card st" data-s="4" style="left:120px;top:850px;width:1470px;padding:22px 40px">
    <div class="mute mid">다음 시간 궁금증</div>
    <div class="big" style="margin-top:6px;font-size:40px;color:#FFD60A">재는 순간 광자의 상태는 정확히 어떻게 될까?</div>
  </div>
  {COPY}
  <div class="script">광자를 재면 상태가 바뀌어서, 기준을 모르고 몰래 재면 흔적이 남아요. 그 흔적이 같은 기준으로 받은 결과의 약 4분의 1이에요. 얽힌 쌍으로도 확인할 수 있는데, 도청자가 재면 얽힘이 끊겨서 14차시의 점수가 75% 아래로 내려가요. 다만 실제 장치에서는 잡음과 도청을 구별해야 해요. 이 장은 원리만 다뤘어요.</div>
</section>
'''
