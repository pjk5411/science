# 3장 · 중첩: 그냥 모르는 걸까? · jaeverse 과학 박재국  (build_quantum.py 가 불러 씀)
CAPS['3'] = {'c': '흔들기 → 카메라 → 열기', 'w': '걷기 → 방향 돌리기', 'a': '광자 끌어 보내기', 'm': '손잡이 끌기', 't': '판 돌리기',
             'n': '도구 끌어 시험', 'r': '켜고 → 판 끼우기', 'g': '1분 기록', 'e': '카드 끌어 넣기'}
WHY = {'c': '2장의 궁금증: 광자도 미리 정해져 있었을까?',
       'w': '45°를 이해하려면 「비스듬한 방향」부터! (비유)',
       'a': '이제 45°로 흔들리는 광자를 재 봐요.',
       'm': '절반이네? 진짜 반반으로 섞은 것과 비교해요.',
       't': '세로 판으로는 똑같았어요. 판을 돌리면?',
       'n': '섞은 것과 다르다! 그럼 45° 광자는 무엇일까?',
       'r': '그런데 세로 판을 지나간 광자는 그대로일까?',
       'g': '배운 것을 써서 상자의 정체를 알아내요.',
       'e': '마지막으로 내 말로 설명해요.'}

# 확인 문제 한 쪽 (heat 1차시 「문제로 확인하기」와 같은 틀 · 학생 기기로 보내는 문제는 quantum/quantum-3.items.js)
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
<section class="scene s-black" id="sc-cover" data-title="표지 · 3장 중첩">
  <canvas id="coverCv" class="abs" style="left:0;top:0;width:1920px;height:1080px"></canvas>
  <div class="abs" style="left:120px;top:150px;width:1000px;text-shadow:0 4px 24px rgba(0,0,0,.85)">
    <div class="mid mute">양자역학 · 3장 중첩</div>
    <div style="font-size:128px;font-weight:700;letter-spacing:-.03em;line-height:1.14;margin-top:30px">그냥<br>모르는 걸까?</div>
  </div>
  <div class="abs card" style="left:120px;top:760px;width:1680px;padding:28px 48px;background:rgba(18,18,20,.84)">
    <div class="mid mute">생각 열기</div>
    <div class="big" style="margin-top:8px;font-size:52px;color:#FFD60A">컵 속 동전처럼, 광자도 이미 정해져 있을까?</div>
  </div>
  {COPY}
  <div class="script">컵 속 동전은 안 봐도 앞이나 뒤로 정해져 있어요. 광자도 그럴까요?</div>
