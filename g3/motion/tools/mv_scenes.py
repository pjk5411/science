"""운동과 에너지 단원 차시마다 되풀이되는 장면과 학생 문항(items.js)을 meta.json 한 곳에서 만든다.
(별과 우주 단원 g2/star/tools/sr_scenes.py 를 옮긴 것)
장면 원본(lessonN.scenes.html)에는 차시 고유 장면만 쓰고, 예상하기·확인 문제 자리에 표시를 둔다.
   <!--PREDICT-->       예상하기 장면
   <!--Q:q-아이디-->     확인 문제 장면
"""
import json

COPY = '<div class="copy">© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</div>'
GRADE = '과학 3학년 · Ⅳ. 운동과 에너지'


def card_row(k, text, ans, lv, fs=None):
    a = f'<span class="qa acc" style="font-size:{40 if len(ans) < 3 else 34}px">{ans}</span>' if ans is not None else ''
    f = f'font-size:{fs}px;' if fs else ''
    return (f'<div class="card" style="padding:18px 36px;margin-bottom:14px"><div class="mid" style="{f}display:flex;gap:18px;align-items:baseline">'
            f'<b style="color:var(--acc)">{k}</b><span style="flex:1">{text}</span>{a}</div><div class="lv" {lv}></div></div>')


def head_scenes(m):
    n, c = m['n'], m['cover']
    out = f'''
<!-- ============ 표지 ============ -->
<section class="scene s-black" id="sc-cover" data-title="표지 · {n}차시 {m['short']}">
  <canvas id="coverCv" class="abs" style="left:0;top:0;width:1920px;height:1080px"></canvas>
  <div class="abs" style="left:120px;top:150px;width:900px;text-shadow:0 4px 24px rgba(0,0,0,.8)">
    <div class="mid mute">{GRADE} · {n}차시</div>
    <div style="font-size:{c.get('size', 130)}px;font-weight:700;letter-spacing:-.03em;line-height:1.1;margin-top:30px">{c['title']}</div>
  </div>
  <div class="abs card" style="left:190px;top:740px;width:1390px;padding:30px 48px;background:rgba(18,18,20,.82);backdrop-filter:blur(6px)">
    <div class="mid mute">생각 열기</div>
    <div class="big" style="margin-top:12px;font-size:50px;color:#FFD60A">{c['hook']}</div>
  </div>
  {COPY}
  <div class="script">{c['script']}</div>
</section>

<!-- ============ 입장 ============ -->
<section class="scene s-black" id="sc-join" data-title="입장 · 태블릿으로 들어와요">
  <div class="head"><div class="tag">수업 입장</div><h1>태블릿으로 들어와요</h1></div>
  <div class="abs" style="left:120px;top:250px;width:520px;height:520px;padding:30px;background:#fff;border-radius:24px"><img id="joinQr" alt="입장 QR 코드" style="width:460px;height:460px;visibility:hidden"></div>
  <div class="abs" style="left:740px;top:250px;width:1060px">
    <div class="mid mute">입장 코드</div>
    <div id="joinCode" style="font-size:220px;font-weight:700;letter-spacing:.08em;line-height:1.05">----</div>
    <div class="mid" id="joinUrl" style="margin-top:16px;color:var(--acc)"></div>
    <div class="big" style="margin-top:40px"><span id="joinCount">0</span>명 들어왔어요</div>
    <div class="mid mute" id="joinHint" style="margin-top:14px"></div>
  </div>
  <div class="abs mid mute" style="left:120px;top:820px;width:1680px">질문은 언제든 태블릿의 「질문하기」로 보내요. TV에는 이름 없이 떠요.</div>
  {COPY}
  <div class="script">태블릿을 켜고 QR을 찍거나 주소로 들어오세요. 입장 코드 4자리와 학번을 넣으면 돼요. 궁금한 게 생기면 「질문하기」로 보내 주세요.</div>
</section>
'''
    out += ox_scene(m, 'pre')
    g = m['goal']
    out += f'''
<!-- ============ 오늘의 질문 ============ -->
<section class="scene s-gray" id="sc-goal" data-title="오늘의 질문 · 학습 목표">
  <div class="head"><div class="tag">오늘의 질문</div><h1>오늘 수업이 끝나면 이것을 알 수 있어요</h1></div>
  <div class="abs card" style="left:120px;top:290px;width:1680px;padding:40px 48px"><div class="big" style="font-size:52px">{g['q']}</div></div>
  <div class="abs card st" data-s="1" style="left:120px;top:520px;width:820px"><div class="mute mid">학습 목표 1</div><div class="big" style="margin-top:10px">{g['g'][0]}</div></div>
  <div class="abs card st" data-s="2" style="left:980px;top:520px;width:820px"><div class="mute mid">학습 목표 2</div><div class="big" style="margin-top:10px">{g['g'][1]}</div></div>
  {COPY}
  <div class="script">오늘의 질문은 이거예요. {g['q']} (1단계) 첫째, {g['g'][0]} (2단계) 둘째, {g['g'][1]}</div>
</section>
'''
    return out


