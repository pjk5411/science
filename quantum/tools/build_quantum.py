"""양자역학 1장 화면 만들기 · jaeverse 과학 박재국
사용: python3 quantum/tools/build_quantum.py <버전> [장 번호]
틀(장면 넘기기 · 타이머 · 화면 밖 UI)은 g1/heat/lesson1.html 에서 그대로 가져온다.
장면은 이 파일의 SCENES, 그림·시뮬레이션은 quantum/src/lesson1.js.
"""
import re, sys, json, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
V = sys.argv[1]
CH = sys.argv[2] if len(sys.argv) > 2 else '1'
CHNAME = {'1': '뜨거운 쇠는 왜 색이 변할까?', '2': '에너지를 덩어리로 주고받는다면?', '3': '원자는 왜 정해진 색만 낼까?', '4': '빛은 물결일까, 알갱이일까?', '5': '전자도 물결일까?', '6': '어느 틈으로 갔을까?', '7': '다음 점은 어디에 찍힐까?', '10': '빛과 편광', '11': '중첩', '12': '재면 어떻게 될까?', '13': '얽힘', '14': '벨 부등식', '15': '실제 실험', '16': '양자 암호'}[CH]
TOTAL = {'1': 19, '2': 18, '3': 16, '4': 13, '5': 12, '6': 11, '7': 12, '10': 13, '11': 16, '12': 7, '13': 13, '14': 14, '15': 11, '16': 7}[CH]
# 「② 눌러 보기」 옆 안내: 결과가 열리려면 무엇을 눌러야 하는지
CAPS = {'11': {'t1': '다섯 각도 기록', 'n1': '세 줄 모두', 'r1': '두 단계 모두'}, '1': {2: '50개까지 던져요', 3: '1개·2개 모두', 'w': '세 개 모두', 4: '1개·2개 모두', 5: '「아주 약하게」 점 5개', 6: '1000개까지', 'e': '세 개 모두', 7: '1000개까지', 8: '네 개 모두', 'b': '버튼 세 개 모두', 'p': '네 가지 모두', 'a': '전자 세 개 모두', '6a': '세 가지 모두', '6b': '5개 기록 + 비교', '8a': '세 가지 모두'},
        '10': {2: '세 개 모두', 3: '위아래·좌우 모두', 4: '하나 골라요', 5: '하나 골라요', 6: '손잡이로 90°까지', 's': '세 가지 모두', 7: '다섯 각도 모두', 8: '5번 이상', 9: '세 각도 모두', 10: '둘 다', '7a': '다섯 각도 기록', '8a': '1개·1000개 포함 4번', '9a': '펼치고 3번 보내요'}}
# 「왜 이 실험을 또 하지?」 를 화면 글자로 잇는 한 줄 (1장)
WHY = {'1': {2: '빛은 알갱이일까, 물결일까? 먼저 확실한 알갱이부터!',
             3: '구슬(알갱이)은 두 곳에 쌓였어요. 물결도 그럴까?',
             'w': '빛과 비교하기 전에, 방금 본 것의 이름을 알아 둬요.',
             4: '알갱이는 두 줄, 물결은 여러 줄. 그럼 빛은 어느 쪽?',
             5: '빛이 물결이라면, 아주 약하게 해도 흐린 줄무늬겠죠?',
             6: '이상해요! 물결 같던 빛이 점으로 왔어요. 모으면?',
             'e': '빛만 이상할까? 진짜 알갱이인 「전자」로 확인해요.',
             7: '전자도 빛처럼 줄무늬일까, 구슬처럼 두 줄일까?',
             8: '하나씩 보냈는데 줄무늬라니! 대체 어느 틈으로 갔을까?',
             'b': '그런데 역사에서는 어디서 시작했을까? 첫 번째, 뜨거운 쇠!',
             'p': '에너지가 덩어리라면, 빛 자체도 덩어리일까?',
             'a': '덩어리 빛은 어디서 나올까? 원자 속을 봐요.',
             '6a': '그런데 틈을 하나 더 열면, 오히려 못 가는 곳이 생겨요?',
             '6b': '확률끼리 더하면 지워질 수 없어요. 무엇을 더해야 지워질까?',
             '8a': '「어느 틈인지 알게 된다」는 정확히 무슨 뜻일까?'}}.get(CH, {})