</section>''' + lab('c', '컵 속 동전', '안 본 동전은 정해져 있을까?',
    ['이미 정해져 있다', '열 때 정해진다', '앞과 뒤가 섞여 있다'],
    [('shake', '흔들기'), ('peek', '카메라 보기'), ('open', '컵 열기')],
    '동전은 <b>보기 전에도</b> 정해져 있어요. <b>모를 뿐</b>이에요.',
    '컵 속 카메라로 먼저 본 것과 열어 본 것이 늘 같아요.',
    '컵 안에 작은 카메라가 있다고 해요. 흔들고, 카메라로 먼저 보고, 컵을 열어 같은지 확인해요.'
  ) + lab('w', '북동쪽 걷기', '북동쪽은 어떤 방향일까?',
    ['북·동을 번갈아 걷기', '그냥 하나의 방향', '둘 중 하나인데 모름'],
    [],
    '북동쪽은 <b>번갈아</b>가 아니라 <b>하나의 방향</b>이에요.',
    '하나의 방향을 「북의 몫 + 동의 몫」으로 나눠 생각할 수 있어요. 45°로 흔들리는 빛도 「세로 몫 + 가로 몫」으로 생각해요. 비유의 한계: 걷는 사람은 언제 봐도 북동쪽이지만, 광자는 재면 통과·막힘 중 하나만 보여요.',
    '손잡이를 천천히 끌며 중간에 자주 멈춰 물어보세요. 비유예요. 걷는 사람은 언제 봐도 북동쪽이지만 광자는 재면 통과와 막힘 중 하나만 보여요.',
    tip='북동쪽은 북쪽과 동쪽을 번갈아 간 게 아니라 하나의 방향이에요.'
  ) + lab('a', '45° 광자', '45° 광자를 세로 판에 보내면?',
    ['전부 통과', '약 절반 통과', '전부 막힘'],
    [],
    '하나는 <b>통째로</b> 통과하거나 막히고, 많이 모으면 <b>약 절반</b>이에요.',
    '동전을 여러 번 던진 것처럼 보여요. 그렇다면 사실은 세로 아니면 가로였는데 우리가 몰랐던 걸까요?',
    '처음 다섯 개는 학생이 한 명씩 나와 끌어 보내게 하고, 결과를 먼저 예상하게 해요.',
    tip='하나씩은 통과 아니면 막힘이고, 많이 모으면 약 절반이에요.'
  ) + lab('m', '섞은 상자', '세로·가로를 섞으면 똑같을까?',
    ['둘 다 약 절반', '45° 쪽이 더 많다', '섞은 쪽이 더 많다'],
    [],
    '둘 다 약 절반! 세로 판으로는 <b>구별이 안 돼요</b>.',
    '섞은 상자는 ↕ 는 모두 통과, ↔ 는 모두 막혀서 절반이에요. 45° 상자는 광자가 모두 같은데도 절반이에요.',
    '섞은 상자는 광자마다 동전을 던져 세로나 가로로 정해 넣은 거예요. 광자마다 이미 정해져 있고 우리가 모를 뿐이에요.',
    tip='세로·가로를 섞은 상자도 세로 판으로는 절반이에요. 이 판으로는 구별이 안 돼요.'
  ) + lab('t', '판 돌리기', '판을 돌리면 차이가 날까?',
    ['둘 다 계속 절반', '45° 상자만 달라진다', '섞은 상자만 달라진다'],
    [],
    '45° 광자는 판 각도에 따라 <b>전부 ~ 0개</b>, 섞은 것은 <b>늘 절반</b>이에요.',
    '45° 광자가 「세로 아니면 가로인데 모르는 것」이었다면 섞은 상자와 똑같이 늘 절반이어야 해요.',
    '손잡이를 천천히 돌려 그래프가 그려지게 해요. 45°와 135°를 꼭 지나가게 해요.',
    tip='판을 돌리면 45° 광자는 달라지고, 섞은 상자는 늘 절반이에요.'
  ) + lab('n', '중첩', '45° 광자의 정체는?',
    [],
    [],
    '<b>중첩</b>: 세로와 가로의 몫을 함께 가진 <b>하나의 상태</b>예요.<br>세로·가로 판으로 재면 반반이지만, <b>45° 판으로 재면 확실히 통과</b>해요.',
    '북동쪽이 「북·동 번갈아」가 아니라 하나의 방향이었던 것처럼, 45°도 하나의 상태예요.',
    '중첩은 새 물질이 아니라 상태의 이름이에요. 「중첩」은 세로·가로를 기준으로 볼 때의 말이에요. 같은 광자도 45° 판 기준으로는 확실한 상태라서 언제나 통과해요. 중첩이 「아무것도 정해지지 않음」이라는 뜻이 아님을 짚어 주세요. 가설 ①은 세로·가로로 정해진 경우만 확인한 것이고, 다른 방식의 숨은 약속까지 부정한 것은 아니에요. 그 질문은 얽힘 장에서 다뤄요.',
    tip='세로와 가로의 몫을 함께 가진 하나의 상태예요.'
  ) + lab('r', '재면 바뀐다', '세로 판을 끼우면?',
    ['끝까지 더 많이 간다', '끝까지 덜 간다', '달라지지 않는다'],
    [],
    '세로 판을 지나면 <b>세로 상태로 바뀌어요</b>.',
    '재는 일(판을 지나는 일)이 광자의 상태를 바꿔요. 그래서 45° 판에서 다시 절반만 지나요.',
    '먼저 판 없이 관찰하고, 판을 끼우기 전에 예상하게 해요.',
    tip='세로 판을 지나면 세로 상태가 돼요. 그 뒤 45° 판은 절반만 통과시켜요.'
  ) + qq('qq1', 'q-one', '광자 하나', '45° 광자 하나를 세로 판에 보내면?',
    ['① 반쪽만 통과한다.', '② 통과하거나 막히거나, 둘 중 하나다.', '③ 언제나 통과한다.', '④ 언제나 막힌다.'], 1,
    '광자 하나는 쪼개지지 않아요. <span class="acc">통째로 통과하거나 통째로 막혀요.</span> 하나씩은 알 수 없지만, 많이 보내면 약 절반이 통과해요.',
    '45° 광자 하나를 세로 판에 보내면 어떻게 될까요? 반쪽 광자는 없다는 걸 떠올려요. (정답 단계) 2번이에요. 하나는 통째로 통과하거나 막히고, 많이 모으면 약 절반이에요.'
  ) + qq('qq2', 'q-tell', '두 상자 구별하기', '두 상자를 구별하려면 판을 몇 °로?',
    ['① 0° (세로 판)', '② 45°', '③ 90° (가로 판)', '④ 어떤 각도로도 구별할 수 없다.'], 1,
    '45° 판에서 45° 광자는 <span class="acc">모두 통과</span>하고, 섞은 상자는 약 절반만 통과해요. 세로·가로 판으로는 둘 다 약 절반이라 구별이 안 돼요.',
    '왼쪽은 45° 광자만 든 상자, 오른쪽은 세로와 가로 광자를 반반 섞은 상자예요. 판을 몇 도로 두면 둘을 구별할 수 있을까요? (정답 단계) 2번, 45°예요. 135° 판으로도 구별할 수 있어요.'
  ) + qq('qq3', 'q-after', '재고 난 뒤', '세로 판을 지난 광자를 45° 판에 보내면?',
    ['① 모두 통과한다.', '② 약 절반이 통과한다.', '③ 하나도 통과하지 못한다.'], 1,
    '세로 판을 지나는 순간 광자는 <span class="acc">세로 상태로 바뀌어요.</span> 세로 상태 광자를 45° 판으로 재면 약 절반이 통과해요. 처음에 45°였던 것은 남아 있지 않아요.',
    '45° 광자를 세로 판에 보냈어요. 세로 판을 지나간 광자들만 다시 45° 판에 보내면 어떻게 될까요? 원래 45°였으니 모두 지나갈까요? (정답 단계) 2번이에요. 재는 일이 광자의 상태를 세로로 바꿨어요.',
    last=True
  ) + lab('g', '상자 맞히기 게임', '1분 동안 몇 상자?',
    [],
    [],
    '<b>45° 판</b>이나 135° 판으로 보면 셋이 갈려요.',
    '판을 45°로 돌려 보세요. 거의 전부, 절반, 거의 0개로 다르게 보여요.',
    '모둠 대표가 1분씩 도전하고 칠판에 기록해요. 학생 태블릿으로 보내면 기록이 TV 순위표에 올라가요. 135°는 45°와 반대로 기운 방향이에요.',
    game='q3box'
  ) + lab('e', '내 말로', '45° 광자를 내 말로 설명해요',
    [],
    [],
    '「세로 아니면 가로로 정해졌는데 모를 뿐」이라는 모형과 <b>실험 결과가 달라요</b>.',
    '45° 판에서 45° 광자는 전부, 섞은 것은 절반만 지난 것이 증거예요. 다른 숨은 설명까지 모두 부정한 것은 아니에요.',
    '카드를 넣은 뒤 짝에게 말로 설명하게 해요.'
  )
SCENES += f'''
<section class="scene s-dark qq" id="sc-qchal" data-title="3 · 서술 · 도전" data-sec="3">
  <div class="head"><div class="tag">확인 문제 · 서술 · 도전 · @@N@@/{TOTAL}</div><h1>활동지에 써 보세요</h1></div>
  <div class="abs card" style="left:120px;top:230px;width:1680px;padding:28px 44px">
    <div class="mute mid">도전</div>
    <div class="mid" style="margin-top:10px">친구가 이렇게 말해요. 「45° 광자도 사실은 세로 아니면 가로로 정해져 있어. 우리가 모를 뿐이야.」<br>판을 몇 °로 두고 어떤 결과가 나오면 친구의 생각을 반박할 수 있는지 쓰시오.</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)">판을 <b>45°</b>로 둔다. 친구 생각이 맞다면 45° 광자는 세로·가로를 섞은 상자와 같으므로 <b>약 절반</b>만 통과해야 한다. 그런데 45° 광자는 <b>모두 통과</b>하고, 섞은 상자는 약 절반만 통과한다. 결과가 다르므로 친구의 생각과 맞지 않는다.<br><span style="font-size:.85em;color:var(--mute)">135° 판에서 45° 광자가 하나도 통과하지 못하는 것으로 반박해도 정답</span></div>
  </div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">예시 답 보기</button></div>
  {COPY}
  <div class="script">도전 문제는 활동지에 직접 써요. 2~3분 줄게요. 판 각도와 결과, 그리고 친구 생각이 맞다면 어떻게 나와야 하는지까지 쓰게 해요. (예시 답 보기를 누르면 예시가 나와요.)</div>
