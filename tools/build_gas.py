"""기체의 성질 단원 수업 화면(gasN.html)과 문항 파일(gas-N.items.js)을 만든다.

틀(머리·화면 밖 UI·엔진·정답 보기·타이머)은 힘 단원 g1/force/lesson3.html에서 그대로 가져오고,
차시마다 tools/gas/gN.html(본문 장면)·tools/gas/gN.js(장면 시뮬레이션)와 아래 LESSONS(표지·O/X·문항·정리)를 합친다.
흐름: 표지(생각 열기) → 입장 → O/X 수업 전 → 오늘의 질문 → 본문 장면 + 학생 활동 → (기록 게임) → 서술·도전 → O/X 수업 후 → 정리
사용: python3 tools/build_gas.py <버전>   (저장소 루트에서) · 결과: g1/gas/gasN.html · g1/gas/gas-N.items.js"""
import json, re, sys, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = sys.argv[1] if len(sys.argv) > 1 else '20261202i'
sys.path.insert(0, os.path.join(R, 'tools', 'gas'))
from gas_spec import UNIT, LESSONS, GAMES

T = open(os.path.join(R, 'g1', 'force', 'lesson3.html'), encoding='utf-8').read()
COPY = '<div class="copy">© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</div>'
ESC = lambda t: t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
rd = lambda p: open(os.path.join(R, 'tools', 'gas', p), encoding='utf-8').read()

head = T[:T.index('<div id="stage">') + len('<div id="stage">')]
head = head.replace('</style>', rd('gas.css') + '\n</style>', 1)
k0 = T.index('<div id="kw"></div>'); s0 = T.index('<script>', k0)
chrome = T[k0:s0]
e1 = T.index('function reg(id,o)', s0); e1 = T.index('\n', e1) + 1
engine = T[s0:e1].replace("(i<4?'시작':'정리')", "(i<4?'시작':'정리')")
a9 = T.index('/* 9. 정답 보기 · 타이머 */'); b9 = T.index('\n}catch(e)', a9)
answers = T[a9:b9]
SP = "function SP(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}\n"
start = "\n/* ---------- 시작: 주소의 #장면.단계 에서 이어 열기 ---------- */\nwindow.LESSON={show:show,next:next,prev:prev,scenes:scenes,title:title,onChange:[],get cur(){return cur},get step(){return step}};\nvar m=location.hash.match(/#(\\d+)(?:\\.(\\d+))?/);\nif(m)show((+m[1])-1,+(m[2]||0),true); else show(0,0,true);\n})();\n</script>\n"

def sec(cls, sid, title, body, script, extra=''):
    return f'\n<!-- ============ {title} ============ -->\n<section class="scene {cls}" id="{sid}" data-title="{ESC(title)}"{extra}>\n{body}\n  {COPY}\n  <div class="script">{script}</div>\n</section>\n'

def ox_rows(ox, ans):
    h = ''
    for i, (t, a) in enumerate(ox):
        h += ('<div class="card" style="padding:22px 36px;margin-bottom:18px"><div class="mid" style="display:flex;gap:18px;align-items:baseline"><b style="color:var(--acc)">%d</b><span style="flex:1">%s</span>%s</div><div class="lv" data-i="%d"></div></div>'
              % (i + 1, ESC(t), ('<span class="qa acc" style="font-size:40px">%s</span>' % ('O' if a else 'X')) if ans else '', i))
    return h

def expand(html, L):
    # {{PRED:id}} → 예상하기 카드(학생 응답 칸 포함), {{CHOICES:id}} → 보기와 정답 표시
    def pred(m):
        it = json.loads(L['items'][m.group(1)])
        return ''.join('<div class="card" style="padding:18px 30px;margin-bottom:14px"><div class="mid" style="display:flex;gap:16px;align-items:baseline"><b style="color:var(--acc)">%s</b><span style="flex:1">%s</span><span class="qa acc">%s</span></div><div class="lv" data-k="%s"></div></div>'
                       % (c['k'], ESC(c['t']), ESC(c['a'][0]), c['k']) for c in it['cards'])
    def cho(m):
        it = json.loads(L['items'][m.group(1)]); sm = m.group(2) == 'sm'
        return ''.join('<div class="opt%s">%s%s<span class="lv" style="position:absolute;right:150px;top:0;font-size:28px;color:var(--mute)" data-i="%d"></span></div>'
                       % (' sm' if sm else '', ESC(c), '<span class="hl qa"></span><span class="mark qa">정답</span>' if i == it['a'] else '', i) for i, c in enumerate(it['choices']))
    def guide(m):
        return ESC(json.loads(L['items'][m.group(1)])['guide'])
    html = re.sub(r'\{\{PRED:([\w-]+)\}\}', pred, html)
    html = re.sub(r'\{\{CHOICES:([\w-]+)(?::(sm))?\}\}', cho, html)
    return re.sub(r'\{\{GUIDE:([\w-]+)\}\}', guide, html)