BASE = (R / 'g1/heat/lesson1.html').read_text(encoding='utf-8')
COPY = '<div class="copy">© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</div>'

def lab(n, short, h1, guess, btns, say, easy, script, aid='', tip='', game=''):
    g = ''.join(f'<button class="gbtn" data-g="{i}">{t}</button>' for i, t in enumerate(guess))
    b = ''.join(f'<button class="abtn" data-a="{a}">{t}</button>' for a, t in btns)
    three = ' three' if len(btns) >= 4 else ''
    why = WHY.get(n)
    tag = f'@@N@@/{TOTAL} · <b style="color:#FFD60A">{why}</b>' if why else f'{CH} {CHNAME} · @@N@@/{TOTAL}'
    return f'''
<section class="scene s-dark qlab" id="sc-q{n}" data-title="{CH} · {short}" data-sec="{CH}"{f' data-tries="1,2,3" data-game="{game}"' if game else ''}>
  <div class="head"><div class="tag">{tag}</div><h1>{h1}</h1></div>
  <canvas id="cv{n}" class="abs pbx nonav" style="left:120px;top:230px"></canvas>
  <div class="abs side nonav">
    {f'<div class="box"><div class="cap">① 먼저 예상해요</div><div class="gs">{g}</div></div>' if g else ''}
    <div class="box"><div class="cap">② {"눌러 보기" if btns else "직접 해 보기"} · {CAPS.get(CH, {}).get(n, "")}</div><div class="as{three}">{b}<button class="abtn rst" data-a="reset">처음으로</button></div></div>
    <div class="box res"><div class="say">{say}</div>
      <div class="ok"><button data-ok="y">알겠어요</button><button data-ok="n">잘 모르겠어요</button></div>
      <div class="easy">{easy}</div></div>
    {f'<div class="tipbox"><canvas class="tipcv"></canvas><div class="tiptx"><b>쉽게 보기</b> {tip}</div></div>' if tip else ''}{'<div class="lvb" data-k="board"></div>' if game else ''}
  </div>
  {f'<div class="abs aidov nonav"><div class="aidh"><span>{aid}</span><button data-aidx="1">✕ 닫기</button></div><canvas></canvas></div>' if aid else ''}
  {COPY}
  <div class="script">{script}</div>
</section>'''

