"""열 단원 차시 화면 만들기
사용: python3 g1/heat/tools/build_heat.py 1 20261202i   (저장소 어디서나) · 여러 차시: build_heat.py all 20261202i
틀(장면 넘기기 · 판서 · 타이머 · 정답 보기)은 힘 단원(g1/force/lesson3.html) 에서 그대로 가져오고,
장면은 g1/heat/src/lessonN.scenes.html, 시뮬레이션은 g1/heat/src/lessonN.sims.js 에서 읽어 g1/heat/lessonN.html 을 만든다.
"""
import sys, re, json, pathlib

R = pathlib.Path(__file__).resolve().parents[3]
n, V = sys.argv[1], sys.argv[2]
if n == 'all':
    import subprocess
    for f in sorted((R / 'g1' / 'heat' / 'src').glob('lesson*.meta.json')):
        subprocess.run([sys.executable, __file__, f.name[6:-10], V], check=True)
    sys.exit(0)
SRC = R / 'g1' / 'heat' / 'src'
meta = json.loads((SRC / f'lesson{n}.meta.json').read_text(encoding='utf-8'))
L = (R / 'g1' / 'force' / 'lesson3.html').read_text(encoding='utf-8').split('\n')

def rng(a, b):  # 1부터 세는 줄 번호, 양 끝 포함
    return '\n'.join(L[a - 1:b])

# 틀에서 가져오는 부분이 그대로인지 확인 (lesson3.html 이 바뀌면 여기서 멈춤; 2026-12-11 판서 코드를 ink.js 로 옮겨 39줄 줄어듦)
assert L[177] == '</style>', 'lesson3.html 줄 번호가 바뀌었어요: 178'
assert L[194].startswith('<div id="stage">'), '195'
assert L[459].startswith('<div id="kw">'), '460'
assert L[685].startswith('function reg('), '686'
# 아래 두 덩어리(정답 보기·타이머, 시작)는 lesson3.html 이 늘거나 줄면 줄 번호가 밀리므로 내용으로 찾는다
a9 = L.index('/* 9. 정답 보기 · 타이머 */')   # 0부터 세는 자리. 바로 윗줄이 try{
e9 = next(i for i in range(a9, len(L)) if L[i].startswith('}catch'))
st = next(i for i, l in enumerate(L) if l.startswith('/* ---------- 시작'))
assert L[a9 - 1] == 'try{' and e9 - a9 == 23, '정답 보기 · 타이머 묶음이 바뀌었어요'
assert L[st + 5] == '</script>', '시작 묶음이 바뀌었어요'

head = rng(1, 178)
head = re.sub(r'<title>.*?</title>', f"<title>{meta['title']}</title>", head)
head = head.replace('<meta name="lesson" content="force-3">', f'<meta name="lesson" content="{meta["id"]}">')
head = re.sub(r'<!--\n=+.*?=+\n-->', '<!--\n 열 단원 ' + n + '차시 · g1/heat/tools/build_heat.py 가 만든 파일이에요. 고칠 때는 g1/heat/src 의 원본을 고치고 다시 만드세요.\n 장면 = section.scene / 단계 = data-s / 빈칸 = .blank / 대본 = .script (T 키) / 학생 복습판 = ?s=1\n-->', head, flags=re.S)
extra_css = (SRC / 'heat.css').read_text(encoding='utf-8')
head = head[:-len('</style>')] + extra_css + '\n</style>'

frame = rng(458, 687).replace(
    'h=Math.min(L,Math.max(26,w*3.4)),hw=h*.55', 'h=Math.min(L*.42,Math.max(10,w*2.3)),hw=h*.5').replace("var SECT={3:'중력'};", 'var SECT=' + json.dumps(meta['sect'], ensure_ascii=False) + ';')
scenes = (SRC / f'lesson{n}.scenes.html').read_text(encoding='utf-8')
if meta.get('std'):   # 되풀이 장면과 학생 문항은 meta.json 으로 만듦
    sys.path.insert(0, str(R / 'g1' / 'heat' / 'tools'))
    import std_scenes
    scenes = std_scenes.build_scenes(meta, scenes)
    (R / 'g1' / 'heat' / f"{meta['id']}.items.js").write_text(std_scenes.build_items(meta, V), encoding='utf-8')
sims = (SRC / f'lesson{n}.sims.js').read_text(encoding='utf-8')
common = (SRC / 'heat-common.js').read_text(encoding='utf-8')
# 완성 화면 기준(2026-12-29): 냄비 옆 손 그림(hand-side.png)은 5차시 화면에만 들어가 있고, 다른 차시 화면은 코드로 그린 손이다.
# 손은 5차시에서만 그려지므로 보이는 차이는 없다. 다른 차시 파일 글자까지 같게 하려는 묶음이다.
if n != '5':
    common, k1 = re.subn(r"/\* 냄비 옆 옆모습 손 일러스트 PNG[^\n]*\nvar HSIMG=new Image\(\);[^\n]*\n", '', common)
    common, k2 = re.subn(r"    if\(HSIMG\.complete&&HSIMG\.naturalWidth\)c\.drawImage\(HSIMG,[^\n]*\n", '    hand(c,x-w*.62,y+h*.55,Math.max(.25,h/400))}}\n', common)
    assert k1 == 1 and k2 == 1, 'heat-common.js 의 냄비 손 부분이 바뀌었어요'

out = '\n'.join([
    head, rng(179, 196), scenes, frame,
    rng(a9, e9 + 1),
    'try{\n' + common + '\n' + sims + '\nrunScenes();\n}catch(e){console.warn("sim block skipped",e&&e.message)}',
    rng(st + 1, st + 6),
    f'<script src="heat-games.js?v={V}"></script>',
    f'<script type="module" src="../../live-tv.js?v={V}"></script>',
    '</body>', '</html>', ''])
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(str(R), 'tools')); import cover_tags
out = cover_tags.add(out, V)
(R / 'g1' / 'heat' / f'lesson{n}.html').write_text(out, encoding='utf-8')
print('heat/lesson%s.html (%d KB)' % (n, len(out.encode()) // 1024))

# 게임 모음 heat-games.js = 공통 엔진(앞) + src/games/*.js + 장면 연결(뒤)
G = sorted((SRC / 'games').glob('*.js'))
names = [re.search(r"const (\w+) = \{[^\n]*?id: '(\w+)'", f.read_text(encoding='utf-8')) for f in G]
gm = '\n'.join(f.read_text(encoding='utf-8') for f in G)
reg = 'const GAMES = { ' + ', '.join(f"{m.group(2)}: {m.group(1)}" for m in names if m) + ' }; let G = GAMES[root.dataset.game]; if (!G) return;\n'
(R / 'g1' / 'heat' / 'heat-games.js').write_text((SRC / 'games-head.js').read_text(encoding='utf-8') + gm + '\n' + reg + (SRC / 'games-tail.js').read_text(encoding='utf-8'), encoding='utf-8')