def ox_scene(m, when):
    pre = when == 'pre'
    # big: 뒷자리에서도 보이게 글자를 키운 차시 (meta.json "big": true, 지금은 2차시만)
    rows = ''.join(card_row(i + 1, s[0], None if pre else ('O' if s[1] else 'X'), f'data-i="{i}"', 38 if m.get('big') else None) for i, s in enumerate(m['ox']))
    ans = ', '.join(f"{i + 1}번 {'O' if s[1] else 'X'}" for i, s in enumerate(m['ox']))
    return f'''
<!-- ============ 내 생각 점검 (수업 {'전' if pre else '후'}) ============ -->
<section class="scene s-light" id="sc-ox-{when}" data-title="내 생각 점검 · 수업 {'전' if pre else '후'}" data-push="ox-{when}">
  <div class="head"><div class="tag">0 내 생각 점검 · 수업 {'전' if pre else '후'}</div><h1>{'O일까, X일까?' if pre else '이제 다시 풀어 볼까요?'}</h1></div>
  <div class="abs" style="left:120px;top:270px;width:1680px">{rows}</div>
  {'' if pre else '<div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>'}
  {COPY}
  <div class="script">{'오늘 배울 내용을 미리 생각해 봐요. 정답을 맞히는 게 목적이 아니에요. 지금 생각 그대로 태블릿에서 O, X를 골라 주세요.' if pre else '수업 처음에 풀었던 문장을 다시 풀어 봐요. 태블릿으로 제출해요. (결과 보기를 누르면 수업 전과 비교돼요.) 정답은 ' + ans + '.'}</div>
</section>
'''


def predict_scene(m):
    n, p = m['n'], m['predict']
    rows = ''.join(card_row(c[0], c[1], c[3], f'data-k="{c[0]}"') for c in p['cards'])
    return f'''
<!-- ============ 예상하기 ============ -->
<section class="scene s-light" id="sc-predict" data-title="{n} · 예상하기 · {p['h1'].rstrip('?')}" data-sec="{n}" data-push="{p.get('id', 'predict-straw')}">
  <div class="head"><div class="tag">{n} {m['short']} · 예상하기</div><h1>{p['h1']}</h1></div>
  <div class="abs" style="left:120px;top:270px;width:1680px">{rows}</div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  {COPY}
  <div class="script">{p['script']}</div>
</section>
'''