SCENES = f'''
<section class="scene s-black" id="sc-cover" data-title="표지 · 1장 양자역학이 왜 나왔나">
  <canvas id="coverCv" class="abs" style="left:0;top:0;width:1920px;height:1080px"></canvas>
  <div class="abs" style="left:120px;top:150px;width:900px;text-shadow:0 4px 24px rgba(0,0,0,.85)">
    <div class="mid mute">양자역학 · 1장</div>
    <div style="font-size:120px;font-weight:700;letter-spacing:-.03em;line-height:1.12;margin-top:30px">양자역학은<br>왜 나왔을까?</div>
  </div>
  <div class="abs card" style="left:120px;top:770px;width:1680px;padding:28px 48px;background:rgba(18,18,20,.84)">
    <div class="mid mute">생각 열기</div>
    <div class="big" style="margin-top:8px;font-size:48px;color:#FFD60A">빛은 알갱이일까, 물결일까?</div>
  </div>
  {COPY}
  <div class="script">빛은 작은 알갱이일까요, 물결일까요? 오늘은 틈 두 개만 가지고 알아봐요.</div>
</section>''' + lab(2, '구슬을 두 틈으로', '구슬을 두 틈으로 던지면?',
    ['두 줄로 쌓인다', '줄이 여러 개 생긴다', '가운데 한 줄'],
    [('one', '1개 던지기'), ('many', '50개 던지기')],
    '구슬은 <b>틈 뒤 두 곳</b>에 쌓여요.',
    '구슬 하나는 틈 하나만 지나 곧게 날아가요. 그래서 틈 뒤에만 자국이 남아요.',
    '먼저 눈에 보이는 구슬이에요. 위에서 내려다본 그림이에요. 어디에 자국이 남을지 예상하고 던져 보세요.',
    tip='비유: 문 두 개로 공을 던지는 놀이예요. 공은 부딪히지 않으면 곧게 가요.'
  ) + lab(3, '물결을 두 틈으로', '물결이 두 틈을 지나면?',
    ['두 줄만 세게 친다', '센 곳과 잔잔한 곳이 번갈아 나타난다', '어디나 똑같이'],
    [('w1', '틈 1개로 보내기'), ('w2', '틈 2개로 보내기')],
    '1개는 한 덩어리, 2개는 <b>센 곳과 잔잔한 곳이 번갈아 나타나요</b>. 이 줄무늬를 <b>간섭무늬</b>라고 해요.',
    '높은 곳끼리 만나면 더 세지고, 같은 크기의 높은 곳과 낮은 곳이 만나면 지워져요. 두 틈의 물결이 만나 센 곳·잔잔한 곳이 번갈아 나타나는 줄무늬를 「간섭무늬」라고 해요. 틈에서 퍼지는 일은 「회절」이에요.',
    '이번에는 물결이에요. 틈 1개를 먼저, 그다음 2개를 해 보고 오른쪽 끝 띠를 비교해요. 띠가 밝을수록 물결이 센 곳이에요. 틈을 지나면 퍼지는 것이 회절이에요.',
    aid='회절: 물결이 휘어 퍼져요',
    tip='비유: 좁은 문 너머 옆방에서도 소리가 들려요. 물결도 틈 뒤에서 퍼져요.'
  ) + lab('w', '물결의 이름', '물결끼리 만나면 어떻게 될까?',
    ['언제나 더 세진다', '지워질 때도 있다', '아무 일 없다'],
    [('name', '물결 이름'), ('cc', '결 같게'), ('ct', '반 파장 어긋나게')],
    '파란 물결 A 위에 보라 물결 B를 <b>좌우로 끌어</b> 보세요. 더 세지거나 지워지는 일이 <b>간섭</b>이에요.',
    '같은 자리의 높이를 더한 것이 합이에요. B가 A와 결(오르내리는 타이밍)이 같으면 합이 2배로 커지는 「보강 간섭」, 반 파장 어긋나 마루와 골이 만나면 0이 되는 「상쇄 간섭」이에요.',
    '마루·골·파장·간섭은 중고등학교 파동 단원에서 계속 만나는 말이에요. 물은 제자리에서 오르내리고 모양이 옆으로 퍼져 나가요. 결이 맞는다는 것은 오르내리는 타이밍이 같다는 뜻이에요. 상쇄 간섭은 같은 크기의 두 물결이 정확히 반 파장 어긋났을 때예요.',
    aid='',
    tip='비유: 두 사람이 같은 줄을 같은 타이밍으로 흔들면 커지고, 반대 타이밍이면 지워져요.'
  ) + lab(4, '빛을 두 틈에', '빛을 두 틈에 비추면?',
    ['구슬처럼 두 줄', '물결처럼 여러 줄', '고르게 환하다'],
    [('l1', '틈 1개에 비추기'), ('l2', '틈 2개에 비추기')],
    '2개면 <b>줄이 여러 개</b>! 빛이 <b>물결처럼</b> 행동해요.',
    '물결의 센 곳·잔잔한 곳이 빛에서는 밝은 줄·어두운 줄이에요.',
    '실제로 레이저와 아주 좁은 두 틈으로 할 수 있는 실험이에요. 레이저는 절대 눈에 비추지 않아요. 그림의 틈과 거리는 크게 과장했어요.',
    tip='간섭무늬: 밝고 어두운 줄무늬를 간섭무늬라고 해요. 물결에서 본 것과 같아요.'
  ) + lab(5, '빛을 아주 약하게', '빛을 아주 아주 약하게 하면?',
    ['흐린 줄무늬가 통째로', '점이 하나씩', '아무것도 안 남는다'],
    [('hi', '밝게'), ('mid', '약하게'), ('lo', '아주 약하게')],
    '아주 약한 빛은 <b>점 하나씩</b> 찍혀요. 이게 <b>광자</b>예요.',
    '흐려지기만 하는 게 아니라 「톡, 톡」 한 점씩 와요. 반쪽 점은 없어요.',
    '빛 검출기로 받는 상황이에요. 눈으로는 보이지 않을 만큼 약한 빛이에요. 점이 찍히는 빠르기는 보기 좋게 느리게 했어요.',
    tip='비유: 비가 아주 약하면 빗방울이 하나씩 톡톡 떨어져요. 빛도 하나씩 와요.'
  ) + lab(6, '점을 계속 쌓으면', '점을 계속 쌓으면?',
    ['아무렇게나 흩어진다', '두 줄로 모인다', '여러 줄무늬가 나타난다'],
    [('n1', '광자 1개'), ('n10', '10개까지'), ('n100', '100개까지'), ('n1000', '1000개까지')],
    '광자를 <b>1개씩만</b> 보냈는데, 쌓이니 <b>줄무늬</b>!',
    '상식으론 틈 하나만 지나니 두 줄이어야 해요. 한 점의 위치는 확률로 정해지고, 쌓이면 줄무늬가 돼요. 광자가 쪼개지진 않아요. 광자는 한 번에 하나씩 보냈어요. 서로 만난 적 없는데, 줄무늬 자리는 어떻게 정해질까요? 다음 화면에서 알아봐요.',
    '광자를 한 번에 하나씩만 보내요. 점 하나의 위치는 무작위이지만 확률에는 무늬가 있어요. 양자역학 예측대로 만든 모의실험이에요.',
    tip='비유: 점으로 그린 그림이에요. 점 하나는 제멋대로여도 쌓이면 그림이 돼요.'
  ) + lab('6a', '틈을 하나씩 열고 닫기', '틈을 하나 더 열면?',
    ['더 잘 도착한다', '그냥 합쳐진 모양', '못 가는 곳이 생긴다'],
    [('A', 'A만 열기 300개'), ('B', 'B만 열기 300개'), ('AB', '둘 다 열기 300개')],
    '길이 하나 늘었는데 <b>한 광자도 가지 못하는 곳</b>이 생겼어요! 확률만 더해서는 이런 일이 생길 수 없어요.',
    '우회로를 하나 더 뚫었는데 어떤 동네에는 아예 갈 수 없게 된 셈이에요. 「더 많이 왔다」가 아니라 「자리가 다르게 모였다」예요. A만 열면 한 틈의 퍼진 무늬(회절)가 나와요. 비유의 한계: 광자가 길을 골라 가는 것은 아니에요.',
    '틈 A만, B만, 둘 다를 차례로 열어 300개씩 보내요. 둘 다 열기를 누른 뒤에 합친 점선이 나타나 비교돼요. 양자역학 예측대로 만든 모의실험이에요.',
    tip=''
  ) + lab('6b', '지워지는 양', '무엇을 더해야 지워질까?',
    ['확률을 더한다', '더하면 지울 수 없다', '다른 값을 더한다'],
    [('rec', '기록하기'), ('cmp', '두 방법 비교하기')],
    '지워질 수 있는 이 값을 <b>확률 진폭</b>이라고 해요. 두 틈에서 온 값을 <b>더한 뒤 제곱</b>하면 그 자리의 확률이 돼요.',
    '확률끼리 더하면 어디나 비슷해져서 지워지는 곳이 없어요. 화살표처럼 방향이 있는 값을 더하면 서로 반대일 때 지워져요. 광자가 쪼개져서 두 틈을 지난다는 뜻은 아니에요. 값이 틈마다 정해진다는 수학 모형이에요.<details><summary>심화 펼치기 (고등학생·교사)</summary>값에는 크기뿐 아니라 방향(위상)이 있어서 2장의 화살표처럼 그려요. 두 화살표를 이어 붙인 것이 더한 값이에요.</details>',
    '점 P를 끌어 움직이고, 두 틈에서 온 화살표를 이어 붙인 모습을 봐요. 5곳 넘게 기록하면 두 방법을 비교할 수 있어요.',
    tip=''
  ) + lab('e', '전자가 뭐예요', '「전자」가 뭐예요?',
    ['전선 속에만 있다', '모든 물질 속에 있다', '번개에만 있다'],
    [('rub', '풍선 문지르기'), ('atom', '속을 확대'), ('gun', '전자 꺼내기')],
    '<b>전자</b>는 전기(−)를 띤 아주 작은 알갱이. 모든 물질 속에 있어요.',
    '풍선을 문지르면 털옷의 전자가 풍선으로 옮겨 가요. 전깃줄에 전기가 흐를 때도 전자가 움직여요.',
    '전자를 처음 듣는 학생을 위한 화면이에요. 원자 그림은 모형이고, 전자는 행성처럼 도는 것이 아니에요.',
    tip='풍선을 문지르면 전자가 옮겨 가 풍선이 (−)를 띠어요.'
  ) + lab(7, '전자로 해도 같을까', '알갱이인 전자로 해 보면?',
    ['구슬처럼 두 줄', '빛처럼 줄무늬', '한 곳에 모인다'],
    [('n1', '전자 1개'), ('n10', '10개까지'), ('n100', '100개까지'), ('n1000', '1000개까지')],
    '<b>전자도 모이면 줄무늬</b>예요.',
    '전자(전기를 띤 아주 작은 알갱이)도 점으로 오는데, 모이면 물결 같은 줄무늬예요.',
    '1989년 일본 히타치의 도노무라 연구팀 등이 전자를 하나씩 보내 줄무늬가 쌓이는 것을 보였어요. 이 화면은 모의실험이고, 실제 장치는 틈 대신 가는 전선으로 전자의 길을 둘로 나눠요.',
    tip='전자도 하나씩 쏘면 점이 쌓여 줄무늬가 돼요. 빛과 같은 결과예요.'
  ) + lab(8, '어느 틈으로 갔을까', '어느 틈으로 갔는지 알아내면?',
    ['줄무늬 그대로', '줄무늬가 사라진다', '아무것도 안 온다'],
    [('off', '검출기 끄고'), ('on', '켜고 · 지켜봄'), ('on2', '켜고 · 안 봄'), ('dd', '정확도 바꿔 보기')],
    '<b>어느 틈인지 알아낼 수 있을수록 줄무늬가 흐려져요.</b> 사람이 안 봐도 같아요.',
    '알아낼 단서가 남으면 두 가능성이 구별돼 겹치는 효과(간섭)가 약해지고, 구슬처럼 몫만 더해져요. 중요한 건 사람이 봤는지가 아니라 단서가 남았는지예요. 실험으로 확인된 규칙이에요.',
    '구별할 수 있는 정도가 커질수록 줄무늬 선명도가 줄어요(이상적인 경우 선명도²+구별 정도²=1). 켠 두 경우는 구슬 같은 두 줄이 아니라 넓게 퍼진 한 덩어리예요. 사실: 어느 틈인지 알 단서가 남으면 줄무늬가 사라진다. 확인: 사람이 안 봐도 기록만 남으면 같다는 것이 실험으로 확인됐다. 아직 모르는 것: 왜 자연이 이런 규칙인지는 더 쉬운 이유로 설명되지 않는다. 이 화면은 결과만 보여 주는 모의실험이라 검출기와 전자가 함께 얽히는 과정은 계산하지 않아요. 양자 지우개는 단서를 아직 지울 수 있을 때 지우면 줄무늬를 다시 찾을 수 있다는 실험이에요(짝지은 결과로 나눠 볼 때 보여요).',
    tip='어느 틈인지 알아낼 단서가 많이 남을수록, 줄무늬는 더 흐려져요.'
  ) + lab('8a', '단서가 남는다는 뜻', '알게 된다는 건 무슨 뜻?',
    ['사람이 보는 것', '장치에 흔적이 남는 것', '아무 뜻도 없다'],
    [('v0', '움직임 0 · 300개'), ('v50', '움직임 중간 · 300개'), ('v100', '움직임 크게 · 300개')],
    '두 바늘 위치가 <b>겹치면</b> 어느 틈인지 구별할 수 없어 <b>더한 뒤 제곱</b>(줄무늬), <b>겹치지 않으면</b> 구별할 수 있어 확률을 따로 더해요(구슬처럼).',
    '사람이 봐서가 아니라 흔적(단서)이 남아서예요. 바늘이 조금만 움직이면 단서가 조금, 크게 움직이면 확실한 단서가 남아요. 이 그림은 장치를 단순하게 그린 모형이에요.',
    '왼쪽 틈을 지나면 바늘이 위로, 오른쪽 틈이면 아래로 움직이는 장치예요. 바늘 움직임을 세 가지로 두고 300개씩 보내 비교해요. 이상적인 경우의 모의실험이에요.',
    tip=''
  ) + lab('b', '달군 쇠의 색', '달군 쇠는 왜 색이 변할까?',
    ['옛 이론이 실제와 잘 맞는다', '짧은 파장 쪽에서 크게 어긋난다', '온도와 색은 상관없다'],
    [('meas', '실제로 재면'), ('old', '옛 이론 계산'), ('new', '덩어리 계산')],
    '옛 이론은 <b>짧은 파장에서 끝없이 커져</b> 틀렸고, <b>에너지가 덩어리</b>(플랑크)라고 하니 맞았어요.',
    '높이뛰기로 생각해요. 알갱이가 바를 넘어야 빛이 하나 나와요. 붉은빛은 낮은 바, 파란빛은 높은 바예요. 아주 높은 바는 아무도 못 넘어 빛이 안 나와요. 옛 이론은 바가 없다고 믿어서 틀렸고, 덩어리 이론은 짧은 파장일수록 바가 높다고 해서 맞았어요. 비유예요. 실제 계산은 확률로 해요.',
    '비유라 실제 계산은 확률로 해요. 대장간의 쇠나 전기난로를 떠올리게 해요. 손잡이로 온도를 바꾸고 세 가지를 비교해요. 그래프의 높이 비율은 줄여서 그렸어요.',
    aid='높이뛰기로 생각해요 (바를 끌어요)',
    tip='플랑크는 물체가 내는 에너지가 덩어리라고 했어요. 빛 자체가 알갱이라는 말은 아니에요.'
  ) + lab('p', '빛으로 전자 꺼내기', '빛을 세게 하면 전자가 더 나올까?',
    ['빨간빛도 세게 하면 나온다', '자외선에서만 나온다', '어느 빛에도 안 나온다'],
    [('rw', '빨강 약하게'), ('rs', '빨강 세게'), ('uw', '자외선 약하게'), ('us', '자외선 세게')],
    '세기가 아니라 <b>빛의 색(진동수)</b>이 갈랐어요. 아인슈타인: 빛 자체가 알갱이, <b>광자</b>예요.',
    '자외선 광자 하나는 에너지가 커서 전자를 떼어 내요. 빨간빛 광자는 작아서 보통 세기에선 많이 와도 못 떼요. 금속마다 필요한 최소 에너지가 달라요.',
    '1905년 아인슈타인의 설명이고, 이 일로 1921년 노벨상을 받았어요. 금속마다 필요한 빛이 달라요. 그림은 아연 같은 금속의 예예요.',
    tip='광전효과: 빛을 쬐면 금속에서 전자가 튀어나오는 현상이에요. 색이 중요해요.'
  ) + lab('a', '네온사인의 색', '네온사인은 왜 정해진 색만 낼까?',
    ['원래는 모든 색이 나온다', '정해진 몇 가지 색만 나온다', '흰빛만 나온다'],
    [('n3', '3칸 → 2칸'), ('n4', '4칸 → 2칸'), ('n5', '5칸 → 2칸')],
    '전자가 <b>높은 칸 → 낮은 칸</b>으로 갈 때, <b>높이 차에 맞는 색</b>이 나와요.',
    '칸이 정해져 있으니 높이 차도, 색도 정해져 있어요. 차이가 클수록 파랑·보라 쪽이에요. 실제 계단이 아니라 에너지 모형이고, 칸을 건너뛰는 그림은 단순화예요.',
    '1913년 보어의 생각이에요. 네온은 칸이 복잡해서 가장 간단한 수소로 봐요. 전자를 손으로 끌어 2번째 칸에 놓아 보게 해요.',
    tip='비유: 계단 칸 사이의 높이 차만큼 빛이 나와요. 칸과 칸 사이에는 설 수 없어요.'
  )

