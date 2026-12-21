"""2학년 물질의 특성 단원 차시 화면 만들기
사용: python3 g2/property/tools/build_property.py 1 20261220p1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g2/property/src/lessonN.scenes.html,
시뮬레이션은 g2/property/src/lessonN.sims.js 에서 읽어 g2/property/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g2' / 'property' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g2' / 'property' / 'src'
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
              '<!--\n 물질의 특성 단원 ' + n + '차시 · g2/property/tools/build_property.py 가 만든 파일이에요. 고칠 때는 g2/property/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g2' / 'property' / 'tools'))
import pr_scenes
scenes = pr_scenes.build_scenes(meta, scenes)
(R / 'g2' / 'property' / f"{meta['id']}.items.js").write_text(pr_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'pr-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/prN-core.js, 전역 PRN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'pr{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'pr{k}-core.js').exists() and re.search(rf'\bPR{k}\b', sims))
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (물질의 특성 단원 게임 모음 property-games.js)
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
out = out.replace('/g1/heat/', '/g2/property/')
out = out.replace('heat-games.js', 'property-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g2' / 'property' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('property/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('*-core.js'):
    (R / 'g2' / 'property' / _f.name).write_text(_f.read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 게임 모음 property-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g2' / 'property' / 'property-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '물의 양을 바꾸며 질량·부피·끓는 온도 재기, 물질의 특성의 뜻, 크기가 다른 철 조각과 알루미늄의 질량·부피·1 cm³당 질량(질량–부피 그래프), 밀도의 뜻, 통나무·쇠못·얼음을 물에 넣고 식용유 붓기 · 게임 미지 물질 수사대(사건 추리) · 서술 통나무와 쇠못 · 도전 가열한 철 · 정리 카드',
        2: '황산 구리(Ⅱ)·흙을 물에 넣고 저어 보기(입자 모형), 용해·용매·용질·용액, 포화·불포화 용액, 질산 칼륨 시험관을 식히며 고체가 생기기 시작하는 온도 재기, 용해도의 뜻, 물질 카드로 용해도 곡선 그리기와 석출 · 게임 포화 딱 맞추기(손맛 조준) · 서술 더 녹지 않는 설탕 · 도전 (가)·(다)의 비율 · 정리 카드',
        3: '물에 녹아 있는 산소·이산화 탄소, 탄산수 시험관을 얼음물·실온 물·따뜻한 물에 넣고 10초 동안 기포 세기(입자 모형), 온도와 기체의 용해도(질산 칼륨과 반대), 끝을 막은 주사기의 피스톤을 당기고 눌러 압력·물속 입자 수 보기, 압력과 기체의 용해도 · 게임 더 톡 쏘는 쪽은?(확신 걸기) · 서술 냉장고 탄산음료 · 도전 잠수부 · 정리 카드',
        5: '순금 반지와 14 K 금반지, 순물질과 혼합물의 뜻, 물질 카드 8장의 특성 자료를 조사해 순물질·혼합물로 분류하기(입자 모형), 특성이 일정한 값인지 범위인지(우유 성분표), 돋보기로 소금물·흙탕물·공기·화강암의 여러 곳 보기, 균일·불균일 혼합물, 소금을 녹이며 달걀 띄우기(밀도 그래프), 물과 소금물 끓이기(끓는 동안 크게 보기), 혼합물의 밀도·끓는 온도·어는 온도 · 게임 순물질 감별 수사대(사건 추리) · 서술 소금물 소독 · 도전 투명한 액체 감별 · 정리 카드',
        6: '국에 뜬 기름, 물+식용유·물+에탄올을 분별 깔때기에 붓고 아래층부터 받기(입자 모형), 층이 생기는 두 까닭(섞이지 않음+밀도 차), 플라스틱 조각(PP·PS·PET)을 물·소금물로 나누기, 고체 혼합물의 밀도 차 분리(사금·달걀·기름 유출), 질산 칼륨+황산 구리(Ⅱ)를 녹였다 식혀 거르기(용해도 곡선·입자 모형), 용해도 차 분리의 예(설탕·천일염·약품) · 게임 밀도 딱 중간!(손맛 조준) · 서술 국의 기름 · 도전 순수한 질산 칼륨 · 정리 카드',
        7: '잘 섞인 물과 에탄올, 물+에탄올·에탄올·물 플라스크를 가열하며 가지 쪽 온도 그래프와 찬물 속 시험관에 모인 액체 비교(기체 입자 모형), 끓는점 차를 이용한 분리와 가열 곡선, 한 번에 완전히 나뉘지 않음(되풀이·끓는점 차), 원유를 나누는 탑, 소주·바닷물·공기, 얼음+초·주석+철을 기울어진 판에서 녹여 나누기, 녹는점 차를 이용한 분리 · 게임 먼저 나오는 쪽은?(확신 걸기) · 서술 바닷물에서 마실 물 · 도전 더 순수한 에탄올 · 정리 카드',
        8: '감자에서 녹말을, 카놀라유·녹말·소금·물이 섞인 비커, 네 물질의 밀도·용해도·끓는점·녹는점 조사, 도구(가만히 두기·스포이트·약숟가락·거름 장치·아이오딘 용액·돋보기)로 우리 순서대로 직접 나누기(입자 수 보존), 분리 순서의 예, 분리한 물질 확인(아이오딘 반응·밀도·결정), 한 번에 완전히 나뉘지 않음, 단원 정리(밀도·용해도·끓는점·녹는점 차), 감자에서 녹말 얻기 · 게임 분리 설계 수사대(사건 추리) · 서술 모래와 소금 · 도전 철가루·PP·염화 나트륨·붕산 · 정리 카드',
        4: '체온에 녹는 금속 갈륨, 팔미트산 5 g·10 g과 파라-다이클로로벤젠 시험관을 물중탕에 넣어 녹는 온도·찬물에서 굳는 온도 재기(가열 곡선·입자 모형), 녹는점과 어는점, 에탄올 10 mL·20 mL 끓이며 불 세기 바꾸기, 끓는점, 산비탈의 냄비와 압력솥으로 압력과 끓는 온도, 온도 손잡이로 여섯 물질의 상태 보기, 녹는점·끓는점의 이용 · 게임 온도 골렘 대작전(반 협동 보스전) · 서술 염화 나트륨 가열 · 도전 산 위의 밥 · 정리 카드'}
cards = ''
for f in sorted((R / 'g2' / 'property' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>물질의 특성 · 차시 목록</title>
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
  <div class="tag">과학 2학년 · Ⅰ. 물질의 특성</div>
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
(R / 'g2' / 'property' / 'index.html').write_text(idx, encoding='utf-8')
print('property/index.html')
