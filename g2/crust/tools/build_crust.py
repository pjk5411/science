"""2학년 지권의 변화 단원 차시 화면 만들기
사용: python3 g2/crust/tools/build_crust.py 1 20261222c1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g2/crust/src/lessonN.scenes.html,
시뮬레이션은 g2/crust/src/lessonN.sims.js 에서 읽어 g2/crust/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g2' / 'crust' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g2' / 'crust' / 'src'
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
              '<!--\n 지권의 변화 단원 ' + n + '차시 · g2/crust/tools/build_crust.py 가 만든 파일이에요. 고칠 때는 g2/crust/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g2' / 'crust' / 'tools'))
import cr_scenes
scenes = cr_scenes.build_scenes(meta, scenes)
(R / 'g2' / 'crust' / f"{meta['id']}.items.js").write_text(cr_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'cr-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/crN-core.js, 전역 CRN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'cr{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'cr{k}-core.js').exists() and re.search(rf'\bCR{k}\b', sims))
# 정밀 그림 도구(src/cr-art.js, 전역 CRA)와 세계 해안선(src/cr-world.js, 전역 CRW): core 나 sims 가 CRA 를 쓸 때만 앞에 넣는다
ART = (SRC / 'cr-world.js').read_text(encoding='utf-8') + '\nwindow.CRW=CRW;\n' + (SRC / 'cr-art.js').read_text(encoding='utf-8') + '\nwindow.CRA=CRA;\n'
if 'CRA.' in core or 'CRA.' in sims:
    core = ART + core
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (지권의 변화 단원 게임 모음 crust-games.js)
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
out = out.replace('/g1/heat/', '/g2/crust/')
out = out.replace('heat-games.js', 'crust-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g2' / 'crust' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('crust/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('cr[0-9]*-core.js'):
    _t = _f.read_text(encoding='utf-8')
    (R / 'g2' / 'crust' / _f.name).write_text((ART + _t) if 'CRA.' in _t else _t, encoding='utf-8')

# ---------- 게임 모음 crust-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g2' / 'crust' / 'crust-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '여행지 풍경에서 지구를 이루는 것을 지권·수권·기권·생물권·외권으로 나누기(빙하·지하수·사람), 현상 카드로 지구계 요소 사이의 상호작용 잇기, 시추·화산 분출물·지진파로 지구 속을 알아내는 방법, 탐사 장치를 끌어 지구 중심까지 내려가며 층·깊이·상태 찾기(대륙·해양 지각, 실제 비율), 지권의 층상 구조 · 게임 지구 속 봉인 풀기(반 협동 보스전) · 서술 삶은 달걀과 지권 · 도전 시추공을 1 m 지구에 그리면 · 정리 카드', 2: '암석 속 알갱이(광물·조암 광물), 조흔판에 긁어 색과 조흔색 비교(색이 여러 가지인 석영), 석영과 방해석을 서로 문지르고 가루 닦아 굳기 비교(다이아몬드는 깨질 수 있음), 보안경·장갑을 쓰고 염산 반응과 클립으로 자성 확인, 특성으로 광물 구별하기 · 게임 광물 감별소(사건 추리 · 끌어 실험하고 상자에 담기) · 서술 금과 황철석 · 도전 다이아몬드와 굳기 · 정리 카드', 3: '제주도의 검은 돌과 북한산의 밝은 바위(마그마·화성암), 녹인 스테아르산 접시를 온도가 다른 물에 띄워 결정 크기 비교, 마그마가 식을 곳을 끌어 정해 결정 크기·색 관찰(화산암·심성암, 현무암의 구멍), 돋보기를 끌어 화성암 네 가지를 색·결정 크기로 나누기, 우리나라의 현무암·화강암 · 게임 암석 주문 제작소(손맛 조준 · 마그마를 꾹 눌러 올려 알맞은 곳에서 떼기) · 서술 제주 현무암 · 도전 북한산 화강암 · 정리 카드', 4: '줄무늬 절벽과 발자국 바위(퇴적물), 강물에 섞인 퇴적물을 부어 자갈·모래·진흙이 쌓이는 곳 비교(강물 빠르기), 퇴적물을 층층이 쌓고 눌러 광물 성분으로 붙여 퇴적암 만들기(줄무늬·조개 흔적), 돋보기와 묽은 염산으로 역암·사암·이암·석회암 나누기, 층리·화석(채석강·상족암) · 게임 지층 절벽 오르기(확신 걸기) · 서술 화석이 남는 까닭 · 도전 역암-사암-이암 순서 · 정리 카드', 5: '강가의 휘어진 줄무늬 바위(변성암), 색점토 속 알갱이를 눌러 눌린 방향에 수직으로 늘어서는 모습, 사암·석회암·이암·화강암을 땅속 깊이 보내 규암·대리암·편암·편마암 만들기, 암석 여섯 개를 돋보기·묽은 염산으로 화성암·퇴적암·변성암 나누기, 재료를 끌어 물건에 놓기(암석·광물의 쓰임)·유한한 자원 · 게임 줄무늬 압축기(누를 방향 돌려 맞추기) · 서술 편마암의 줄무늬 · 도전 자원 아껴 쓰기 · 정리 카드', 6: '산의 화강암·강의 자갈·바닷가의 모래·땅속 마그마, 돌 하나를 지표·바다 밑·땅속 깊은 곳·아주 뜨거운 곳으로 끌어 바뀌는 길 모으기, 부서지고 쌓여 퇴적암·열과 압력의 변성암·녹은 마그마·식은 화성암, 암석의 순환 고리 만들기(여러 갈래) · 게임 암석 탐정(사건 추리 · 처음과 지금 사이를 과정 카드로 되살리기) · 서술 편마암 조각이 든 역암 · 도전 모래 알갱이의 두 갈래 길 · 정리 카드', 7: '추운 산의 갈라진 바위·붉어진 바위·석회 동굴, 막자를 끌어 얼음사탕 빻기(질량 그대로), 바위틈에 물을 붓고 온도 손잡이로 얼렸다 녹이기, 씨앗·공기·빗물을 바위에 놓고 세월 손잡이 밀기, 풍화와 그 까닭(부피·뿌리·산소·녹음), 바위에서 흙까지 땅속 단면과 생긴 순서 놓기, 토양 · 게임 바위 거인 흙 만들기(반 협동 보스전 · 카드 끌어 던지기) · 서술 돌탑 · 도전 도로의 금 · 정리 카드', 8: '지금의 세계 지도에서 닮은 해안선·같은 화석·더운 곳의 빙하 흔적 찾기, 대륙 조각을 끌고 돌려 맞추기(실제 해안선·화석), 빙하 흔적이 흘러나온 곳 찾기(지금 자리와 모아 놓은 모습 비교), 시간 손잡이로 옛날과 지금의 대륙 따라가기, 해안선이 딱 맞지 않는 까닭·산맥의 이어짐·베게너의 대륙 이동설과 판게아 · 게임 사라진 대륙 맞추기(손맛 조준) · 서술 메소사우루스 화석 · 도전 어긋난 해안선 · 정리 카드', 9: '일본·아이슬란드·칠레의 지진과 화산 소식, 시간 손잡이를 끌어 10년 동안의 큰 지진을 지도에 쌓고 화산 겹치기, 화산대·지진대, 판의 구조(지각+맨틀 윗부분), 손잡이를 끌어 판의 경계 겹치기, 태평양 둘레·알프스~히말라야·대서양 가운데의 띠, 동그라미를 옮겨 우리나라와 일본 등의 지진·화산 수 비교, 국가지질공원 해설판(단원 정리) · 게임 지진 감시단(확신 걸기) · 서술 일본과 우리나라 · 도전 적도 생물 화석 · 정리 카드'}
cards = ''
for f in sorted((R / 'g2' / 'crust' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>지권의 변화 · 차시 목록</title>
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
  <div class="tag">과학 2학년 · Ⅱ. 지권의 변화</div>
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
(R / 'g2' / 'crust' / 'index.html').write_text(idx, encoding='utf-8')
print('crust/index.html')