def card(i, mute, big):
    return f'<div class="card st" data-s="{i}" style="padding:24px 28px"><canvas class="endc" data-w="472" data-h="300" style="display:block;margin:0 auto 14px"></canvas><div class="mute mid">{mute}</div><div class="big" style="margin-top:6px;font-size:36px">{big}</div></div>'

SCENES += f'''
<section class="scene s-black" id="sc-end" data-title="정리 · 1장">
  <div class="head"><div class="tag">정리</div><h1>오늘 배운 것</h1></div>
  <div class="abs" style="left:660px;top:112px;width:1140px;font-size:32px;line-height:1.4;font-weight:700;color:#FFD60A">옛 규칙으로 설명 못 한 일들 → 새 규칙, 양자역학!<br><span style="font-size:26px;font-weight:600;color:#d2d9e4">전자를 하나씩 보내는 이중슬릿은 훨씬 뒤에 해낸, 이상함이 가장 잘 보이는 실험</span></div>
  <div class="abs" style="left:120px;top:220px;width:1680px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px">{card(1,'구슬과 물결','구슬은 두 곳,<br>물결은 여러 줄')}{card(2,'빛과 전자','하나씩 점,<br>모이면 줄무늬')}{card(3,'어느 틈인지 흔적','알아낼 수 있으면<br>줄무늬가 흐려져요')}</div>
  <div class="abs card st" data-s="4" style="left:120px;top:850px;width:1680px;padding:26px 44px">
    <div class="mute mid">다음 시간 궁금증</div>
    <div class="big" style="margin-top:6px;color:#FFD60A">광자 하나가 편광 필터를 만나면, 반만 지나갈 수 있을까?</div>
  </div>
  {COPY}
  <div class="script">구슬과 물결은 다른 자국을 남겨요. 빛과 전자는 점으로 도착하지만 모이면 줄무늬예요. 예전 물리의 「알갱이」나 「물결」 하나만으로는 설명이 안 돼서 새 이론, 양자역학이 필요했어요. 역사에서는 달군 쇠의 빛, 빛으로 전자 꺼내기, 원자의 선 색에서 시작했어요.</div>
</section>
'''

