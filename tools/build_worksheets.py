"""1차시 활동지 v2(.docx)를 틀로 2~7차시 활동지를 만든다.
v2의 표·문단 서식을 그대로 복제하고 글자만 차시에 맞게 바꾼다."""
import copy, json, os, re, shutil, subprocess, sys, zipfile
import cv2, numpy as np
from lxml import etree

TEMPLATE, LESSON_DIR, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.environ['FORCE_SRC'] = sys.argv[4]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_lessons as BL  # 차시별 생각 열기 · 목표 · 서술/도전 · 다음 시간 궁금증

NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
      'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
      'a': 'http://schemas.openxmlformats.org/drawingml/2006/main'}
W = '{%s}' % NS['w']
XS = '{http://www.w3.org/XML/1998/namespace}space'
SITE = 'https://pjk5411.github.io/science/'

def circ(n):
    return chr(0x2460 + n - 1) if n <= 20 else chr(0x3251 + n - 21) if n <= 35 else chr(0x32B1 + n - 36)

def items_of(n):
    js = "import('./force-%d.items.js').then(m=>{const o={};for(const[k,v]of Object.entries(m.ITEMS)){const c={...v};delete c.ok;o[k]=c}console.log(JSON.stringify(o))})" % n
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=LESSON_DIR))

def titles_of(n):
    h = open(os.path.join(LESSON_DIR, 'lesson%d.html' % n), encoding='utf-8').read()
    return re.findall(r'<section [^>]*data-title="([^"]*)"', h)

# ---------- 틀 읽기 ----------
src = zipfile.ZipFile(TEMPLATE)
DOC = etree.fromstring(src.read('word/document.xml'))
BODY = DOC.find('w:body', NS)
E = list(BODY)
T = dict(header=E[0], gap=E[1], name=E[2], goal=E[4], sec=E[5], ox=E[6], instr=E[10], note=E[12],
         blank=E[14], q=E[21], opt=E[22].find('.//w:tc', NS).find('w:p', NS), ans=E[24], box=E[26],
         cut=E[29], exit=E[30], sect=E[31])

def runs(p): return p.findall('.//w:r', NS)
def set_run(r, text):
    ts = r.findall('w:t', NS)
    for x in ts[1:]: r.remove(x)
    t = ts[0] if ts else etree.SubElement(r, W + 't')
    t.text = text; t.set(XS, 'preserve')

def para(tpl, segs, kinds):
    """tpl 문단을 복제하고, segs=[(종류, 글자)]에 맞는 runs로 채운다. kinds={종류: 틀 run 번호}"""
    p = copy.deepcopy(tpl); rs = runs(p)
    proto = {k: copy.deepcopy(rs[i]) for k, i in kinds.items()}
    for r in rs: r.getparent().remove(r)
    for k, txt in segs:
        r = copy.deepcopy(proto[k]); set_run(r, txt); p.append(r)
    return p

def cell_text(tc, texts):
    ps = tc.findall('w:p', NS)
    for i, p in enumerate(ps):
        if i >= len(texts):
            tc.remove(p); continue
        rs = runs(p)
        set_run(rs[0], texts[i])
        for r in rs[1:]: r.getparent().remove(r)

def sec_header(num, title, sub):
    p = copy.deepcopy(T['sec']); rs = runs(p)
    set_run(rs[0], ' %d ' % num); set_run(rs[1], '  ' + title); set_run(rs[2], ('   ' + sub) if sub else '')
    return p

def blank_line(segs):
    """('n',글자) 보통 · ('no',번호) 파란 동그라미 · ('_',밑줄)"""
    out = []
    for k, t in segs:
        if k == 'no': out.append(('badge', circ(t)))
        elif k == '_': out.append(('blank', t if set(t) == {'_'} else t))
        else: out.append(('norm', t))
    return para(T['blank'], out, {'norm': 0, 'badge': 1, 'blank': 2})

def note(text):
    p = copy.deepcopy(T['note']); set_run(runs(p)[0], text); return p

def instr(segs):
    return para(T['instr'], segs, {'n': 0, 'b': 1})