def q_scene(m, qid, last):
    n, q = m['n'], m['q'][qid]
    sv = q.get('svg')
    top = 236 + (60 if len(q['q']) > 44 else 0)
    big = m.get('big')
    qsize = q.get('qsize', 42 if len(q['q']) <= 32 else (40 if big else 34))
    if sv:
        w, h = sv
        sy = top + (120 if len(q['q']) > 44 else 80)
        body = f'<svg id="{q.get("svgid", "sv-" + qid)}" class="abs" style="left:{120 + (1680 - w) // 2}px;top:{sy}px" width="{w}" height="{h}" viewBox="0 0 {w} {h}"></svg>'
        otop = sy + h + 20
    else:
        body, otop = '', top + 150
    grid = q.get('grid', bool(sv))
    opts, ost = '', ' style="font-size:36px"' if big else ''
    for i, o in enumerate(q['opts']):
        ok = i == q['a']
        mark = '<span class="hl qa"></span><span class="mark qa">정답</span>' if ok else ''
        # 보기 글이 칸을 넘어 두 줄로 겹치거나 「정답」 표시와 닿지 않게 글자 크기를 줄임 (2026-12-21)
        import re as _re
        plain = _re.sub(r'<[^>]+>', '', o)
        est = sum(.56 if (c.isascii() or c in '·–—°³') else 1.0 for c in plain)
        fs0 = 36 if big else 34
        avail = (832 if grid else 1680) - 88 - (240 if ok else 130)
        fs = fs0 if est * fs0 <= avail else max(26, int(fs0 * avail / (est * fs0)))
        ost_i = ost if fs == fs0 else f' style="font-size:{fs}px"'
        opts += f'<div class="opt sm"{ost_i}>{o}{mark}<span class="lv" style="position:absolute;right:{150 if ok else 40}px;top:0;font-size:28px;color:var(--mute)" data-i="{i}"></span></div>'
    lay = 'display:grid;grid-template-columns:1fr 1fr;gap:16px' if grid else 'display:flex;flex-direction:column;gap:14px'
    return f'''
<!-- ============ 확인 문제 · {qid} ============ -->
<section class="scene s-dark" id="sc-{qid}" data-title="{n} · 문제로 확인하기 · {q['name']}" data-sec="{n}" data-push="{qid}"{' data-qcheck' if last else ''}>
  <div class="head"><div class="tag">확인 문제</div><h1>{q.get('h1', '문제로 확인하기')}</h1></div>
  <div class="abs" style="left:120px;top:{top - 10}px;width:1560px;font-size:{qsize}px;line-height:1.45">{q['q']}</div>
  {body}
  <div class="abs" style="left:120px;top:{otop}px;width:1680px;{lay}">{opts}</div>
  <div class="abs card qa" style="transition-delay:.4s;left:190px;top:{otop + (2 if grid else 4) * 84 + (1 if grid else 3) * 14 + 18}px;width:1390px;padding:16px 40px">
    <div style="font-size:{32 if big else 27}px;line-height:{1.4 if big else 1.45}">{q['exp']}</div>
  </div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  {COPY}
  <div class="script">{q['script']}</div>
</section>
'''


def game_scene(m, g):
    n = m['n']
    b = g.get('boss')   # 반 협동 보스전(공통 틀): TV 보스 체력 게이지 · 모둠 나눔은 live-tv.js 가 그림
    battr = (f' data-boss data-boss-hp="{b.get("hp", 4)}" data-boss-teams="{b.get("teams", 3)}" data-boss-name="{b["name"]}" data-boss-fin="{b.get("fin", "")}" data-boss-team-note="{b.get("note", "")}"' if b else '')
    return f'''
<!-- ============ 게임 · {g['title']} ============ -->
<section class="scene s-black" id="sc-game" data-title="{n} · 게임 {g['title']}" data-sec="{n}" data-tries="1,2,3" data-game="{g['id']}"{battr}>
  <div class="head"><div class="tag">{n} {m['short']} · 게임</div><h1><span class="mtag">GAME</span>{g['title']}</h1></div>
  <div class="abs nonav gm" data-game="{g['id']}"{' data-big="1"' if m.get('big') else ''}{(' data-stw="%d"' % g['stage']) if g.get('stage') else ''} style="left:120px;top:228px;width:1680px;height:760px"></div>
  <div class="abs lvb" data-k="board" style="{'left:1384px;top:600px;width:416px' if g.get('stage') else 'left:190px;top:862px;width:1030px'};z-index:3"></div>
  {COPY}
  <div class="script">{g['script']} {'(태블릿으로 보내면 반 전체가 한 보스와 싸워요. 보낼 때 기회 수를 고르세요. 진행 중에는 TV에 보스 체력과 모둠이 뜨고, 회수하면 기록이 좋은 다섯 명이 이름으로 떠요.)' if b else '(태블릿으로 보내면 한 사람씩 해요. 보낼 때 기회 수를 고르세요. 기록이 좋은 다섯 명이 여기 이름으로 떠요.)'}</div>
</section>
'''