if CH in ('1', '2', '3', '7'):  # 새 1·2차시는 전용 파일(ch1.*). lesson1.js 는 앞부분의 공통 도구만 씀
    exec((R / f'quantum/src/ch{CH}.scenes.py').read_text(encoding='utf-8'))
else:
    exec((R / f'quantum/src/lesson{CH}.scenes.py').read_text(encoding='utf-8'))

_no = iter(range(1, TOTAL + 1))
SCENES = re.sub('@@N@@', lambda m: str(next(_no)), SCENES)

i0 = BASE.index('<!-- ============ 표지 ============ -->'); i1 = BASE.index('<div id="kw"></div>')
head = BASE[:i0]; tail = BASE[i1:]
head = re.sub(r'<title>.*?</title>', f'<title>양자역학 {CH}차시 · {CHNAME}</title>', head)
head = head.replace('content="heat-1"', f'content="quantum-{CH}"')
head = re.sub(r'<style id="cvwait">.*?</style>', '', head, flags=re.S)
head = re.sub(r'<!--\n 열 단원.*?-->', '<!-- quantum/tools/build_quantum.py 가 만든 파일 · jaeverse 과학 박재국 -->', head, flags=re.S)
head = head.replace('</head>', '<style>\n' + (R / 'quantum/src/lesson1.css').read_text(encoding='utf-8') + (lambda x: x.read_text(encoding='utf-8') if x.exists() else '')(R / f'quantum/src/lesson{CH}.css') + '</style></head>')
assert 'var SECT={"1": "온도와 입자 운동"};' in tail
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT={"' + CH + '": "' + CHNAME + '"};')
a = tail.index('try{\n/* ============================================================\n   열 단원 공통')
em = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
b = tail.index(em) + len(em)
js = (R / 'quantum/src/lesson1.js').read_text(encoding='utf-8')
if CH in ('1', '2', '3', '7'):
    ch1 = (R / 'quantum/src/ch1.js').read_text(encoding='utf-8')
    if CH != '1':  # 2·3차시는 ch1.js 앞부분의 그래프 도구만 같이 씀
        ch1 = ch1[:ch1.index('/* 1-2 ')] + (R / f'quantum/src/ch{CH}.js').read_text(encoding='utf-8')
    js = js[:js.index('/* 2 · 구슬 */')] + ch1
