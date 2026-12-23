"""2학년 빛과 파동 단원 차시 화면 만들기
사용: python3 g2/light/tools/build_light.py 1 20261223a1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g2/light/src/lessonN.scenes.html,
시뮬레이션은 g2/light/src/lessonN.sims.js 에서 읽어 g2/light/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g2' / 'light' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g2' / 'light' / 'src'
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
              '<!--\n 빛과 파동 단원 ' + n + '차시 · g2/light/tools/build_light.py 가 만든 파일이에요. 고칠 때는 g2/light/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g2' / 'light' / 'tools'))
import lt_scenes
scenes = lt_scenes.build_scenes(meta, scenes)
(R / 'g2' / 'light' / f"{meta['id']}.items.js").write_text(lt_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'lt-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/crN-core.js, 전역 CRN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'lt{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'lt{k}-core.js').exists() and re.search(rf'\bLT{k}\b', sims))
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (빛과 파동 단원 게임 모음 light-games.js)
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
out = out.replace('/g1/heat/', '/g2/light/')
out = out.replace('heat-games.js', 'light-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g2' / 'light' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('light/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('lt[0-9]*-core.js'):
    _t = _f.read_text(encoding='utf-8')
    (R / 'g2' / 'light' / _f.name).write_text(_t, encoding='utf-8')

# ---------- 게임 모음 light-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g2' / 'light' / 'light-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '불 끈 방과 켠 방(광원), 광원 장치를 끌어 거울에 비춘 빛의 각 비교, 반원형 접시에 물을 붓고 빛이 꺾이는 모습 비교, 반사(입사각·반사각·법선)와 굴절 · 게임 빛 배달(손맛 조준) · 서술 입사각 늘리기 · 도전 둥근 면에서 꺾이지 않는 까닭 · 정리 카드', 2: '캄캄한 방의 화면, 가림판을 옮겨 공이 안 보이는 곳 찾기, 네 가지 상황의 빛의 길 화살표로 그리기, 반사 법칙·여러 방향으로 반사·안경과 물속 조약돌의 굴절 · 게임 보일까? 빛 탐정(사건 추리) · 서술 꽃을 보는 길 · 도전 물속 조약돌 · 정리 카드', 3: '반투명 거울로 상의 자리 찾기, 두 눈에 빛을 보내 거울 뒤로 늘여 보기, 상의 크기·거리·대칭과 상이 생기는 원리 · 게임 거울 속 좌표(확신 걸기) · 서술 다가갈 때의 거리 · 도전 작은 거울 · 정리 카드', 4: '생활 속 거울·렌즈를 모양으로 나누기, 양초를 가까이·멀리 옮겨 상의 특징 비교 · 게임 요술 거울 대소동(반 협동 보스전) · 서술 근시 안경 · 도전 선반 거울 · 정리 카드', 5: '흰 상자에 색종이를 넣어 반사하는 빛 보기, 조명 색을 바꿔 물체의 색 비교 · 게임 숨은 색 탐정(사건 추리) · 서술 나뭇잎 · 도전 빨간 옷과 초록 조명 · 정리 카드', 6: '빨강·초록·파랑 빛 겹치기, 화면을 돋보기로 확대해 화소 보기 · 게임 색 조율사(손맛 조준) · 서술 시력 보호 화면 · 도전 겹친 조명 · 정리 카드', 7: '용수철 흔들어 리본 살펴보기, 점을 끌어 파장·진폭 재기 · 게임 파도 관측소(확신 걸기) · 서술 연못의 나뭇잎 · 도전 지진의 흔들림 · 정리 카드', 8: '물결로 배 흔들기, 신호를 보내 바다 바닥 알아내기 · 게임 먹통 대왕 물리치기(반 협동 보스전) · 서술 진공과 소리 · 도전 우주의 무전기 · 정리 카드', 9: '1초 동안 떨림 세기, 소리를 내어 분석 화면 비교 · 게임 소리 모양 맞춤(손맛 조준) · 서술 북소리 · 도전 모기 날갯소리 · 정리 카드', 10: '길이가 다른 막대 두드리기, 악보의 소리 모양 그리기 · 게임 울음소리 수사대(사건 추리) · 서술 음성 변조 · 도전 피아노와 바이올린 · 정리 카드'}
cards = ''
for f in sorted((R / 'g2' / 'light' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>빛과 파동 · 차시 목록</title>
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
  <div class="tag">과학 2학년 · Ⅲ. 빛과 파동</div>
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
(R / 'g2' / 'light' / 'index.html').write_text(idx, encoding='utf-8')
print('light/index.html')
