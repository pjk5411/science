"""수권과 해수의 순환 단원 차시 화면 만들기
사용: python3 g3/ocean/tools/build_ocean.py 1 20261220o1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g3/ocean/src/lessonN.scenes.html,
시뮬레이션은 g3/ocean/src/lessonN.sims.js 에서 읽어 g3/ocean/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g3' / 'ocean' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g3' / 'ocean' / 'src'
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
              '<!--\n 수권과 해수의 순환 단원 ' + n + '차시 · g3/ocean/tools/build_ocean.py 가 만든 파일이에요. 고칠 때는 g3/ocean/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g3' / 'ocean' / 'tools'))
import oc_scenes
scenes = oc_scenes.build_scenes(meta, scenes)
(R / 'g3' / 'ocean' / f"{meta['id']}.items.js").write_text(oc_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'oc-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/ocN-core.js, 전역 OCN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'oc{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'oc{k}-core.js').exists() and re.search(rf'\bOC{k}\b', sims))
# 세계 해안선(src/oc-world.js, 전역 OCW): sims 나 core 가 쓸 때만 넣는다
if re.search(r'\bOCW\b', sims + core):
    # 장면 코드는 함수 안에 들어가므로 core 가 찾는 window.OCW 로도 걸어 둔다 (2026-12-20, 3차시 교사 화면 육지가 안 그려지던 것 고침)
    core = (SRC / 'oc-world.js').read_text(encoding='utf-8') + '\nwindow.OCW=OCW;\n' + core
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (수권과 해수의 순환 단원 게임 모음 ocean-games.js)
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
out = out.replace('/g1/heat/', '/g3/ocean/')
out = out.replace('heat-games.js', 'ocean-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g3' / 'ocean' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('ocean/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in list(SRC.glob('*-core.js')) + [SRC / 'oc-world.js']:
    (R / 'g3' / 'ocean' / _f.name).write_text(_f.read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 게임 모음 ocean-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g3' / 'ocean' / 'ocean-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '바다 쓰레기는 왜 한곳에 모일까(단원 문제), 겉보기에 같은 두 물을 증발 접시로 구별, 수권을 이루는 다섯 가지 물, 기준을 바꿔 가며 물 카드 분류, 지구의 물 1만 방울 나누기, 돋보기로 보는 지하수 · 게임 이 물은 누구?(사건 추리) · 서술 물이 많은데 왜 부족할까 · 도전 빙하가 녹으면 · 정리 카드',
        2: '틀어 둔 수돗물, 수자원과 생활·농업·공업 용수, 물 카드를 쓰는 곳에 잇는 물 쓰임 지도, 바로 쓸 수 있는 담수 100칸(지하수 98.7 %), 비·땅 표면·펌프를 바꾸는 마을 우물 단면, 하천과 땅속의 오염 비교, 빗물 저금통, 실천 공유판 · 게임 마을 우물 지키기(손맛 조준) · 서술 빗물 저금통 · 도전 해수 담수화 · 정리 카드',
        3: '해파리의 말(더 깊은 곳으로), 수온계를 끌어 재는 세계 해수면 수온 지도와 등수온선, 손전등 햇빛 다발로 보는 위도별 태양 에너지(거리 아님), 혼합층·수온 약층·심해층, 수온계를 내려 깊이별 수온 그래프 그리고 층 나누기 · 게임 바다 수온 탐정(사건 추리) · 서술 적도가 따뜻한 까닭 · 도전 심해층 수온이 위도와 관계없는 까닭 · 정리 카드',
        4: '바다를 수조로 옮기기(적외선등=태양 복사 에너지, 선풍기=바람), 수조 두 개 동시 실험(등만 / 등 + 선풍기, 선풍기 거리로 바람 세기, 깊이 1~13 cm 수온 그래프·받은 열 합계), 바람은 식히지 않고 섞는다, 해와 바람을 끌어 만드는 동해의 여름·겨울 수온 분포 · 게임 혼합층 조준(손맛 조준) · 서술 선풍기가 물을 식혔다는 친구 · 도전 여름·겨울 수온 약층 위아래 차이 · 정리 카드',
        5: '바닷물과 소금물의 맛, 바닷물 1000 g 을 증발 접시에서 날려 보내기(남은 염류), 염류와 염분(psu), 해·비구름·강 수문·빙하를 끌어 바꾸는 바닷물 한 덩이의 염분(염류 35 g 그대로), 위도 자로 읽는 강수량·증발량과 염분 지도 · 게임 더 짠 바다 확신 걸기(확신 걸기) · 서술 북극 빙하가 녹으면 · 도전 절반 증발시킨 바닷물 · 정리 카드',
        6: '오늘의 해양 정보, 측정기를 끌어 재는 동해·황해·남해 관측소 아홉 곳의 수온·염분(예시값)과 바다별 비교·수온/염분 지도·주변 지형(큰 강), 한강·금강·양쯔강 수문으로 바꾸는 하구 근처 염분, 세 바다의 특징(위도·강물·깊이), 오늘의 실제 바다 자료와 비교 · 게임 어느 바다일까? 바다 탐정(사건 추리) · 서술 양쯔강 물과 제주 · 도전 장마철 황해 염분 · 정리 카드',
        7: '바다를 건넌 유리병, 선풍기를 끌어 바람을 일으키는 수조와 셀로판지(바람 방향·바람 끄기·벽돌 육지), 해류가 생기는 까닭(대기 대순환의 무역풍·편서풍), 실제 해안선 북태평양에 바람 손잡이로 바람 불기(자전 없는 단순 모형), 북태평양 아열대 순환 네 해류, 같은 위도 서쪽·동쪽 수온 재기와 난류·한류 카드 · 게임 해류 확신 걸기(확신 걸기) · 서술 바람이 하루 멈추면 · 도전 남태평양 순환 방향 · 정리 카드',
        8: '단원 처음의 질문(바다 쓰레기), 바람 손잡이로 해류 세기를 바꾸며 보는 위도별 해수면 수온(열을 옮김, 평균은 그대로), 해류의 역할(에너지 재분배·기후), 쓰레기를 띄워 보는 해류 길과 관측된 쓰레기 모이는 곳·수거 장치, 우리 바다와 쿠로시오에서 갈라진 따뜻한 해류, 단원 문제 해결하기 · 게임 바다 대청소 보스전(반 협동 보스전) · 서술 해류가 순환하지 않는다면 · 도전 멕시코 만류가 약해지면 · 정리 카드'}
cards = ''
for f in sorted((R / 'g3' / 'ocean' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>수권과 해수의 순환 · 차시 목록</title>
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
  <div class="tag">과학 3학년 · Ⅲ. 수권과 해수의 순환</div>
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
(R / 'g3' / 'ocean' / 'index.html').write_text(idx, encoding='utf-8')
print('ocean/index.html')