elif CH in ('4', '5', '6'):  # 1장을 나눈 차시: 1장 그림·모의실험을 그대로 쓰고(없는 장면은 건너뜀) 새 장면을 더함
    js = js.replace("function lab(id,o){\n  var sc=", "function lab(id,o){\n  if(!document.getElementById(id))return;\n  var sc=", 1) + '\n' + (R / f'quantum/src/lesson{CH}.js').read_text(encoding='utf-8')
    if CH == '6':  # 「더한 뒤 제곱」은 7차시 내용이라 6차시 화면의 바늘 장치 글만 바꿈(lesson1.js 는 그대로)
        for old, new in (('구별 못 함 → 더한 뒤 제곱', '구별 못 함 → 줄무늬'), ('구별 가능 → 확률을 따로 더함', '구별 가능 → 구슬처럼'), ('검출기가 단서를 남기는 뜻은', '흔적이 남는다는 뜻은')):
            assert old in js; js = js.replace(old, new)
elif CH != '1':  # 1장의 공통 도구(그리기·lab) + 해당 장 그림
    js = js[:js.index('/* 2 · 구슬 */')] + (R / f'quantum/src/lesson{CH}.js').read_text(encoding='utf-8')
_tf = {'4': 'tipfx.js', '5': 'tipfx.js', '6': 'tipfx.js', **{k: f'tipfx{k}.js' for k in ('10','11','12','13','14','15','16')}}.get(CH)
if CH in ('1', '2', '3', '7'):
    js = (R / 'quantum/src/tipcommon.js').read_text(encoding='utf-8') + '\n' + js
