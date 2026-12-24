"""3학년 자극과 반응 단원 차시 화면 만들기
사용: python3 g3/sense/tools/build_sense.py 1 20261224c1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g3/sense/src/lessonN.scenes.html,
시뮬레이션은 g3/sense/src/lessonN.sims.js 에서 읽어 g3/sense/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g3' / 'sense' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g3' / 'sense' / 'src'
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
              '<!--\n 자극과 반응 단원 ' + n + '차시 · g3/sense/tools/build_sense.py 가 만든 파일이에요. 고칠 때는 g3/sense/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g3' / 'sense' / 'tools'))
import se_scenes
scenes = se_scenes.build_scenes(meta, scenes)
(R / 'g3' / 'sense' / f"{meta['id']}.items.js").write_text(se_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'se-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/seN-core.js, 전역 SEN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'se{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'se{k}-core.js').exists() and re.search(rf'\bSE{k}\b', sims))
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (자극과 반응 단원 게임 모음 sense-games.js)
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
out = out.replace('/g1/heat/', '/g3/sense/')
out = out.replace('heat-games.js', 'sense-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g3' / 'sense' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('sense/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('se[0-9]*-core.js'):
    _t = _f.read_text(encoding='utf-8')
    (R / 'g3' / 'sense' / _f.name).write_text(_t, encoding='utf-8')

# ---------- 게임 모음 sense-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g3' / 'sense' / 'sense-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {10: '춥고 더울 때의 몸, 항상성, 밥 먹기·오래 걷기 카드로 혈당량 바꿔 보기, 인슐린과 글루카곤, 주위를 춥게·덥게 바꾸며 피부·근육·갑상샘 보기, 체온 조절 과정 완성하기 · 게임 들쭉날쭉 대왕(반 협동 보스전) · 단원 한눈에 · 서술 달리기 뒤 빨간 얼굴 · 도전 에어컨과 비교 · 정리 카드', 1: '불을 끈 방, 사라지는 고양이 실험, 눈의 구조, 물체를 끌어 빛의 길 보기, 물체를 보는 과정, 황반과 맹점, 고양이를 끌어 상이 맺히는 곳 찾기 · 게임 망막 과녁(손맛 조준) · 서술 보는 과정 · 도전 두 눈 · 정리 카드', 2: '눈이 부신 순간, 손전등을 끌어 동공 사진 찍기, 주변 밝기와 홍채·동공, 꽃을 끌고 수정체 두께를 맞춰 또렷하게, 거리와 수정체 · 게임 눈 조절 확신 걸기 · 서술 밝은 곳에 나올 때 · 도전 먼 산과 책 · 정리 카드', 3: '귀를 막은 경험, 북의 진동 모형, 귀마개를 끼워 보는 귀 속의 진동, 소리를 듣는 과정, 도는 의자와 반고리관, 고개 기울이기와 안뜰, 평형감각 · 게임 로봇 귀 수리 센터(사건 추리) · 서술 종소리의 길 · 도전 뼈 전도 이어폰 · 정리 카드', 4: '코가 막힌 경험, 눈 가리고 주스 마시기(코를 막고 비교), 혀의 돌기에 각설탕 올리기, 맛봉오리와 미각, 귤 껍질 냄새 맡기, 후각상피와 후각, 음식의 맛 · 게임 코막힘 대마왕(반 협동 보스전) · 서술 코감기 · 도전 방향제 냄새 · 정리 카드', 5: '보지 않고 아는 자극, 피부에 여러 자극 대 보기, 감각점과 피부감각, 두 면봉을 댔을 때 몇 개로 느끼는지, 감각점의 분포, 세 그릇 물에 손 담그기, 온점·냉점과 통증 · 게임 피부감각 확신 걸기 · 서술 매운 음식과 통점 · 도전 점자 · 정리 카드', 6: '공을 보고 손을 뻗기까지, 돋보기로 신경세포 살펴보기, 뉴런의 구조, 감각뉴런·연합뉴런·운동뉴런, 눈에서 팔 근육까지 뉴런 잇기, 자극에서 반응까지, 도미노 모형과 실제 · 게임 끊긴 신호 탐정(사건 추리) · 서술 치과 마취 · 도전 운동뉴런이 끊어진 모형 · 정리 카드', 9: '몸속에서 일어나는 변화, 호르몬을 분비해 혈관과 세포 확인하기, 호르몬이 작용하는 과정, 내분비샘을 눌러 호르몬 분비하기, 호르몬의 종류와 기능, 신경과 호르몬 신호 비교, 호르몬 분비와 건강 · 게임 호르몬 확신 걸기 · 서술 2차 성징 · 도전 인슐린 주사 · 정리 카드', 8: '손이 먼저 움직인 순간, 고무망치로 무릎 실험(시간 재기), 두 가지 반응, 신호의 길 만들기, 반응 경로, 반응 카드 나누기, 무조건반사의 중추 · 게임 명령은 어디에서(손맛 조준) · 서술 수영 부정 출발 · 도전 뜨거움을 느끼는 길 · 정리 카드', 7: '자전거를 타는 동안, 신경계의 구성, 신호의 길 막아 보기, 감각신경과 운동신경, 뇌의 구조와 기능, 척수, 반응 카드로 중추신경계 짝 맞추기, 다시 떠올리기 · 게임 신호 먹구름(반 협동 보스전) · 서술 척수를 다치면 · 도전 자전거와 뇌 · 정리 카드'}
cards = ''
for f in sorted((R / 'g3' / 'sense' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>자극과 반응 · 차시 목록</title>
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
  <div class="tag">과학 3학년 · Ⅴ. 자극과 반응</div>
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
(R / 'g3' / 'sense' / 'index.html').write_text(idx, encoding='utf-8')
print('sense/index.html')
