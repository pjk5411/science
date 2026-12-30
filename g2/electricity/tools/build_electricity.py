"""전기 단원 차시 화면 만들기
사용: python3 g2/electricity/tools/build_electricity.py 1 20261203a   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g2/electricity/src/lessonN.scenes.html,
시뮬레이션은 g2/electricity/src/lessonN.sims.js 에서 읽어 g2/electricity/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g2' / 'electricity' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g2' / 'electricity' / 'src'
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
              '<!--\n 전기 단원 ' + n + '차시 · g2/electricity/tools/build_electricity.py 가 만든 파일이에요. 고칠 때는 g2/electricity/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g2' / 'electricity' / 'tools'))
import ee_scenes
scenes = ee_scenes.build_scenes(meta, scenes)
(R / 'g2' / 'electricity' / f"{meta['id']}.items.js").write_text(ee_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'ee-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
core = ''
if 'EEInd' in sims:
    core += (SRC / 'induction-core.js').read_text(encoding='utf-8') + '\n'
if 'EECirc' in sims:
    core += (SRC / 'circuit-core.js').read_text(encoding='utf-8') + '\n'
if 'EEOhm' in sims:
    core += (SRC / 'ohm-core.js').read_text(encoding='utf-8') + '\n'
if 'EEOhm5' in sims:
    core += (SRC / 'ohm5-core.js').read_text(encoding='utf-8') + '\n'
if 'EEConn6' in sims:
    core += (SRC / 'conn6-core.js').read_text(encoding='utf-8') + '\n'
if 'EEBill7' in sims:
    core += (SRC / 'bill7-core.js').read_text(encoding='utf-8') + '\n'
if 'EECoil8' in sims or 'EEForce9' in sims or 'EEMotor10' in sims:
    core += (SRC / 'coil8-core.js').read_text(encoding='utf-8') + '\n'
if 'EEForce9' in sims:
    core += (SRC / 'force9-core.js').read_text(encoding='utf-8') + '\n'
if 'EEMotor10' in sims:
    core += (SRC / 'motor10-core.js').read_text(encoding='utf-8') + '\n'
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (전기와 자기 단원 전체 게임 모음 electricity-games.js)
if meta.get('game'):
    tail = re.sub(r'<script src="heat-games\.js[^"]*"></script>', f'<script src="heat-games.js?v={V}"></script>', tail)
    assert f'heat-games.js?v={V}' in tail, '게임 스크립트 연결을 찾지 못했어요'
else:
    tail = re.sub(r'<script src="heat-games\.js[^"]*"></script>\n', '', tail)
tail = re.sub(r'(\.\./\.\./live-tv\.js\?v=)\w+', r'\g<1>' + V, tail)
# 정리 화면 모양(루트 endfx.js): 인터넷이 막혀 live-tv.js 가 안 떠도 카드가 열리게 따로도 부른다
tail = re.sub(r'<script type="module" src="\.\./\.\./endfx\.js[^"]*"></script>\n?', '', tail)
tail = tail.replace('</body>', f'<script type="module" src="../../endfx.js?v={V}"></script>\n</body>')

out = head + scenes + tail
# 끌기가 끝날 때 장면이 넘어가던 것 막기: 끌기를 조작 칸·그림에서 시작했거나 손가락·마우스가 많이 움직였으면 넘기지 않음
_nav = "  if(t.closest('.ui,.nonav,input,button,a,iframe,#veil'))return;\n"
assert out.count(_nav) == 1
out = out.replace(_nav, _nav + "  if(downAt&&(downAt[2]||Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])>30))return;\n")
_clk = "addEventListener('click',function(e){\n  if(ink('swallow'))"
assert out.count(_clk) == 1
out = out.replace(_clk, "var downAt=null;\naddEventListener('pointerdown',function(e){downAt=[e.clientX,e.clientY,!!(e.target.closest&&e.target.closest('.nonav,input'))]},true);\n" + _clk)
# 그림 위에 얹은 안내 배지는 누름을 가로채지 않게 (배지 위에서 끌면 장면이 넘어갔음)
out = out.replace('</head>', '<style>.scene .exb{pointer-events:none}</style>\n</head>', 1)
# 관찰 기록 칸에 새 줄이 쌓이면 맨 아래(방금 기록)가 보이게 넘긴다
out = out.replace('</body>', "<script>document.querySelectorAll('section.scene [id$=\"Log\"]').forEach(function(log){new MutationObserver(function(){requestAnimationFrame(function(){log.scrollTop=log.scrollHeight})}).observe(log,{childList:true})})</script>\n</body>", 1)
out = out.replace('/g1/heat/', '/g2/electricity/')
out = out.replace('heat-games.js', 'electricity-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g2' / 'electricity' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('electricity/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _core in ('induction-core.js', 'circuit-core.js', 'ohm-core.js', 'ohm5-core.js', 'conn6-core.js', 'bill7-core.js', 'coil8-core.js', 'force9-core.js', 'motor10-core.js'):
    if (SRC / _core).exists():
        (R / 'g2' / 'electricity' / _core).write_text((SRC / _core).read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 게임 모음 electricity-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g2' / 'electricity' / 'electricity-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '빗과 머리카락, 빨대 실험 시뮬레이션, 원자 모형 · 게임 끌까? 밀까? · 정리 모션그래픽',
        2: '풍선과 알루미늄박, 깡통에 대전체 가까이 · 전자 이동 시뮬레이션, 검전기 도전 · 게임 금속박 각도 맞추기 · 정리 카드',
        3: '멈춘 시계, 스위치를 열고 닫는 회로 시뮬레이션, 전류의 방향, 물의 흐름 비유 · 게임 불이 켜질까? · 정리 카드',
        4: '전지를 더 연결한 전구, 전압을 바꾸며 전류 측정, 전압-전류 그래프, 저항이 생기는 까닭 · 게임 전류 순위 맞히기 · 정리 카드',
        5: '스피커 소리와 전류, 저항기를 끌어 끼우는 옴의 법칙 실험, 그래프 기울기, 물질별 저항, 도체·부도체·반도체 · 게임 옴의 법칙 스피드 · 정리 카드 · 도전(단면적)',
        6: '간판과 장식 전구, 계기 영점 맞추기·눈금 읽기, 전선을 끌어 잇는 직렬·병렬 회로 만들기, 멀티탭과 퓨즈 · 게임 직렬·병렬 스피드 · 정리 카드',
        7: '플러그를 꽂는 에너지 전환, 시계를 돌려 비교하는 소비 전력, 누진 요금 고지서 · 게임 우리 집 전기요금 고지서 · 정리 카드',
        8: '떠 있는 액자, 철 가루로 막대자석과 코일 비교, 전선을 바꿔 꽂는 코일 회로, 오른손으로 N극 찾기, 전자석 기중기 · 게임 바늘을 돌려라 · 정리 카드 · 도전(곧은 전선에서 코일까지)',
        9: '선풍기 속 전동기, 그네 코일 실험(전류·자석 바꾸기), 극으로 밀릴지 끌릴지 예상하기 · 게임 코일 그네 높이 올리기 · 정리 카드',
        10: '전동기가 계속 도는 원리(직접 방향 바꾸기·정류자), 스피커 속 코일, 생활 속 활용 · 게임 진동판 따라 하기 · 정리 카드'}
cards = ''
for f in sorted((R / 'g2' / 'electricity' / 'src').glob('lesson*.meta.json')):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>전기와 자기 · 차시 목록</title>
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
  <div class="tag">과학 2학년 · Ⅶ. 전기와 자기</div>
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
(R / 'g2' / 'electricity' / 'index.html').write_text(idx, encoding='utf-8')
print('electricity/index.html')
