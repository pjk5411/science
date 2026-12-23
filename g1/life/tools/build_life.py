"""1학년 생물의 구성과 다양성 단원 차시 화면 만들기
사용: python3 g1/life/tools/build_life.py 1 20261222b1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g1/life/src/lessonN.scenes.html,
시뮬레이션은 g1/life/src/lessonN.sims.js 에서 읽어 g1/life/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g1' / 'life' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g1' / 'life' / 'src'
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
              '<!--\n 생물의 구성과 다양성 단원 ' + n + '차시 · g1/life/tools/build_life.py 가 만든 파일이에요. 고칠 때는 g1/life/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g1' / 'life' / 'tools'))
import lf_scenes
scenes = lf_scenes.build_scenes(meta, scenes)
(R / 'g1' / 'life' / f"{meta['id']}.items.js").write_text(lf_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'lf-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/lfN-core.js, 전역 LFN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'lf{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'lf{k}-core.js').exists() and re.search(rf'\bLF{k}\b', sims))
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (생물의 구성과 다양성 단원 게임 모음 life-games.js)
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
out = out.replace('/g1/heat/', '/g1/life/')
out = out.replace('heat-games.js', 'life-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g1' / 'life' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('life/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('*-core.js'):
    (R / 'g1' / 'life' / _f.name).write_text(_f.read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 게임 모음 life-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g1' / 'life' / 'life-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {8: '감소 원인 네 가지(서식지 파괴·포획·외래종·기후 변화)에 알맞은 노력 놓기, 개인·사회·국가·국제 실천 나누기, 단원 정리 · 게임 생물 지킴이(반 협동 보스전) · 정리 카드', 7: '생태 그물에서 생물을 빼 영향 비교(종류가 적은 곳·많은 곳), 생태계평형, 꽃가루받이·살 곳·씨 퍼뜨리기, 생물이 주는 도움 잇기, 보전의 필요성 · 게임 몇 종류가 흔들릴까?(손맛 조준) · 정리 카드', 6: '질문 갈림길로 계 찾기(핵·균사·기관·광합성), 관찰 기록으로 생물 카드 열 장을 다섯 상자에 나누기, 원핵·원생·균·식물·동물계 · 게임 어느 계일까?(확신 걸기) · 정리 카드', 5: '두 가지 기준으로 생물 카드 나누기(집에서 키우기 ↔ 알·새끼), 생물 분류와 고유의 특징, 짝짓기와 자손의 번식 확인(진돗개×풍산개·말×당나귀·개×고양이), 종, 분류 단계 사다리(종~계) · 게임 같은 종일까?(사건 추리)', 1: '피부를 돋보기로 보기, 면봉·핀셋·염색액·덮개 유리로 입안 상피세포와 양파 표피세포 표본 만들기(기포), 현미경으로 40배·100배·400배 관찰하고 사진 쌓기(초점 나사·대물렌즈·받침 유리 끌기), 두 세포의 공통점과 차이점, 염색 전후의 핵, 볼 안쪽 표면의 세포는 촘촘히 붙어 있음, 세포의 뜻, 단세포생물과 다세포생물 · 게임 현미경 수사대(사건 추리) · 서술 낱개로 보인 까닭 · 도전 훅의 코르크 · 정리 카드',
        2: '돋보기로 동물·식물 세포 모형에서 핵·세포막·세포질·마이토콘드리아·세포벽·엽록체 찾기, 구조가 하는 일, 엽록체가 없는 양파 표피세포, 같은 힘으로 눌러 세포벽 알아보기, 적혈구·신경세포·상피세포의 모양과 일 · 게임 이 세포 누구 것?(확신 걸기) · 서술 양파 표피세포 · 도전 뿌리털 세포 · 정리 카드',
        3: '세포에서 몸 전체까지 줌 여행(동물·식물의 구성 단계 비교), 조직 조각을 끼워 위 만들기(기관은 여러 조직이 모인 것), 위벽의 네 조직, 사람의 기관계, 줄기 단면 모형과 잎·줄기·뿌리에 이어진 조직계 · 게임 줌! 어느 단계?(손맛 조준) · 서술 근육조직과 심장 · 도전 이자 · 정리 카드',
        4: '바지락 돋보기 살펴보기, 호랑이 줄무늬, 변이의 뜻, 강으로 토끼 서식지 나누고 여러 세대 뒤 털색 비율 보기, 종류가 다양해지는 과정, 병이 도는 바나나 밭 비교, 생물다양성(생태계·종류·변이) · 게임 똑같아 대마왕(반 협동 보스전) · 서술 토끼 털색 · 도전 갈라파고스 새 부리 · 정리 카드'}
cards = ''
for f in sorted((R / 'g1' / 'life' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>생물의 구성과 다양성 · 차시 목록</title>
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
  <div class="tag">과학 1학년 · Ⅱ. 생물의 구성과 다양성</div>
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
(R / 'g1' / 'life' / 'index.html').write_text(idx, encoding='utf-8')
print('life/index.html')
