"""물질의 상태 변화 단원 차시 화면 만들기
사용: python3 g1/state/tools/build_state.py 1 20261215a   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g1/state/src/lessonN.scenes.html,
시뮬레이션은 g1/state/src/lessonN.sims.js 에서 읽어 g1/state/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g1' / 'state' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g1' / 'state' / 'src'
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
              '<!--\n 물질의 상태 변화 단원 ' + n + '차시 · g1/state/tools/build_state.py 가 만든 파일이에요. 고칠 때는 g1/state/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g1' / 'state' / 'tools'))
import st_scenes
scenes = st_scenes.build_scenes(meta, scenes)
(R / 'g1' / 'state' / f"{meta['id']}.items.js").write_text(st_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'st-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/stN-core.js, 전역 STN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'st{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'st{k}-core.js').exists() and re.search(rf'\bST{k}\b', sims))
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (상태 변화 단원 게임 모음 state-games.js)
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
out = out.replace('/g1/heat/', '/g1/state/')
out = out.replace('heat-games.js', 'state-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g1' / 'state' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('state/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('*-core.js'):
    (R / 'g1' / 'state' / _f.name).write_text(_f.read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 게임 모음 state-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g1' / 'state' / 'state-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '젖은 운동장이 마르는 까닭, 거름종이의 향수를 햇빛·그늘로 옮기며 저울 숫자 비교, 돋보기로 표면 입자 보기, 마개로 막은 플라스크의 에탄올(질량 그대로), 증발의 뜻과 예 · 게임 증발일까?(확신 걸기) · 도전 접시와 컵 · 정리 카드',
        2: '부엌의 팝콘 냄새, 위에서 본 교실에서 팝콘 통을 놓고 손 든 차례 보기(바람 없음·창문 열림 비교), 냄새 입자가 부딪히며 모든 방향으로 퍼지는 모습, 물·공기·진공에서 퍼진 폭 비교, 생활 속 확산 · 게임 냄새 출발점 찾기(사건 추리) · 서술 도시가스 · 도전 찬물과 뜨거운 물',
        3: '얼음 탄산음료 컵 속 고체·액체·기체 찾기, 얼음·물·공기·소금 가루를 컵·긴 통·넓은 그릇에 옮겨 모양·부피 보기, 돋보기로 보는 입자 모형, 입자 모형 그리기, 세 상태 비교 · 게임 간격 맞추기(손끝 조준) · 서술 소금 가루는 왜 고체일까 · 도전 같은 입자 12개 · 정리 카드',
        4: '추운 날 안경에 서린 김, 시료를 고체·액체·기체 칸으로 끌어 옮기며 융해·응고·기화·액화·승화 이름과 입자 모형(입자 36개 그대로) 찾기, 생활 속 사례 카드를 이름 상자에 분류(설탕은 용해) · 게임 변신 슬라임 대작전(반 협동 보스전) · 서술 금속 캔 재활용 · 도전 냉동실 얼음 · 정리 카드',
        5: '쟁반 위에서 작아지는 드라이아이스, 드라이아이스를 봉지에 넣고 저울·봉지·입자 모형(입자 36개 그대로) 시간에 따라 비교, 시료(일반 물질·물)를 고체·액체·기체 칸으로 옮기며 질량·부피 기록(물의 예외) · 게임 질량? 부피? 확신 걸기 · 서술 얼어 터지는 페트병 · 도전 드라이아이스 보관 · 정리 카드',
       6: '달고나 국자 위에서 녹는 설탕, 얼음 컵을 뜨거운 물에 끌어 넣고 온도 센서·그래프·입자 모형(36개 그대로)·받은 열의 쓰임 지켜보기, 가열 곡선의 다섯 구간에 이름 카드 놓기 · 게임 온도 수사대(사건 추리) · 서술 젖은 장작 · 도전 드라이아이스 배달 · 정리 카드',
       7: '한파가 온 밤 오렌지 과수원, 뜨거운 물에서 꺼낸 로르산 시험관을 공기 중에 걸고 온도 센서·그래프·입자 모형(36개 그대로)·밖으로 나간 열의 출처 지켜보기, 냉각 곡선 다섯 구간에 이름 카드 놓기, 상태 변화 카드를 열 흡수·열 방출 상자에 분류 · 게임 오렌지 지키기(손끝 조준) · 서술 이글루 · 도전 찬 컵의 물방울 · 정리 카드',
       8: '한여름 철길에 뿌리는 물, 온도 센서를 끌어 도시락 가방·선로·이글루·찬 접시의 주위 온도와 물 입자 모형(36개 그대로) 비교, 생활 속 사례 여덟 장을 열 흡수·열 방출 상자에 분류, 상태 변화 한눈에 보기(단원 정리) · 게임 상태 변화 대왕 최종전(반 협동 보스전) · 서술 선로 · 도전 선로와 과수원 비교 · 정리 카드'}
cards = ''
for f in sorted((R / 'g1' / 'state' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>물질의 상태 변화 · 차시 목록</title>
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
  <div class="tag">과학 1학년 · Ⅳ. 물질의 상태 변화</div>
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
(R / 'g1' / 'state' / 'index.html').write_text(idx, encoding='utf-8')
print('state/index.html')