def tail_scenes(m):
    n, w, e, g = m['n'], m['write'], m['end'], m.get('game')
    out = ''
    if g:
        out += game_scene(m, g)
    if m.get('big'):   # 글자 34px, 여백을 줄이고 상자를 키움 (오른쪽 상자 아래 끝 850: 쪽수·도구 버튼 위)
        box = 'top:236px;width:820px;height:614px;padding:28px 30px'
        lab, txt = '<div class="mute" style="font-size:28px;line-height:1.3">{}</div>', 'font-size:34px;line-height:1.45'
        wcard = lambda k, t, x: (f'<div class="abs card" style="left:{x}px;{box}">' + lab.format(k) +
                                 f'<div style="{txt};margin-top:8px">{t[0]}</div><div class="qa" style="{txt};margin-top:20px;color:var(--acc)">{t[1]}</div></div>')
        wbody = wcard('서술', w['s'], 120) + '\n  ' + wcard('도전', w['c'], 980)
    else:
        wbody = f'''<div class="abs card" style="left:120px;top:270px;width:820px;height:580px">
    <div class="mute mid">서술</div><div class="mid" style="margin-top:10px">{w['s'][0]}</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)">{w['s'][1]}</div>
  </div>
  <div class="abs card" style="left:980px;top:270px;width:820px;height:580px">
    <div class="mute mid">도전</div><div class="mid" style="margin-top:10px">{w['c'][0]}</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)">{w['c'][1]}</div>
  </div>'''
    out += f'''
<!-- ============ 서술 · 도전 ============ -->
<section class="scene s-gray" id="sc-write" data-title="{n} · 서술 · 도전" data-sec="{n}">
  <div class="head"><div class="tag">확인 문제 · 서술 · 도전</div><h1>내 말로 써 보세요</h1></div>
  {wbody}
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">예시 답 보기</button></div>
  {COPY}
  <div class="script">서술과 도전 문제는 활동지에 직접 써요. 2~3분 줄게요. (예시 답 보기를 누르면 예시가 나와요.)</div>
</section>
'''
    out += ox_scene(m, 'post')
    num = ['①', '②', '③', '④', '⑤']
    cards = ''
    for i, (a, b) in enumerate(e['cards']):
        cards += (f'<div class="card st" data-s="{i + 1}">'
                  f'<div class="ech"><span class="ect">{a}</span><span class="echv">＋</span></div>'
                  f'<div class="ecb"><canvas class="endc" data-w="496" data-h="300" style="width:496px;height:300px"></canvas>'
                  f'<div>{b}</div></div></div>')
    out += f'''
<!-- ============ 정리 · 오늘 배운 것 (모양·동작은 루트 endfx.js) ============ -->
<section class="scene s-black" id="sc-end" data-title="정리 · 오늘 배운 것" data-push="exit">
  <div class="head"><div class="tag">정리</div><h1>오늘 배운 것</h1></div>{END_BIG if m.get('big') else (END_TIGHT if m.get('endtight') else '')}
  <div class="abs nonav" style="left:120px;top:215px;width:1680px;display:grid;grid-template-columns:repeat({len(e['cards'])},1fr);gap:22px;align-items:start">{cards}</div>
  <div class="abs card st" data-s="{len(e['cards']) + 1}" style="left:190px;top:848px;width:1390px;padding:14px 44px">
    <div class="mute mid">{e.get('nextlabel', '다음 시간 궁금증')}</div>
    <div class="big" style="margin-top:4px;color:#FFD60A">{e['next']}</div>
  </div>
  {COPY}
  <div class="script">{e['script']}</div>
</section>
'''
    return out