</section>'''
SCENES += f'''
<section class="scene s-black" id="sc-end" data-title="정리 · 3장">
  <div class="head"><div class="tag">정리</div><h1>오늘 배운 것</h1></div>
  <div class="abs" style="left:660px;top:122px;width:1200px;font-size:36px;line-height:1.4;font-weight:700;color:#FFD60A">중첩은 「세로 아니면 가로인데 모르는 것」과 다른, 하나의 상태!</div>
  <div class="abs" style="left:120px;top:220px;width:1680px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px">{card(1,'동전 (모르는 것)','이미 정해졌고<br>우리가 모를 뿐')}{card(2,'45° 광자 (중첩)','섞은 것과<br>결과가 달라요')}{card(3,'재기','재면 상태가<br>바뀌어요')}</div>
  <div class="abs card st" data-s="4" style="left:120px;top:850px;width:1470px;padding:22px 40px">
    <div class="mute mid">다음 시간 궁금증</div>
    <div class="big" style="margin-top:6px;font-size:40px;color:#FFD60A">짝지은 두 광자는 따로 재도 왜 결과가 맞을까?</div>
  </div>
  {COPY}
  <div class="script">컵 속 동전은 모를 뿐이지만, 45° 광자는 「세로 아니면 가로로 정해진」 모형과 실험 결과가 달랐어요. 이런 상태를 중첩이라고 해요. 다른 숨은 설명은 다음 장에서 다뤄요.</div>
</section>
'''
