"""태양계 단원 차시 화면 만들기
사용: python3 g1/solar/tools/build_solar.py 1 20261130f   (저장소 어디서나) · 여러 차시: build_solar.py all 20261130f
틀(장면 넘기기 · 판서 · 타이머 · 정답 보기)은 힘 단원(g1/force/lesson3.html) 에서 그대로 가져오고,
장면은 g1/solar/src/lessonN.scenes.html, 시뮬레이션은 g1/solar/src/lessonN.sims.js 에서 읽어 g1/solar/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g1' / 'solar' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)
SRC = R / 'g1' / 'solar' / 'src'
meta = json.loads((SRC / f'lesson{n}.meta.json').read_text(encoding='utf-8'))
L = (R / 'g1' / 'force' / 'lesson3.html').read_text(encoding='utf-8').split('\n')

def rng(a, b):  # 1부터 세는 줄 번호, 양 끝 포함
    return '\n'.join(L[a - 1:b])

# 틀에서 가져오는 부분이 그대로인지 확인 (lesson3.html 이 바뀌면 여기서 멈춤; 2026-12-11 판서 코드를 ink.js 로 옮겨 39줄 줄어듦)
assert L[177] == '</style>', 'lesson3.html 줄 번호가 바뀌었어요: 178'
assert L[194].startswith('<div id="stage">'), '195'
assert L[459].startswith('<div id="kw">'), '460'
assert L[685].startswith('function reg('), '686'
# 힘 3차시 템플릿이 몇 줄 늘거나 줄어도 찾을 수 있게, 정답 보기·타이머 묶음과 끝부분은 표시로 찾는다
_t0 = next(i for i, l in enumerate(L) if l.startswith('/* 9. 정답 보기 · 타이머 */')) - 1
_c0 = next(i for i in range(_t0, len(L)) if L[i].startswith('}catch'))
assert L[_t0] == 'try{', 'timer block'
TB0, TB1 = _t0 + 1, _c0 + 1
_s0 = next(i for i, l in enumerate(L) if l.startswith('/* ---------- 시작'))
_e0 = next(i for i in range(_s0, len(L)) if L[i] == '</script>')
assert _e0 - _s0 == 5, 'tail block'
TL0, TL1 = _s0 + 1, _e0 + 1

head = rng(1, 178)
head = re.sub(r'<title>.*?</title>', f"<title>{meta['title']}</title>", head)
head = head.replace('<meta name="lesson" content="force-3">', f'<meta name="lesson" content="{meta["id"]}">')
head = re.sub(r'<!--\n=+.*?=+\n-->', '<!--\n 태양계 단원 ' + n + '차시 · g1/solar/tools/build_solar.py 가 만든 파일이에요. 고칠 때는 g1/solar/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->', head, flags=re.S)
extra_css = (SRC / 'solar.css').read_text(encoding='utf-8')
head = head[:-len('</style>')] + extra_css + '\n</style>'

frame = rng(458, 687).replace("var SECT={3:'중력'};", 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
if meta.get('std'):   # 되풀이 장면과 학생 문항은 meta.json 으로 만듦
    sys.path.insert(0, str(R / 'g1' / 'solar' / 'tools'))
    import std_scenes
    scenes = std_scenes.build_scenes(meta, scenes)
    (R / 'g1' / 'solar' / f"{meta['id']}.items.js").write_text(std_scenes.build_items(meta, V), encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
if (SRC / f'lesson{n}.parts.js').exists():
    sims = (SRC / f'lesson{n}.parts.js').read_text(encoding='utf-8') + '\n' + sims
common = (SRC / 'solar-common.js').read_text(encoding='utf-8')

out = '\n'.join([
    head, rng(179, 196), scenes, frame,
    rng(TB0, TB1),
    'try{\n' + common + '\n' + sims + '\nrunEnd();\n}catch(e){console.warn("sim block skipped",e&&e.message)}',
    rng(TL0, TL1),
    f'<script src="solar-games.js?v={V}"></script>',
    f'<script type="module" src="../../live-tv.js?v={V}"></script>',
    '</body>', '</html>', ''])
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g1' / 'solar' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('solar/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))

# 게임 모음 solar-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤)
G = sorted((SRC / 'games').glob('*.js'))
names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in G]
gm = '\n'.join(f.read_text(encoding='utf-8') for f in G)
reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g1' / 'solar' / 'solar-games.js').write_text((SRC / 'games-head.js').read_text(encoding='utf-8') + gm + '\n' + reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')
