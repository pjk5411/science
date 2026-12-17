"""날씨와 기후 변화 단원 차시 화면 만들기
사용: python3 g3/weather/tools/build_weather.py 1 20261215a   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g3/weather/src/lessonN.scenes.html,
시뮬레이션은 g3/weather/src/lessonN.sims.js 에서 읽어 g3/weather/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g3' / 'weather' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g3' / 'weather' / 'src'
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
              '<!--\n 날씨와 기후 변화 단원 ' + n + '차시 · g3/weather/tools/build_weather.py 가 만든 파일이에요. 고칠 때는 g3/weather/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g3' / 'weather' / 'tools'))
import wx_scenes
scenes = wx_scenes.build_scenes(meta, scenes)
(R / 'g3' / 'weather' / f"{meta['id']}.items.js").write_text(wx_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'wx-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/wxN-core.js, 전역 WXN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'wx{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'wx{k}-core.js').exists() and re.search(rf'\bWX{k}\b', sims))
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (날씨 단원 게임 모음 weather-games.js)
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
out = out.replace('/g1/heat/', '/g3/weather/')
out = out.replace('heat-games.js', 'weather-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g3' / 'weather' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('weather/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('*-core.js'):
    (R / 'g3' / 'weather' / _f.name).write_text(_f.read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 게임 모음 weather-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g3' / 'weather' / 'weather-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '풍선과 관측 로켓으로 높이에 따른 기온 재기, 꺾이는 곳 표시, 권역마다 기온이 변하는 까닭, 현상 카드 놓기 · 게임 탐사선 배치 · 정리 카드',
        2: '모든 물체의 복사 방출·흡수, 적외선등과 검은 컵 실험(거리 20·40 cm), 흡수·방출 막대, 그래프에서 복사 평형 찾기 · 게임 목표 온도 · 정리 카드',
        3: '지구와 달 비교 자료, 대기를 씌웠다 걷으며 복사 평형 온도 비교, 온실 효과가 일어나는 과정, 복사 평형 숫자 카드 · 게임 더 따뜻한 세계는? · 정리 카드',
        4: '날씨와 기후, 공개 자료(이산화 탄소·메테인·지구 평균 기온) 추세선 긋기, 조사 공유판, 온실 기체를 더하면(복사 평형), 환경 재난 잇기, 역할 서술 공유판 · 게임 온난화 사슬 탐정 · 정리 카드',
        5: '범선 끌어 바람 타고 대서양 건너기, 공기 덩어리 따라가며 순환 세 개 찾기, 위도별 바람 띠, 30일 바람 모으기 · 게임 바람 타고 배달 · 도전: 자전이 없다면·도는 판·휘는 바람·남반구',
        6: '같은 햇빛 다발로 위도별 땅 넓이와 에너지 비교, 핀을 옮기며 위도별 흡수·방출 재기와 38° 경계 찾기, 대기 대순환을 끄고 켜며 온도 차 보기, 남음·부족과 에너지 운반 · 게임 위도 탐정 · 도전: 남는 넓이 = 부족한 넓이 · 정리 카드',
        7: '마개를 닫은 플라스크(김 서림·분자 보기), 수증기압과 포화 수증기압 곡선, 그래프 위 공기 점 식히기(이슬점), 상대 습도 구하기, 하루 동안 기온·이슬점·습도(맑은 날·비 오는 날) · 게임 이슬점 조준 · 정리 카드',
        8: '페트병에 구름 만들기(향 연기·온도계), 단열 팽창과 응결핵, 공기 덩어리를 끌어 올리며 기온·이슬점·부피 보기, 상승 기류 세기와 구름 모양 · 게임 구름 생길까? · 도전: 산을 넘는 공기 · 정리 카드',
        9: '작은 물방울 합치기(병합설), 구름 속 층에 얼음 알갱이 놓기(빙정설), 0 ℃ 높이 끌어 비·눈 정하기, 솜 모형 만들기, 강수 과정 순서 카드 · 게임 고집 구름 · 도전: 우박',
        10: '반구에서 공기를 빼고 방향을 바꿔 떼기, 토리첼리 장치를 들고 산에 오르며 수은 기둥 재기, 모래와 물을 데우고 향 연기로 바람 보기, 바닷가의 하루에서 해풍·육풍 찾기, 대순환과 잇기 · 게임 바람개비 세기 맞추기 · 정리 카드',
        11: '공기 덩어리를 대륙·바다, 북쪽·남쪽에 머물게 해 성질 바꾸기, 네 기단의 성질과 계절, 달을 돌려 한반도 날씨 보기, 계절별 기단 모아 보기 · 게임 날씨 수사대 · 도전 서해안 폭설과 해무 · 정리 카드',
        12: '칸막이 수조로 찬물·따뜻한 물이 만나는 모습 보기, 전선면과 전선, 공기를 밀어 한랭·온난 전선 만들고 마을 날씨 기록하기, 따라잡기·힘겨루기로 폐색·정체 전선 만들기 · 게임 비 오는 마을 찍기 · 도전 여름 한랭 전선 · 정리 카드',
        13: '기압 손잡이로 저기압·고기압의 공기 움직임과 구름 보기, 위성 사진에 일기도 겹쳐 기압과 하늘 비교, 중위도 저기압을 보내며 마을 날씨 차례 기록하기 · 게임 저기압 보내기 · 도전 올라간 공기는 어디로 · 정리 카드',
        14: '칸막이를 끌어 같은 시각의 일기도·위성 영상(가시)·레이더 영상 겹쳐 보기, 관측 핀으로 기압·구름·비 읽고 맑음·흐림·비 정하기, 레이더와 위성의 원리, 날씨누리 공유판 · 게임 내일 소풍 예보 대작전(반 협동 보스전) · 정리 카드'}
cards = ''
for f in sorted((R / 'g3' / 'weather' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>날씨와 기후 변화 · 차시 목록</title>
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
  <div class="tag">과학 3학년 · Ⅱ. 날씨와 기후 변화</div>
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
(R / 'g3' / 'weather' / 'index.html').write_text(idx, encoding='utf-8')
print('weather/index.html')