def question(label, text):
    return para(T['q'], [('lab', label + ' '), ('n', text)], {'lab': 0, 'n': 1})

def answer(before, line):
    return para(T['ans'], [('n', before), ('g', line)], {'n': 0, 'g': 1})

def option(text):
    p = copy.deepcopy(T['opt']); set_run(runs(p)[0], text)
    for r in runs(p)[1:]: r.getparent().remove(r)
    ppr = p.find('w:pPr', NS)
    if ppr is None: ppr = etree.SubElement(p, W + 'pPr'); p.insert(0, ppr)
    ind = ppr.find('w:ind', NS)
    if ind is None:
        ind = etree.Element(W + 'ind')
        after = [ppr.find('w:jc', NS), ppr.find('w:rPr', NS)]
        nxt = next((a for a in after if a is not None), None)
        (nxt.addprevious(ind) if nxt is not None else ppr.append(ind))
    ind.set(W + 'left', '260')
    return p

def table3(header, rows, widths):
    t = copy.deepcopy(T['ox'])
    for g, w in zip(t.findall('.//w:gridCol', NS), widths): g.set(W + 'w', str(w))
    trs = t.findall('w:tr', NS)
    proto = copy.deepcopy(trs[1])
    for tr in trs[1:]: t.remove(tr)
    for tr in [trs[0]] + [copy.deepcopy(proto) for _ in rows]:
        if tr is not trs[0]: t.append(tr)
    for ri, tr in enumerate(t.findall('w:tr', NS)):
        vals = header if ri == 0 else rows[ri - 1]
        for ci, tc in enumerate(tr.findall('w:tc', NS)):
            tw = tc.find('.//w:tcW', NS)
            if tw is not None: tw.set(W + 'w', str(widths[ci])); tw.set(W + 'type', 'dxa')
            cell_text(tc, [vals[ci]])
    return t

def box(): return copy.deepcopy(T['box'])

