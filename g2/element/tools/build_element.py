"""2학년 물질의 구성 단원 차시 화면 만들기
사용: python3 g2/element/tools/build_element.py 1 20261223a1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g2/element/src/lessonN.scenes.html,
시뮬레이션은 g2/element/src/lessonN.sims.js 에서 읽어 g2/element/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g2' / 'element' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g2' / 'element' / 'src'
BASE = (R / 'g1' / 'heat' / 'lesson1.html').read_text(encoding='utf-8')
meta = json.loads((SRC / f'lesson{n}.meta.json').read_text(encoding='utf-8'))

# ---------- 틀에서 가져오는 부분이 그대로인지 확인 ----------
for must in ('<div id="stage">', '<div id="kw"></div>', 'function reg(id,o)',
             '/* ---------- 시작: 주소의 #장면.단계 에서 이어 열기 ---------- */'):
    assert must in BASE, f'g1/heat/lesson1.html 의 틀이 바뀌었어요: {must}'

# ---------- 머리(스타일·CSS) ----------
i_stage = BASE.index('<!-- ============ 표지 ============ -->')
i_kw = BASE.index('<div id="kw"></div>')
head = BASE[:i_stage]
head = re.sub(r'<title>.*?</title>', f"<title>{meta['title']}</title>", head)
head = head.replace('<meta name="lesson" content="heat-1">', f'<meta name="lesson" content="{meta["id"]}">')
head = re.sub(r'<!--\n 열 단원.*?-->',
              '<!--\n 물질의 구성 단원 ' + n + '차시 · g2/element/tools/build_element.py 가 만든 파일이에요. 고칠 때는 g2/element/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g2' / 'element' / 'tools'))
import el_scenes
scenes = el_scenes.build_scenes(meta, scenes)
(R / 'g2' / 'element' / f"{meta['id']}.items.js").write_text(el_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'el-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/crN-core.js, 전역 CRN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'el{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'el{k}-core.js').exists() and re.search(rf'\bEL{k}\b', sims))
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (물질의 구성 단원 게임 모음 element-games.js)
if meta.get('game'):
    tail = re.sub(r'<script src="heat-games\.js[^"]*"></script>', f'<script src="heat-games.js?v={V}"></script>', tail)
    assert f'heat-games.js?v={V}' in tail, '게임 스크립트 연결을 찾지 못했어요'
else:
    tail = re.sub(r'<script src="heat-games\.js[^"]*"></script>\n', '', tail)
tail = re.sub(r'(\.\./\.\./live-tv\.js\?v=)\w+', r'\g<1>' + V, tail)
# 정리 화면 모양(루트 endfx.js): 인터넷이 막혀 live-tv.js 가 안 떠도 카드가 열리게 따로도 부른다
tail = re.sub(r'<script type="module" src="\.\./\.\./endfx\.js[^"]*"></script>\n?', '', tail)
# live-tv.js 가 가져오는 endfx.js 와 같은 주소(?v=)로 불러야 한 번만 실행된다 (주소가 다르면 두 번 실행돼 카드가 두 장씩 열렸음)
EV = re.search(r"import '\./endfx\.js\?v=(\w+)'", (R / 'live-tv.js').read_text(encoding='utf-8')).group(1)
tail = tail.replace('</body>', f'<script type="module" src="../../endfx.js?v={EV}"></script>\n</body>')

out = head + scenes + tail
out = out.replace('/g1/heat/', '/g2/element/')
out = out.replace('heat-games.js', 'element-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g2' / 'element' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('element/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('el[0-9]*-core.js'):
    _t = _f.read_text(encoding='utf-8')
    (R / 'g2' / 'element' / _f.name).write_text(_t, encoding='utf-8')

# ---------- 게임 모음 element-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g2' / 'element' / 'element-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {8: '전기가 통하는 것 찾기, 전선의 전자와 수용액의 이온, 곤약 속 색의 이동, 양이온·음이온의 방향, 색 없는 이온, 단원 정리 · 게임 이온 택배 배달(손맛 조준) · 서술 설탕물과 소금물 · 도전 전극 바꾸기 · 정리 카드', 1: '물에 전류를 흘려 두 기체를 모아 성냥불·향불로 확인, 원자·원소·화합물, 입자 모형 카드를 원소와 화합물로 나누기 · 게임 원소? 화합물?(확신 걸기) · 서술 숯이 탈 때 · 도전 섞은 기체와 물 · 정리 카드', 2: '이름 글자로 원소 기호 만들기(대·소문자), 쓰는 방법과 유래(연금술사·돌턴·베르셀리우스), 이름–기호 짝 맞추기 · 게임 뒤죽박죽 기호 괴물(반 협동 보스전) · 서술 C·Ca·Cl · 도전 그림에서 글자로 · 정리 카드', 3: '원자를 모아 붙여 식 만들기, 식을 쓰는 방법, 모형을 보고 식 쓰고 원소·화합물 고르기, 금속·염화 나트륨의 개수비 · 게임 비밀 화학식 수사대(사건 추리) · 서술 물과 과산화 수소 · 도전 CO와 Co · 정리 카드', 4: '원자를 이루는 원자핵·전자, 크기와 질량, 양성자·전자를 끌어 원자 만들기, 양성자 수와 원소의 종류, 원자 심사대 · 게임 원자 조립 조준(손맛 조준) · 서술 태양과 행성 비유 · 도전 양성자와 전자 빼기 · 정리 카드', 5: '원자 번호, 원소 카드 1~20 놓기, 주기와 족, 118개 주기율표, 자리 찾기 임무 · 게임 빈칸 주소 확신 걸기 · 서술 1족 원소 · 도전 119번 원소 · 정리 카드', 7: '물질 모형을 세 무리로 나누기, 원자·분자·이온, 전자를 끌어 떼고 붙이기, 모형을 보고 이온 기호 쓰기 · 게임 전자 먹보를 잡아라(반 협동 보스전) · 서술 나트륨 이온이 되는 과정 · 도전 염화 칼슘의 개수비 · 정리 카드', 6: '원소 카드를 성질에 따라 두 무리로 모으고 새 원소 예상, 1족 금속 관찰 영상, 18족의 쓰임, 같은 족과 성질 · 게임 원소 X의 가족 찾기(사건 추리) · 서술 석유 속 보관 · 도전 루비듐 · 정리 카드'}
cards = ''
for f in sorted((R / 'g2' / 'element' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>물질의 구성 · 차시 목록</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<style>
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:'Pretendard Variable',Pretendard,system-ui,sans-serif;background:#000;color:#f5f5f7;word-break:keep-all;-webkit-font-smoothing:antialiased}}
.wrap{{max-width:1080px;margin:0 auto;padding:56px 24px 80px}}
.tag{{color:#a1a1a6;font-size:17px}}
h1{{font-size:48px;font-weight:700;letter-spacing:-.02em;margin-top:6px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin-top:36px}}
a.c{{display:block;background:#1c1c1e;border-radius:20px;padding:24px;color:inherit;text-decoration:none;transition:background .2s}}
a.c:hover{{background:#2c2c2e}}
a.c .n{{color:#2997ff;font-size:15px;font-weight:600}}
a.c .t{{font-size:26px;font-weight:700;margin-top:6px}}
a.c .p{{color:#a1a1a6;font-size:15px;margin-top:8px}}
.row{{display:flex;gap:12px;flex-wrap:wrap;margin-top:36px}}
.row a{{color:#2997ff;background:#1c1c1e;border-radius:999px;padding:12px 20px;text-decoration:none;font-size:16px}}
.note{{color:#8e8e93;font-size:14px;margin-top:28px;line-height:1.7}}
</style>
</head>
<body>
<div class="wrap">
  <div class="tag">과학 2학년 · Ⅳ. 물질의 구성</div>
  <h1>차시 목록</h1>
  <div class="grid">
{cards}
  </div>
  <div class="row">
    <a href="../../student.html">학생 입장 화면</a>
    <a href="../../remote.html">선생님 리모컨</a>
    <a href="../../records.html">수업 기록</a>
    <a href="../../lessons.html">차시 목록</a>
  </div>
  <p class="note">수업 화면에서 「수업 연결」을 누르면 입장 코드가 생겨요. 같은 시간에 다른 차시로 넘어가도 입장 코드는 그대로라 학생들은 다시 들어올 필요가 없어요.</p>
</div>
</body>
</html>
'''
(R / 'g2' / 'element' / 'index.html').write_text(idx, encoding='utf-8')
print('element/index.html')
