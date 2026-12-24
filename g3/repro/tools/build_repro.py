"""3학년 생식과 유전 단원 차시 화면 만들기
사용: python3 g3/repro/tools/build_repro.py 1 20261231a1   (저장소 어디서나)

틀(장면 넘기기 · 판서 · 타이머 · 정답 보기 · 화면 밖 UI)은 열 단원 g1/heat/lesson1.html 에서
그대로 가져오고(디자인·CSS·JS 100% 동일), 장면은 g3/repro/src/lessonN.scenes.html,
시뮬레이션은 g3/repro/src/lessonN.sims.js 에서 읽어 g3/repro/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g3' / 'repro' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)

SRC = R / 'g3' / 'repro' / 'src'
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
              '<!--\n 생식과 유전 단원 ' + n + '차시 · g3/repro/tools/build_repro.py 가 만든 파일이에요. 고칠 때는 g3/repro/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->',
              head, flags=re.S)
assert '<meta name="lesson" content="%s">' % meta['id'] in head

# ---------- 장면 + 나머지 틀 ----------
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
sys.path.insert(0, str(R / 'g3' / 'repro' / 'tools'))
import rp_scenes
scenes = rp_scenes.build_scenes(meta, scenes)
(R / 'g3' / 'repro' / f"{meta['id']}.items.js").write_text(rp_scenes.build_items(meta, V), encoding='utf-8')

tail = BASE[i_kw:]
# 오른쪽 위 키워드(단원 이름)를 이 차시 것으로 바꿉니다
tail = tail.replace('var SECT={"1": "온도와 입자 운동"};', 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
assert 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';' in tail, 'SECT 를 바꾸지 못했어요'
# 공통 + 시뮬레이션 블록 바꾸기
start = tail.index('try{\n/* ============================================================\n   열 단원 공통')
end_mark = 'runScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}'
end = tail.index(end_mark) + len(end_mark)
common = (SRC / 'rp-common.js').read_text(encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
# 실험 core(src/rpN-core.js, 전역 RPN)는 sims 에서 그 이름을 쓸 때만 넣는다
core = ''.join((SRC / f'rp{k}-core.js').read_text(encoding='utf-8') + '\n'
               for k in range(1, 20) if (SRC / f'rp{k}-core.js').exists() and re.search(rf'\bRP{k}\b', sims))
block = 'try{\n' + common + '\n' + core + sims + '\n}catch(e){window.__simErr=(e&&e.message)+"\\n"+((e&&e.stack)||"");console.warn("sim block skipped",e&&e.message)}'
tail = tail[:start] + block + tail[end:]
# 게임 파일: 이 차시에 게임(meta['game'])이 있을 때만 불러옴 (생식과 유전 단원 게임 모음 repro-games.js)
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
out = out.replace('/g1/heat/', '/g3/repro/')
out = out.replace('heat-games.js', 'repro-games.js')
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g3' / 'repro' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('repro/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))
for _f in SRC.glob('rp[0-9]*-core.js'):
    _t = _f.read_text(encoding='utf-8')
    (R / 'g3' / 'repro' / _f.name).write_text(_t, encoding='utf-8')

# ---------- 게임 모음 repro-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤) ----------
_G = sorted((SRC / 'games').glob('*.js'))
_names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in _G]
_reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in _names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g3' / 'repro' / 'repro-games.js').write_text(
    (SRC / 'games-head.js').read_text(encoding='utf-8') + '\n'.join(f.read_text(encoding='utf-8') for f in _G) + '\n' + _reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')

# ---------- 차시 목록 ----------
DESC = {1: '자라는 물고기, 우무 조각을 잘라 표면적과 부피 적어 보기, 식용 색소 용액에 담갔다가 잘라 보기, 세포 모형을 키우고 나누기, 성장과 세포분열, 세포분열이 필요한 까닭 · 게임 우무 확신 걸기 · 서술 자라는 싹 · 도전 한 변 4 cm 우무 조각 · 정리 카드',
        2: '분열 중인 세포, DNA와 유전자, 두 초파리의 유전자 비교, DNA 복제와 꼬이고 뭉치기, 염색분체, 크기와 모양이 같은 염색체 짝 찾기, 상동염색체 · 게임 염색체 짝 수사대 · 서술 두 초파리 · 도전 노래 모음집 비유 · 정리 카드',
        3: '상처가 아물 때, 분열 전 DNA 복제, 염색체를 움직여 나누기, 전기·중기·후기·말기, 딸세포와 염색체 수, 동물 세포와 식물 세포의 세포질분열 · 게임 그 순간에 멈춰 · 서술 아문 자리의 새 세포 · 도전 복제 없이 분열한다면 · 정리 카드',
        4: '양파 뿌리 끝 현미경 표본 만들기, 한 과정을 빼면, 고정·해리·염색·분리·압착, 염색한 세포를 찾아 분열 전·전기·중기·후기·말기 구분, 분열 순서대로 놓기 · 게임 흐림 괴물 물리치기 · 서술 바뀌지 않는 세포 · 도전 다 자란 부분 · 정리 카드',
        5: '자손의 염색체 수, 생식세포에 담는 염색체 수, 세포 1개를 두 번 나누기, 생식과 감수분열, 감수 1분열·감수 2분열, 정자와 난자 · 게임 생식세포 확신 걸기 · 서술 코알라의 생식세포 · 도전 난자 1개 · 정리 카드',
        6: '어느 때에 어떤 분열, 두 분열 나란히 진행하기, 비교 카드 나누기, 같은 점·염색체의 행동·분열 결과·의미 · 게임 어느 분열일까? 세포 탐정 · 서술 수정란의 염색체 · 도전 정소의 분열 · 정리 카드',
        7: '개구리알과 올챙이, 두 세포의 분열 비교, 난자 따라가기, 수정, 발생과 난할, 착상과 태반, 태어나기까지 · 게임 순서 도둑 잡기 · 서술 일란성 쌍둥이 · 도전 큰 알 · 정리 카드',
        8: '같은 부모의 다른 자손, 형질과 대립형질, 멘델이 완두를 고른 까닭, 암술머리에 꽃가루 묻히기, 자가수분과 타가수분, 순종 확인, 멘델의 교배 실험과 가설 · 게임 꽃가루 배달 · 서술 수술을 없애는 까닭 · 도전 섞인다는 생각 · 정리 카드',
        9: '다시 나타난 초록색, 우성과 열성, 우열의 원리, 유전자형과 표현형, 생식세포에 담기, 생식세포가 만나는 표, 분리의 법칙, 놀이용 칩 던지기 · 게임 씨앗 유전자 탐정 · 서술 초록색 씨가 나온 까닭 · 도전 유전자형 알아내기 · 정리 카드',
        10: '모양과 색을 함께, 두 가지 형질의 기호, 생식세포 네 가지 만들기, 자손 2대 16칸 세기, 독립의 법칙, 멘델이 센 씨, 가상의 동물 유전 모의 활동, 분꽃의 꽃 색 · 게임 뒤죽박죽 유전 괴물 · 서술 주름지고 초록색인 씨 · 도전 모의 동물의 자손 · 정리 카드',
        11: '완두와 사람 비교, 햇수에 따른 세대와 자손, 여러 사람 조사, 뚜렷한 형질과 연속적인 형질, 통계 조사, 가계도 그리기, 쌍둥이 연구와 일치율, 염색체와 DNA 분석 · 게임 유전 연구 확신 걸기 · 서술 교배 실험을 할 수 없는 까닭 · 도전 일치율 해석 · 정리 카드',
        12: '부모와 자녀의 귀지 상태, 우열 관계 판단, 가족의 유전자형 알아내기, 다음 자녀의 가능성, ABO식 혈액형, 단원 한눈에 · 게임 가계도 탐정 · 서술 부모의 유전자형 · 도전 EE라고 말할 수 있을까 · 정리 카드'}
cards = ''
for f in sorted((R / 'g3' / 'repro' / 'src').glob('lesson*.meta.json'), key=lambda f: int(re.search(r'lesson(\d+)', f.name).group(1))):
    mm = json.loads(f.read_text(encoding='utf-8'))
    cards += ('    <a class="c" href="lesson%d.html"><div class="n">%d차시</div><div class="t">%s</div><div class="p">%s</div></a>\n'
              % (mm['n'], mm['n'], mm['short'], DESC.get(mm['n'], '')))
idx = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>생식과 유전 · 차시 목록</title>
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
  <div class="tag">과학 3학년 · Ⅵ. 생식과 유전</div>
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
(R / 'g3' / 'repro' / 'index.html').write_text(idx, encoding='utf-8')
print('repro/index.html')