# ---------- 차시별 활동지 내용 ----------
WS = {
 2: dict(
  sec2=dict(kind='table', title='두 힘의 알짜힘 — 예상하고 확인하기', scene='두 힘의 알짜힘', page='해보기',
            guide=[('n', '시뮬레이션을 보기 전에 '), ('b', '예상'), ('n', '을 쓰고, 확인한 뒤 '), ('b', '결과'), ('n', '를 쓰세요.')],
            header=['상황', '예상 알짜힘', '실험 결과'],
            rows=[['같은 방향 : 5 N, 3 N', '______ N', '______ N'], ['반대 방향 : 오른쪽 5 N, 왼쪽 3 N', '______ N', '______ N'], ['반대 방향 : 오른쪽 5 N, 왼쪽 5 N', '______ N', '______ N']]),
  concept=(['알짜힘 구하기', '2 · 힘의 평형'], [
   [('n', '· 같은 방향 : 알짜힘 = 두 힘을 '), ('no', 7), ('_', '____________'), ('n', ' 값,  방향 = 두 힘의 방향')],
   [('n', '· 반대 방향 : 알짜힘 = 큰 힘에서 작은 힘을 '), ('no', 8), ('_', '____________'), ('n', ' 값,  방향 = 큰 힘의 방향')],
   [('n', '· 힘의 평형 : 알짜힘이 '), ('no', 9), ('_', '________'), ('n', ' 이 되어 힘이 작용하지 않는 것과 같은 상태')],
   [('n', '· 평형 조건 :  크기가 '), ('no', 10), ('_', '__________'), ('n', '   방향이 '), ('no', 11), ('_', '__________'), ('n', '   '), ('no', 12), ('_', '__________'), ('n', ' 위에 작용')]],
   '알짜힘 = 여러 힘과 같은 효과를 내는 하나의 힘'),
  sec4=dict(title='태블릿 실험 — 힘의 평형 만들기', scene='두 힘의 알짜힘',
            lines=[[('n', '· 힘 ①이 오른쪽 5 N일 때, 평형이 되는 힘 ② = '), ('_', '________ N'), ('n', ',  방향 '), ('_', '__________')],
                   [('n', '· 알게 된 점 : '), ('_', '______________________________________________________')]]),
  qs=[('기본', 'numbers', 'q-sum', 'A = ________ N,    B = ________ N'), ('적용', 'numbers', 'q-eq', '(가) = ________ N')],
  exit='알짜힘이 0일 때 물체의 운동이 어떻게 되는지 내 말로 써 보세요.',
  self='알짜힘 구하기 ☆☆☆☆☆    힘의 평형 조건 ☆☆☆☆☆'),
 3: dict(
  sec2=dict(kind='predict', item='predict-moon', title='달에 가면? — 예상하고 확인하기', scene='예상하기 · 달에 가면?', page=''),
  concept=(['중력의 방향', '질량과 무게'], [
   [('n', '· 중력 : '), ('no', 13), ('_', '__________'), ('n', ' 가 물체를 당기는 힘,   방향 : '), ('no', 14), ('_', '______________'), ('n', ' 방향')],
   [('n', '· 질량 : 장소가 달라져도 '), ('no', 15), ('_', '______________'), ('n', '  (단위 kg · 윗접시저울, 양팔저울)')],
   [('n', '· 무게 : 물체에 작용하는 '), ('no', 16), ('_', '______________'), ('n', '  (단위 N · 용수철저울)')],
   [('n', '· 질량 1 kg인 물체의 무게 = '), ('no', 17), ('_', '__________'), ('n', '    달의 중력은 지구의 약 '), ('no', 18), ('_', '________')]],
   '지구 반대편에서도 물체는 지구 중심 쪽(아래)으로 떨어져요'),
  sec4=dict(title='태블릿 실험 — 지구와 달에서의 무게', scene='지구와 달에서의 무게',
            lines=[[('n', '· 달에서 무게가 약 9.8 N인 물체의 질량 = '), ('_', '________ kg'), ('n', ',   지구에서의 무게 = '), ('_', '________ N')],
                   [('n', '· 질량을 바꾸어도 (지구 무게) : (달 무게) = 약 '), ('_', '______'), ('n', ' : 1')]]),
  qs=[('기본', 'choice', 'q-moon', None),
      ('적용', 'text', '지구에서 무게가 294 N인 사람의 질량과, 이 사람의 달에서의 무게를 구하시오. (1 kg → 9.8 N)', '질량 = ________ kg,    달에서의 무게 = 약 ________ N')],
  exit='질량과 무게가 어떻게 다른지 한 문장으로 써 보세요.',
  self='중력의 방향 ☆☆☆☆☆    질량과 무게 구별 ☆☆☆☆☆'),
 4: dict(
  sec2=dict(kind='table', title='늘어난 길이와 탄성력 — 예상하고 측정하기', scene='용수철의 탄성력 측정하기', page='실험',
            guide=[('n', '힘을 바꾸기 전에 늘어날 길이를 '), ('b', '예상'), ('n', '하고, 시뮬레이션으로 '), ('b', '측정'), ('n', '한 값을 쓰세요.')],
            header=['당기는 힘', '예상 (cm)', '측정 (cm)'],
            rows=[['1 N', '', ''], ['2 N', '', ''], ['3 N', '', ''], ['4 N', '', ''], ['5 N', '', '']]),
  concept=(['탄성과 탄성력', '스스로 확인하기'], [
   [('n', '· 탄성 : 변형된 물체가 '), ('no', 19), ('_', '______________'), ('n', ' 으로 되돌아가려는 성질')],
   [('n', '· 탄성력의 방향 : 탄성체를 변형시킨 방향과 '), ('no', 20), ('_', '__________'), ('n', ' 방향')],
   [('n', '· 늘어난 길이와 탄성력의 크기는 '), ('no', 21), ('_', '__________'), ('n', ' 한다.')],
   [('n', '· 용수철을 손으로 당길 때 손에 작용하는 탄성력 : 당기는 방향과 '), ('no', 22), ('_', '__________'), ('n', ' 방향')]],
   '탄성체 = 탄성이 있는 물체 (용수철, 고무줄, 트램펄린 …)'),
  sec4=dict(title='태블릿 실험 — 용수철 미션', scene='용수철의 탄성력 측정하기',
            lines=[[('n', '· 용수철이 8 cm 늘어나게 하는 힘 = '), ('_', '________ N'), ('n', '   (이 용수철은 1 N에 2 cm)')],
                   [('n', '· 2번 측정값을 그래프로 그리면 모양은? '), ('_', '______________________________')]]),
  qs=[('기본', 'text', '용수철을 밀어서 줄였을 때, 줄어든 길이가 길수록 탄성력은 어떻게 될까?', '( 커진다  /  작아진다  /  같다 )'),
      ('적용', 'numbers', 'q-spring', '6 N → ________ cm,     10 cm → ________ N')],
  exit='생활 속에서 탄성력을 이용하는 예를 하나 들고, 탄성력의 방향을 설명해 보세요.',
  self='탄성력의 방향 ☆☆☆☆☆    길이와 탄성력의 관계 ☆☆☆☆☆'),
 5: dict(
  sec2=dict(kind='predict', item='predict-slope', title='어느 쪽이 더 잘 버틸까? — 예상하고 확인하기', scene='예상하기 · 마찰력', page='해보기'),
  concept=(['마찰력', '마찰력의 크기를 바꾸는 것'], [
   [('n', '· 마찰력 : 두 물체의 접촉면에서 물체의 운동을 '), ('no', 23), ('_', '__________'), ('n', ' 하는 힘')],
   [('n', '· 마찰력의 방향 : 물체가 운동하는(하려는) 방향과 '), ('_', '__________'), ('n', ' 방향')],
   [('n', '· 접촉면이 '), ('_', '__________'), ('n', ' 수록, 물체의 무게가 '), ('_', '__________'), ('n', ' 수록 마찰력이 크다.')],
   [('n', '· 접촉면의 넓이와 마찰력의 크기는 '), ('_', '______________'), ('n', ' .')]],
   '밀어도 움직이지 않을 때도 마찰력이 미는 힘과 평형을 이뤄요'),
  sec4=dict(title='태블릿 실험 — 마찰력 비교하기', scene='마찰력의 크기를 바꾸는 것',
            lines=[[('n', '· 마찰력이 가장 큰 조건 :  접촉면 '), ('_', '__________'), ('n', ' ,   무게 '), ('_', '__________')],
                   [('n', '· 바닥에 닿는 면을 바꾸었을 때 결과 : '), ('_', '______________________________')]]),
  qs=[('기본', 'choice', 'q-fric', None),
      ('적용', 'text', '같은 나무 도막을 매끈한 면에서 당기면 0.6 N, 거친 면에서 당기면 1.2 N에서 움직이기 시작했다. 도막 2개를 쌓아 거친 면에서 당기면 몇 N이 필요할까?', '________ N')],
  exit='마찰력을 크게 해서 이용하는 예와 작게 해서 이용하는 예를 하나씩 써 보세요.',
  self='마찰력의 방향 ☆☆☆☆☆    크기에 영향을 주는 요인 ☆☆☆☆☆'),
 6: dict(
  sec2=dict(kind='predict', item='predict-drop', title='누가 부력을 받을까? — 예상하고 확인하기', scene='예상하기 · 부력을 받는 것은?', page=''),
  concept=(['부력의 크기', '부력의 크기'], [
   [('n', '· 부력 : 물이 물체를 '), ('_', '__________'), ('n', ' 쪽으로 밀어 올리는 힘')],
   [('n', '· 부력의 크기 = 공기 중에서의 무게 − '), ('no', 26), ('_', '______________________')],
   [('n', '· 물에 잠긴 부피가 '), ('no', 27), ('_', '__________'), ('n', ' 부력이 크다.  (다 잠긴 뒤에는 깊이와 관계없다)')]],
   '물에 뜨는 물체도, 가라앉는 물체도 부력을 받아요'),
  sec4=dict(title='태블릿 실험 — 물속에서 부력 측정하기', scene='물속에서 부력 측정하기',
            lines=[[('n', '· 저울 눈금 :  잠기기 전 '), ('_', '______ N'), ('n', '    절반 '), ('_', '______ N'), ('n', '    완전히 '), ('_', '______ N')],
                   [('n', '· 부력 :  절반 잠겼을 때 '), ('_', '______ N'), ('n', '    완전히 잠겼을 때 '), ('_', '______ N')]]),
  qs=[('기본', 'choice', 'q-b1', None), ('적용', 'choice', 'q-b2', None)],
  exit='물에 가라앉은 돌도 부력을 받는지, 까닭과 함께 써 보세요.',
  self='부력의 방향 ☆☆☆☆☆    부력의 크기 구하기 ☆☆☆☆☆'),
 7: dict(
  sec2=dict(kind='predict', item='predict-why', title='무엇이 변할까? — 예상하고 확인하기', scene='예상하기 · 무엇이 변할까?', page=''),
  concept=(['힘과 운동의 관계', '7 · 정리 · 힘의 방향과 운동'], [
   [('n', '· 힘이 운동 방향과 같으면 점점 '), ('no', 28), ('_', '__________'), ('n', ' ,  반대이면 점점 '), ('no', 29), ('_', '__________'), ('n', ' .')],
   [('n', '· 힘이 운동 방향과 수직이면 '), ('no', 30), ('_', '__________'), ('n', ' 은 그대로이고 '), ('no', 31), ('_', '__________'), ('n', ' 만 변한다.')],
   [('n', '· 힘이 운동 방향과 비스듬하면 '), ('_', '__________'), ('n', ' 과 '), ('_', '__________'), ('n', ' 이 모두 변한다.')]],
   '운동 상태 = 속력(빠르기) + 운동 방향'),
  sec4=dict(title='태블릿 실험 — 힘의 방향과 운동', scene='힘과 운동의 관계',
            lines=[[('n', '· 속력은 그대로이고 운동 방향만 바뀌는 힘의 방향 : '), ('_', '______________________')],
                   [('n', '· 점점 느려지는 힘의 방향 : '), ('_', '______________________')]]),
  qs=[('기본', 'choice', 'q-t3', None)],
  exit='힘의 방향에 따라 운동이 어떻게 변하는지 생활 속 예와 함께 설명해 보세요.',
  self='힘의 방향과 운동 ☆☆☆☆☆    속력과 방향 구분 ☆☆☆☆☆'),
 8: dict(
  sec2=dict(kind='predict', item='predict-bal', title='가만히 있어도 힘이 작용할까? — 예상하고 확인하기', scene='예상하기 · 힘이 작용할까?', page=''),
  concept=(['8 · 책은 왜 떨어지지 않을까?', '8 · 정리 · 힘의 평형'], [
   [('n', '· 두 힘이 평형을 이루는 조건 : 크기가 '), ('no', 32), ('_', '________'), ('n', ' ,  방향이 '), ('no', 33), ('_', '________'), ('n', ' ,  한 '), ('no', 34), ('_', '________'), ('n', ' 위에서 작용한다.')],
   [('n', '· 책상 위의 책 : 중력과 '), ('_', '________________'), ('n', ' 이 평형을 이룬다.')],
   [('n', '· 평형이면 정지한 물체는 계속 '), ('no', 35), ('_', '________'), ('n', ' ,  운동하던 물체는 같은 '), ('no', 36), ('_', '________'), ('n', ' 로 계속 운동한다.')]],
   '힘의 평형 = 알짜힘 0 → 운동 상태가 변하지 않는다'),
  sec4=dict(title='해 보기 — 힘의 평형 만들기 (풍선 · 스포이트)', scene='해 보기 힘의 평형 만들기', sub='화면을 보며 기록하기',
            lines=[[('n', '· 풍선이 제자리에 떠 있을 때 스포이트 속 물의 양 : '), ('_', '________ mL')],
                   [('n', '· 이때 부력과 중력의 크기 : '), ('_', '______________________')]]),
  qs=[('기본', 'choice', 'q-e1', None), ('적용', 'choice', 'q-e2', None), ('적용', 'numbers', 'q-e3', '마찰력 = ________ N'),
      ('총정리 1', 'choice', 'q-t1', None), ('총정리 2', 'choice', 'q-t2', None)],
  exit='이번 단원에서 배운 힘 중 하나를 골라, 생활 속 예와 함께 설명해 보세요.',
  self='힘의 평형 ☆☆☆☆☆    단원 전체 ☆☆☆☆☆'),
}