def build(L):
    n = L['n']; lid = 'gas-%d' % n; sn = str(L['secn'])
    out = []
    # 표지
    out.append(sec('s-black', 'sc-cover', '표지 · %d차시 %s' % (n, L['title']),
        f'''  <div class="abs" style="left:120px;top:150px;width:1680px">
    <div class="mid mute">과학 1학년 · Ⅵ. 기체의 성질 · {n}차시</div>
    <div style="font-size:{L.get('tsize',150)}px;font-weight:700;letter-spacing:-.03em;line-height:1.1;margin-top:30px;max-width:1040px">{L['title']}</div>
    <div class="mid mute" style="margin-top:24px;max-width:1040px">{L['std_line']}</div>
  </div>
  <svg id="cvSvg" class="abs nonav" style="left:1180px;top:110px" width="640" height="480" viewBox="0 0 640 480"></svg>
  <div class="abs card" style="left:120px;top:640px;width:1680px;padding:40px 48px">
    <div class="mid mute">생각 열기</div>
    <div class="big" style="margin-top:12px;font-size:50px;color:#FFD60A">{L['open']}</div>
  </div>''', L['open_script']))
    # 입장
    j = T[T.index('<!-- ============ 입장 ============ -->'):T.index('</section>', T.index('id="sc-join"')) + 10]
    out.append('\n' + j + '\n')
    # O/X 수업 전
    out.append(sec('s-light', 'sc-ox-pre', '내 생각 점검 · 수업 전',
        '  <div class="head"><div class="tag">0 내 생각 점검 · 수업 전 (활동지 0번)</div><h1>O일까, X일까?</h1></div>\n  <div class="abs" style="left:120px;top:270px;width:1680px">' + ox_rows(L['ox'], False) + '</div>',
        '오늘 배울 내용을 미리 생각해 봐요. 정답을 맞히는 게 목적이 아니에요. 지금 생각 그대로 태블릿에서 O, X를 골라 주세요. 활동지 0번 「수업 전」 칸에도 표시해요.', ' data-push="ox-pre"'))
    # 오늘의 질문
    g1, g2 = L['goals']
    out.append(sec('s-gray', 'sc-goal', '오늘의 질문 · 학습 목표',
        f'''  <div class="head"><div class="tag">오늘의 질문</div><h1>오늘 수업이 끝나면 이것을 알 수 있어요</h1></div>
  <div class="abs card" style="left:120px;top:290px;width:1680px;padding:40px 48px"><div class="big" style="font-size:52px">{L['question']}</div></div>
  <div class="abs card st" data-s="1" style="left:120px;top:520px;width:820px"><div class="mute mid">학습 목표 1</div><div class="big" style="margin-top:10px">{g1}</div></div>
  <div class="abs card st" data-s="2" style="left:980px;top:520px;width:820px"><div class="mute mid">학습 목표 2</div><div class="big" style="margin-top:10px">{g2}</div></div>''',
        f"오늘의 질문은 이거예요. {L['question']} (1단계) 첫째, {g1} (2단계) 둘째, {g2}"))
    # 본문
    out.append(expand(rd('g%d.html' % n).replace('{{COPY}}', COPY).replace('{{N}}', sn), L))
    # 기록 게임
    if L.get('game'):
        gid = L['game']; title, sub, script = GAMES[gid]
        out.append(f'''
<!-- ============ 게임 · {title} ============ -->
<section class="scene s-black" id="sc-game" data-title="{sn} · 게임 {title}" data-sec="{L['game_sec']}" data-tries="1,2,3" data-game="{gid}">
  <div class="head"><div class="tag">{L['game_sec']} {L['secs'][L['game_sec']]} · 게임</div><h1><span class="mtag">GAME</span>{title} <span class="mute" style="font-size:.6em">{sub}</span></h1></div>
  <div class="abs nonav gm" data-game="{gid}" style="left:120px;top:228px;width:1680px;height:760px"></div>
  <div class="abs lvb" data-k="board" style="left:120px;top:870px;width:1100px;z-index:3"></div>
  {COPY}
  <div class="script">{script} (태블릿으로 보내면 한 사람씩 해요. 보낼 때 기회 수를 고르세요. 기록이 좋은 다섯 명이 여기 이름으로 떠요.)</div>
</section>
''')
    # 서술 · 도전
    w = L['write']
    out.append(sec('s-gray', 'sc-write', '%s · 서술 · 도전' % L['last_sec'],
        f'''  <div class="head"><div class="tag">확인 문제 · 서술 · 도전 (활동지 마지막 칸)</div><h1>활동지에 써 보세요</h1></div>
  <div class="abs card" style="left:120px;top:270px;width:820px;height:660px">
    <div class="mute mid">서술</div><div class="mid" style="margin-top:10px">{w[0]}</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)">{w[1]}</div>
  </div>
  <div class="abs card" style="left:980px;top:270px;width:820px;height:660px">
    <div class="mute mid">도전</div><div class="mid" style="margin-top:10px">{w[2]}</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)">{w[3]}</div>
  </div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">예시 답 보기</button></div>''',
        '서술과 도전 문제는 활동지에 직접 써요. 2~3분 줄게요. (예시 답 보기를 누르면 예시가 나와요.)', ' data-sec="%s"' % L['last_sec']))
    # 도전(교육과정 밖) 장면 : tools/gas/gNx.html 이 있으면 서술·도전 뒤에
    if os.path.exists(os.path.join(R, 'tools', 'gas', 'g%d x.html'.replace(' ', '') % n)):
        out.append('\n' + rd('g%dx.html' % n).replace('{{COPY}}', COPY))
    # O/X 수업 후
    ans = ', '.join('%d번 %s' % (i + 1, 'O' if a else 'X') for i, (t, a) in enumerate(L['ox']))
    out.append(sec('s-light', 'sc-ox-post', '내 생각 점검 · 수업 후',
        '  <div class="head"><div class="tag">0 내 생각 점검 · 수업 후 (활동지 0번)</div><h1>이제 다시 풀어 볼까요?</h1></div>\n  <div class="abs" style="left:120px;top:270px;width:1680px">' + ox_rows(L['ox'], True) + '</div>\n  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>',
        '수업 처음에 풀었던 문장을 다시 풀어 봐요. 태블릿으로 제출하고 활동지 「수업 후」 칸에도 표시해요. (결과 보기를 누르면 수업 전과 비교돼요.) 정답은 ' + ans + '.', ' data-push="ox-post"'))
    # 정리 : 카드마다 모션그래픽(svg.endv, gN.js 의 endScene([...]) 가 그림), 누를 때마다 하나씩
    ns = len(L['sum'])
    cards = ''.join('<div class="card st" data-s="%d" style="padding:22px 26px"><svg class="endv" width="100%%" viewBox="0 0 460 250" style="display:block;border-radius:14px;background:#111"></svg><div class="mute mid" style="margin-top:14px">%s</div><div class="big" style="margin-top:6px;font-size:36px;line-height:1.25">%s</div></div>' % (i + 1, c[0], c[1]) for i, c in enumerate(L['sum']))
    steps = ' '.join('(%d단계) %s.' % (i + 1, re.sub(r'\s+', ' ', re.sub('<[^>]+>', ' ', c[0] + ' : ' + c[1]))) for i, c in enumerate(L['sum']))
    nxt = L.get('next') or L.get('outro')
    out.append(sec('s-black', 'sc-end', '정리 · 오늘 배운 것',
        '  <div class="head"><div class="tag">정리</div><h1>오늘 배운 것 <span class="mute" style="font-size:.5em">누를 때마다 하나씩</span></h1></div>\n'
        '  <div class="abs" style="left:120px;top:220px;width:1680px;display:grid;grid-template-columns:repeat(%d,1fr);gap:28px">%s</div>\n' % (ns, cards) +
        '  <div class="abs card st" data-s="%d" style="left:120px;top:790px;width:1680px;padding:26px 44px">\n' % (ns + 1) +
        '    <div class="mute mid">%s</div>\n' % ('다음 시간 궁금증' if L.get('next') else '단원을 마치며') +
        '    <div class="big" style="margin-top:6px;color:#FFD60A">%s</div>\n  </div>\n' % nxt +
        '  <div class="abs mid mute st" data-s="%d" style="left:120px;top:960px">태블릿으로 「나가기 질문」을 보내요. 태블릿이 없으면 활동지 맨 아래에 써서 내요.</div>\n' % (ns + 2) +
        '  <div class="abs lv" data-k="exit" style="left:120px;top:220px;width:1680px;background:#1d1d1f;border-radius:20px;padding:18px 24px;z-index:3"></div>',
        '오늘 배운 것을 하나씩 정리해요. 카드마다 움직이는 그림을 보며 이야기해요. ' + steps + ' (%d단계) ' % (ns + 1) + (('다음 시간에는 이것을 알아봐요. ' + L['next']) if L.get('next') else L.get('outro', '')) + ' (%d단계) 나가기 질문을 써서 내 주세요.' % (ns + 2), ' data-qcheck data-push="exit"'))

    h = head.replace('<title>힘의 작용 3차시 · 중력</title>', '<title>기체의 성질 %d차시 · %s</title>' % (n, L['title'])).replace('content="force-3"', 'content="%s"' % lid)
    sect = 'var SECT=' + json.dumps(L['secs'], ensure_ascii=False) + ';'
    eng = re.sub(r"var SECT=\{.*?\};", sect, engine, count=1)
    # 판서 도구(레이저·펜)는 장면을 넘기면 꺼지고, 단추·입력칸·카드를 누를 때는 그려지지 않는다
    # (판서 코드는 루트 ink.js 에 있음: 장면 넘길 때 도구 끄기 = ink('scene',cur,1), 그리지 않을 곳 = window.INK_SKIP)
    eng = eng.replace("ink('scene',cur); enter(scenes[cur]);", "ink('scene',cur,1); enter(scenes[cur]);")
    STUB = "function ink(f,a,b){var I=window.INK;return I&&I[f]?I[f](a,b):undefined}\n"
    SKIP = "window.INK_SKIP='.ui,button,input,select,.pick,.ansbtn,.opt,.chip,.mdl,.rvc';   /* 이 단추·입력칸·카드를 누를 때는 그리지 않음 */\n"
    if SKIP not in eng: eng = eng.replace(STUB, STUB + SKIP)
    core = open(os.path.join(R, 'g1', 'gas', 'doll-core.js'), encoding='utf-8').read() + '\n' if n == 5 else ''
    js = SP + core + rd('common.js') + '\n' + answers + '\n' + rd('g%d.js' % n)
    tags = ('<script src="gas-games.js?v=%s"></script>\n' % V if L.get('game') else '') + '<script type="module" src="../../live-tv.js?v=%s"></script>\n</body>\n</html>\n' % V
    page = h + '\n' + ''.join(out) + '\n' + chrome + eng + js + start + tags
    page = re.sub(r'\?v=2026[0-9a-z]+', '?v=' + V, page)
    import cover_tags
    page = cover_tags.add(page, V)
    open(os.path.join(R, 'g1', 'gas', 'gas%d.html' % n), 'w', encoding='utf-8').write(page)
    # 문항 파일
    items = {'ox-pre': None}
    js_items = '\n'.join('  %s: %s,' % (json.dumps(k, ensure_ascii=False), v) for k, v in L['items'].items())
    OX = json.dumps([{'t': t, 'a': a} for t, a in L['ox']], ensure_ascii=False)
    f = f'''// {n}차시 「{L['title']}」에서 학생 기기로 보내는 활동과 정답 (tools/build_gas.py가 만듦)
import {{ makeGrade, makeScore }} from '../../items-core.js?v={V}';

export const LESSON_ID = '{lid}';
export const LESSON_TITLE = '기체의 성질 {n}차시 · {L['title']}';

const OX = {OX};
export const ITEMS = {{
  'ox-pre': {{ type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX }},
{js_items}
  'ox-post': {{ type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX }},
  'exit': {{ type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '{L['exit_ph'][0]}' }}, {{ k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }}, {{ k: 'wonder', label: '아직 궁금한 것', ph: '{L['exit_ph'][1]}' }}] }},
}};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
'''
    open(os.path.join(R, 'g1', 'gas', 'gas-%d.items.js' % n), 'w', encoding='utf-8').write(f)
    return 'gas%d.html' % n

if __name__ == '__main__':
    only = sys.argv[2:]
    for L in LESSONS:
        if only and str(L['n']) not in only: continue
        print(build(L), V)