# 정리 카드 개조식 (big 차시): 카드 설명에 <div class="bl">• …</div>, 반응식은 <div class="bl eq">• …</div> 한 줄에 하나.
# endfx.js 의 !important 크기보다 뒤에 오고 더 구체적인 선택자로 덮는다. bigtext 가 키우지 않도록 크기는 !important.
END_BIG = ('''
  <style>#sc-end.scene .card.st .ech{padding:18px 18px;gap:10px}
  #sc-end.scene .card.st .ech .ect{font-size:38px!important;white-space:normal}
  #sc-end.scene .card.st .ech .echv{font-size:30px}
  #sc-end.scene .card.st .ecb{padding-left:14px;padding-right:14px}
  #sc-end.scene .card.st .ecb .bl{font-size:36px!important;line-height:1.35!important;padding-left:.9em;text-indent:-.9em}
  #sc-end.scene .card.st .ecb .bl.eq{font-size:32px!important;white-space:nowrap;padding-left:0;text-indent:0;margin-top:4px}</style>''')


# 카드 제목이 길 때(meta "endtight": true): 제목줄 여백을 줄이고 한 줄로
END_TIGHT = ('''
  <style>#sc-end.scene .card.st .ech{padding:18px 18px;gap:10px}
  #sc-end.scene .card.st .ech .ect{font-size:36px!important;white-space:normal}
  #sc-end.scene .card.st .ech .echv{font-size:30px}</style>''')



import re as _re

def _div_end(sec, i):
    """sec[i] 에서 시작하는 <div ...> 의 짝이 되는 </div> 끝 위치"""
    d = 0
    for m in _re.finditer(r'<div\b|</div>', sec[i:]):
        d += 1 if m.group(0) == '<div' else -1
        if d == 0:
            return i + m.end()
    return len(sec)


WIDE_CSS = """
  <style>.wxfoot{display:flex;flex-direction:column;gap:8px}
  .wxfoot>.mute{font-size:22px!important;line-height:1.3!important}
  .wxstack{display:grid;grid-template-columns:1fr!important}
  .wxstack>.card{grid-area:1/1;align-self:start}
  .wxstack>.card>div{font-size:26px!important;line-height:1.32!important}
  .wxstack>.card.st.on~.card.st.on{opacity:0!important;pointer-events:none}</style>"""


def widen_sim(body):
    """시뮬레이션 장면(그림판 data-sc=.80)을 더 크게 (2026-12-17)
    2026-12-19 겹침 고침: 그림판 .87(974×661, 아래 끝 869), 오른쪽 칸은 무대 y 850 위에서 끝(쪽수·도구 버튼 자리 비움),
    설명 줄과 힌트·정답 카드는 그림판 아래 한 묶음(.wxfoot)으로 차례로 쌓고, 힌트·정답은 한 칸에 겹쳐 새 카드가 앞 카드를 가림(.wxstack)."""
    def one(m):
        sec = m.group(0)
        if 'data-sc=".80"' not in sec:
            return sec
        sec = sec.replace('data-sc=".80" style="left:190px;top:226px;', 'data-sc=".87" style="left:100px;top:208px;')
        sec = _re.sub(r'left:1110px;top:(\d+)px;width:690px', lambda q: 'left:1110px;top:%dpx;width:700px' % (int(q.group(1)) - 18), sec)
        sec = sec.replace('width:700px;height:624px', 'width:700px;height:642px')
        foot = []
        for pat in (r'<div class="abs mute" style="left:190px;top:(?:830|848|858|870)px;width:(?:700|880|900|1390)px;?',
                    r'<div class="abs nonav" style="left:190px;top:(?:848|870|930)px;width:1390px;display:grid;grid-template-columns:[^;"]+;'):
            q = _re.search(pat, sec)
            if not q:
                continue
            e = _div_end(sec, q.start())
            foot.append((q.start(), e))
        if not foot:
            return sec
        foot.sort()
        parts = []
        for st, e in foot:
            d = sec[st:e]
            if 'display:grid' in d:
                inner_s = d.index('>') + 1
                cards, j = [], inner_s
                while True:
                    k = d.find('<div class="card', j)
                    if k < 0 or k >= len(d) - 6:
                        break
                    ke = _div_end(d, k)
                    cards.append(d[k:ke]); j = ke
                d = '<div class="wxstack" style="gap:0">' + ''.join(reversed(cards)) + '</div>'
            else:
                d = _re.sub(r'^<div class="abs mute" style="[^"]*"', '<div class="mute"', d)
            parts.append(d)
        for st, e in reversed(foot):
            sec = sec[:st] + sec[e:]
        blk = '<div class="abs nonav wxfoot" style="left:136px;top:875px;width:938px">' + ''.join(parts) + '</div>'
        sec = sec.replace('</section>', '  ' + blk + '\n</section>')
        return sec
    out = _re.sub(r'<section\b.*?</section>', one, body, flags=_re.S)
    return out + (WIDE_CSS if 'wxfoot' in out else '')


