"""힘 단원 빌드 마지막 단계: 완성 화면에서 직접 고친 내용(그림 교체, 6차시 끌기 수리 등)을 다시 입힌다.
내용은 tools/force_fix.txt. build_force1.py(1차시)와 build_lessons.py(2~8차시)가 부른다."""
import os, re

def _load():
    t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'force_fix.txt'), encoding='utf-8').read()
    return [(int(n), a, b) for n, a, b in re.findall(r'^@@ (\d+)\n<<<<\n(.*?)\n====\n(.*?)\n>>>>$', t, flags=re.S | re.M)]

def apply(html, n):
    for ln, frm, to in _load():
        if ln != n:
            continue
        assert html.count(frm) == 1, 'force_fix.txt %d차시: 바꿀 곳을 못 찾았어요 → %s' % (n, frm[:120])
        html = html.replace(frm, to, 1)
    return html
