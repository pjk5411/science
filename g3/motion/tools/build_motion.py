"""3학년 운동과 에너지 단원 차시 화면 만들기
사용: python3 g3/motion/tools/build_motion.py 1 20261225b1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g3/motion/src/lessonN.scenes.html,
시뮬레이션은 g3/motion/src/lessonN.sims.js 에서 읽어 g3/motion/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g3' / 'motion' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g3' / 'motion' / 'src'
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
              '<!--\n 운동과 에너지 단원 ' + n + '차시 · g3/motion/tools/build_motion.py 가 만든 파일이에요. 고칠 때는 g3/motion/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g3' / 'motion' / 'tools'))
import mv_scenes
scenes = mv_scenes.build_scenes(meta, scenes)
(R / 'g3' / 'motion' / f"{meta['id']}.items.js").write_text(mv_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'mv-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/srN-core.js, 전역 SRN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'mv{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'mv{k}-core.js').exists() and re.search(rf'\bMV{k}\b', sims))
# 완성 화면 기준(2026-12-29): 그림 파일 자동차(car.png)는 1차시 화면에만 들어가 있고, 2~8차시 화면은 코드로 그린 자동차다.
# src/mv1-core.js(태블릿도 씀)는 그대로 두고 2~8차시 화면에 넣을 때만 뺀다. 2~8차시에도 넣으려면 이 묶음을 지운다.
# 보이는 차이는 2차시 수레뿐이다(3~8차시는 자동차를 그리지 않음).
if n != '1' and re.search(r'\bMV1\b', sims):
    core, k1 = re.subn(r"  var CAR1_IMG = new Image\(\);[^\n]*\n", '', core)
    core, k2 = re.subn(r"    if \(CAR1_IMG\.complete && CAR1_IMG\.naturalWidth\) \{\n.*?\n    \}\n", '', core, flags=re.S)
    assert k1 == 1 and k2 == 1, 'mv1-core.js 의 자동차 그림 부분이 바뀌었어요'
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (운동과 에너지 단원 게임 모음 motion-games.js)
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
out = out.replace('/g1/heat/', '/g3/motion/')
out = out.replace('heat-games.js', 'motion-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g3' / 'motion' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('motion/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('mv[0-9]*-core.js'):
    _t = _f.read_text(encoding='utf-8')
    (R / 'g3' / 'motion' / _f.name).write_text(_t, encoding='utf-8')

# ---------- 게임 모음 motion-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g3' / 'motion' / 'motion-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '1초마다 가방의 위치 재기, 점을 끌어 그래프 그리기, 수레를 끌어 그래프 만들기, 생활 속 예 · 게임 그래프대로 달려라(손맛 조준) · 서술 두 무빙워크 · 도전 1초 사이에는 · 정리 카드',
        2: '빗면의 수레 위치를 매초 재기, 점을 끌어 속력 그래프 만들기, 알짜힘 방향 바꿔 보기, 생활 속 예 · 게임 속력 확신 걸기 · 서술 에어 로켓 · 도전 이동 거리 · 정리 카드',
        3: '공기를 빼고 쇠공·깃털 떨어뜨리기, 1초마다 위치 읽기, 점을 끌어 속력 그래프 만들기, 질량·공기 저항·진공과 무중력 · 게임 낙하 장소 수사대(사건 추리) · 서술 달의 자유 낙하 · 도전 낙하산 · 정리 카드',
        4: '밀차를 끌어 상자 밀기, 인형 뽑기 집게가 한 일, 추를 들어 올려 말뚝 박기, 일이 0인 경우·일과 에너지 · 게임 멈춤 괴물 움직이기(반 협동 보스전) · 서술 옆으로 옮기는 집게 · 도전 마찰 있는 바닥 · 정리 카드',
        5: '질량과 힘을 재며 들어 올리기, 추의 질량·높이를 바꿔 말뚝 박기, 0 m를 옮겨 보기, 비례 관계와 기준면 · 게임 딱 그 높이까지(손맛 조준) · 서술 선반 위 화분 · 도전 비탈길 · 정리 카드',
        6: '수레가 자를 밀기, 속력을 재어 중력이 한 일과 운동 에너지 비교하기, 질량·속력과 운동 에너지 · 게임 에너지 확신 걸기 · 서술 질량이 다른 두 공 · 도전 속력 2배와 낙하 거리 · 정리 카드',
        7: '던져 올린 공의 두 에너지, 자유 낙하 쇠구슬의 에너지 합, 마찰이 없을 때와 있을 때 · 게임 마찰 괴물 물리치기(반 협동 보스전) · 서술 던져 올린 공 · 도전 낮아지는 그네 · 정리 카드',
        8: '줄에 매단 추의 가장 높은 곳 예측, 폭죽의 높이 예측, 식으로 미리 알기, 단원 한눈에 · 게임 폭죽 높이 맞추기(손맛 조준) · 서술 폭죽을 더 높이 · 도전 더 높은 언덕 · 정리 카드'}
cards = ''
for f in sorted((R / 'g3' / 'motion' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>운동과 에너지 · 차시 목록</title>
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
  <div class="tag">과학 3학년 · Ⅳ. 운동과 에너지</div>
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
(R / 'g3' / 'motion' / 'index.html').write_text(idx, encoding='utf-8')
print('motion/index.html')