def build_scenes(m, body):
    qs = list(m.get('q', {}).keys())
    body = body.replace('<!--PREDICT-->', predict_scene(m))
    for i, qid in enumerate(qs):
        body = body.replace(f'<!--Q:{qid}-->', q_scene(m, qid, i == len(qs) - 1))
    after = ''
    if '<!--AFTER-->' in body:           # 정리 장면 뒤에 놓을 장면 (예: 교육과정 밖 도전)
        body, after = body.split('<!--AFTER-->', 1)
    tail = tail_scenes(m)
    if '<!--WRAP-->' in body:            # 단원 정리 장면: 서술·도전 뒤, 「내 생각 점검(수업 후)」 앞에 놓음
        body, wrap = body.split('<!--WRAP-->', 1)
        mark = '\n<!-- ============ 내 생각 점검 (수업 후)'
        assert mark in tail, '단원 정리를 넣을 자리를 찾지 못했어요'
        tail = tail.replace(mark, wrap + mark, 1)
    return head_scenes(m) + widen_sim(body) + tail + widen_sim(after)


def build_items(m, V):
    J = lambda o: json.dumps(o, ensure_ascii=False)
    ox = [{'t': s[0], 'a': s[1]} for s in m['ox']]
    p = m['predict']
    cards = [{'k': c[0], 't': c[1], 'options': c[2], 'a': [c[3]]} for c in p['cards']]
    sims = m.get('sims') or ([m['sim']] if m.get('sim') else [])
    items = [
        "  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },",
        "  '" + p.get('id', 'predict-straw') + "': " + f"{J({'type': 'predict', 'title': '예상하기 · ' + p['h1'], 'guide': '카드마다 하나씩 골라 보세요.', 'cards': cards})},",
    ]
    for s in sims:
        items.append('  ' + J(s['id']) + ': {"type": ' + J(s['type']) + ', "title": ' + J(s['title']) +
                     ', "guide": ' + J(s['guide']) + ', "target": {"text": ' + J(s['target']) + '}, "ok": ' + s['ok'] + '},')
    for iid, it in m.get('items_extra', {}).items():
        items.append('  ' + J(iid) + ': ' + J(it) + ',')
    for qid, q in m.get('q', {}).items():
        items.append(f"  {J(qid)}: {J({'type': 'choice', 'title': '확인 문제 · ' + q['name'], 'guide': q.get('guide', q['q']), 'choices': q['opts'], 'a': q['a']})},")
    ph = m.get('exit_ph', ['', '', ''])
    items.append("  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },")
    items.append("  'exit': " + J({'type': 'exit', 'title': '나가기 질문', 'guide': '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', 'fields': [
        {'k': 'learn', 'label': '오늘 새로 알게 된 것', 'ph': '예) ' + ph[0]},
        {'k': 'change', 'label': '생각이 바뀐 점', 'ph': '예) ' + ph[1]},
        {'k': 'wonder', 'label': '아직 궁금한 것', 'ph': '예) ' + ph[2]}]}) + ',')
    return f"""// 운동과 에너지 {m['n']}차시 「{m['short']}」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson{m['n']}.meta.json 으로 만듦)
import {{ makeGrade, makeScore }} from '../../items-core.js?v={V}';

export const LESSON_ID = '{m['id']}';
export const LESSON_TITLE = '{m['title']}';

const OX = {J(ox)};
export const ITEMS = {{
""" + '\n'.join(items) + """
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
"""