if _tf:  # 쉽게 보기 카드 모션(공통 도우미 + 장별)
    js = (R / 'quantum/src/tipcommon.js').read_text(encoding='utf-8') + '\n' + (R / 'quantum/src' / _tf).read_text(encoding='utf-8') + '\n' + js
tail = tail[:a] + 'try{\n' + js + '\n}catch(e){window.__simErr=String(e&&e.stack||e);console.warn("sim block skipped",e&&e.message)}' + tail[b:]
tail = re.sub(r'<script[^>]*src="(?:heat-games\.js|\.\./\.\./(?:coverfx|ink|live-tv|endfx)\.js)[^"]*"></script>\n?', '', tail)
# 수업 연결(live-tv.js)이 ui-fix·ink·endfx 를 같은 주소로 불러요. 주소(?v=)가 다르면 두 번 실행되니 live-tv.js 와 똑같이 맞춰요.
_lt = (R / 'live-tv.js').read_text(encoding='utf-8')
_mv = {m: re.search(r"import '\./" + m + r"\.js\?v=([^']+)';", _lt).group(1) for m in ('ink', 'ui-fix', 'endfx')}
tail = tail.replace('</body>', ''.join(f'<script type="module" src="../{m}.js?v={_mv[m]}"></script>\n' for m in ('ink', 'ui-fix', 'endfx')) + '<script>window.__bigtext=1 /* 양자역학 화면은 글자 크기를 장면에서 직접 정해요: 수업 연결이 부르는 글자 키우기(bigtext.js)는 끔 */</script>\n' + f'<script type="module" src="../live-tv.js?v={V}"></script>\n</body>')
(R / f'quantum/lesson{CH}.html').write_text(head + SCENES + tail, encoding='utf-8')
print(f'quantum/lesson{CH}.html', len((head + SCENES + tail).encode()) // 1024, 'KB')

# 차시 목록(index.html)의 주소 버전도 같이 올린다. 안 올리면 브라우저에 남은 예전 화면이 열린다.
import re as _re
_ix = R / 'quantum/index.html'
_ix.write_text(_re.sub(rf'lesson{CH}\.html\?v=[0-9a-z]+', f'lesson{CH}.html?v={V}', _ix.read_text(encoding='utf-8')), encoding='utf-8')