def make_qr(url, path):
    enc = cv2.QRCodeEncoder.create()
    q = enc.encode(url)
    q = cv2.resize(q, (q.shape[1] * 10, q.shape[0] * 10), interpolation=cv2.INTER_NEAREST)
    q = cv2.copyMakeBorder(q, 0, 0, 0, 0, cv2.BORDER_CONSTANT, value=255)
    cv2.imwrite(path, cv2.resize(q, (410, 410), interpolation=cv2.INTER_NEAREST))
    back = cv2.QRCodeDetector().detectAndDecode(cv2.imread(path))[0]
    assert back == url, (back, url)

def build(n):
    L = next(x for x in BL.LESSONS if x['n'] == n)
    C = WS[n]; IT = items_of(n); TI = titles_of(n)
    def scr(key):
        for i, t in enumerate(TI):
            if key in t and not t.startswith('표지'): return i + 1
        raise SystemExit('장면 없음 %d %s' % (n, key))
    out = []
    # 머리 · 이름 · 목표
    h = copy.deepcopy(T['header']); tcs = h.findall('.//w:tc', NS)
    set_run(runs(tcs[0].findall('w:p', NS)[1])[0], L['name'])
    set_run(runs(tcs[1].findall('w:p', NS)[0])[0], str(n))
    out += [h, copy.deepcopy(T['gap']), copy.deepcopy(T['name']), copy.deepcopy(T['gap'])]
    g = copy.deepcopy(T['goal']); gt = g.findall('.//w:tc', NS); gp = gt[0].findall('w:p', NS)
    set_run(runs(gp[1])[0], '· ' + L['goals'][0]); set_run(runs(gp[2])[0], '· ' + L['goals'][1])
    set_run(runs(gp[3])[0], '수업 화면 1~%d' % len(TI))
    set_run(runs(gt[1].findall('w:p', NS)[2])[0], '%d차시 화면 보기' % n)
    out.append(g)
    # 0 O/X
    out.append(sec_header(0, '내 생각 점검  O / X', '수업 처음과 끝에 한 번씩'))
    ox = IT['ox-pre']['statements']
    out.append(table3(['문장', '수업 전', '수업 후'], [['%d. %s' % (i + 1, s['t']), 'O  ·  X', 'O  ·  X'] for i, s in enumerate(ox)], [7106, 1400, 1400]))
    # 1 생각 열기
    out.append(sec_header(1, '생각 열기', '화면 1'))
    out.append(question('질문', L['hook']))
    out.append(box())
    # 2 예상하고 확인하기 / 실험 기록
    s2 = C['sec2']
    out.append(sec_header(2, s2['title'], ('화면 %d · %s' % (scr(s2['scene']), s2['page'])) if s2['page'] else ('화면 %d' % scr(s2['scene']))))
    if s2['kind'] == 'predict':
        it = IT[s2['item']]
        out.append(instr([('n', '화면을 보기 전에 '), ('b', '예상'), ('n', '에 ✓, 확인한 뒤 '), ('b', '결과'), ('n', '에 ✓ 하세요.')]))
        rows = []
        for c in it['cards']:
            opts = '  '.join('□' + o for o in (c.get('options') or it['options']))
            rows.append(['%s  %s' % (c['k'], c['t']), opts, opts])
        out.append(table3(['상황', '예상', '결과'], rows, [2906, 3500, 3500]))
        if it.get('note'): out.append(note('※ ' + it['note']))
    else:
        out.append(instr(s2['guide']))
        out.append(table3(s2['header'], s2['rows'], [5106, 2400, 2400]))
    # 3 개념 정리
    keys, lines, tip = C['concept'][:3]
    a, b = scr(keys[0]), scr(keys[1])
    rng = a if a == b else '%d~%d' % (a, b)
    out.append(sec_header(3, '개념 정리', (C['concept'][3] % rng) if len(C['concept']) > 3 else '화면 %s · 동그라미 번호 = 화면의 파란 번호' % rng))
    out += [blank_line(l) for l in lines]
    out.append(note('· ' + tip))
    # 4 태블릿 실험
    s4 = C['sec4']
    out.append(sec_header(4, s4['title'], '화면 %d · %s' % (scr(s4['scene']), s4.get('sub', '태블릿으로 해 보기'))))
    out += [blank_line(l) for l in s4['lines']]
    # 5 확인 문제
    qi = [i + 1 for i, t in enumerate(TI) if any(k in t for k in ('문제', '확인하기', '서술'))]
    out.append(sec_header(5, '확인 문제', '화면 %d~%d' % (min(qi), max(qi))))
    for lab, kind, ref, line in C['qs']:
        if kind == 'choice':
            it = IT[ref]; out.append(question(lab, it['guide']))
            out += [option(c) for c in it['choices']]
        elif kind == 'numbers':
            it = IT[ref]; out.append(question(lab, it['guide'] + ' ' + ' / '.join(f['label'] + '은(는)?' for f in it['fields'])))
            out.append(answer('', line))
        else:
            out.append(question(lab, ref)); out.append(answer('', line))
    (q1, _), (q2, _) = L['write']
    strip = lambda t: re.sub(r'<[^>]+>', '', t)
    out += [question('서술', strip(q1)), box(), question('도전', strip(q2)), box()]
    # 나가기
    out.append(copy.deepcopy(T['cut']))
    ex = copy.deepcopy(T['exit']); ep = ex.findall('.//w:p', NS)
    set_run(runs(ep[1])[0], C['exit']); set_run(runs(ep[2])[1], L['next']); set_run(runs(ep[3])[0], '스스로 평가   ' + C['self'])
    out.append(ex)
    out.append(copy.deepcopy(T['sect']))

    doc = copy.deepcopy(DOC); body = doc.find('w:body', NS)
    for el in list(body): body.remove(el)
    for el in out: body.append(el)
    xml = etree.tostring(doc, xml_declaration=True, encoding='UTF-8', standalone=True)

    # 쓰지 않는 그림 정리 + QR 바꾸기
    used = set(re.findall(rb'r:embed="([^"]+)"', xml))
    rels = etree.fromstring(src.read('word/_rels/document.xml.rels'))
    drop = []
    for rel in list(rels):
        if rel.get('Type', '').endswith('/image') and rel.get('Id').encode() not in used:
            drop.append('word/' + rel.get('Target')); rels.remove(rel)
    qr_rel = re.search(rb'r:embed="([^"]+)"', etree.tostring(g)).group(1).decode()
    qr_target = 'word/' + next(r.get('Target') for r in rels if r.get('Id') == qr_rel)
    qr_png = '/tmp/qr%d.png' % n
    make_qr(SITE + 'g1/force/lesson%d.html?s=1' % n, qr_png)
    path = os.path.join(OUT, '%d차시_%s_활동지.docx' % (n, L['name'].replace(' · ', '_')))
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        for info in src.infolist():
            nm = info.filename
            if nm.endswith('/') or nm in drop: continue
            if nm == 'word/document.xml': data = xml
            elif nm == 'word/_rels/document.xml.rels': data = etree.tostring(rels, xml_declaration=True, encoding='UTF-8', standalone=True)
            elif nm == qr_target: data = open(qr_png, 'rb').read()
            else: data = src.read(nm)
            z.writestr(nm, data)
    print(path)
    return path

if __name__ == '__main__':
    for n in [int(x) for x in sys.argv[5:]] or range(2, 9):
        build(n)
