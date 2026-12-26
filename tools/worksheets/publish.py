"""out/ 의 PDF를 ../science-notes-g1/notes/force-N/ 에 PDF·쪽 그림·보기 화면으로 올린다. 사용: python3 publish.py 1 "힘의 표현" """
import sys, shutil, subprocess, pathlib
H=pathlib.Path(__file__).resolve().parent; n,title=sys.argv[1],sys.argv[2]
R=H.parent.parent.parent/'science-notes-g1'   # 학년별 학습지 저장소를 science 옆에 받아 둔다
if not (R/'.git').is_dir(): sys.exit(f'{R} 가 없습니다. science-notes-g1 저장소를 먼저 받으세요.')
D=R/'notes'/f'force-{n}'; D.mkdir(parents=True,exist_ok=True)
CSS='body{margin:0;background:#2a2a2e;font-family:system-ui,sans-serif;text-align:center}a{display:inline-block;margin:12px;padding:12px 22px;border-radius:12px;background:#2997ff;color:#00131f;font-weight:800;text-decoration:none}img{display:block;width:min(900px,96%);margin:0 auto 14px;background:#fff}'
for key,name in [('basic','기본형 학생용'),('basic-teacher','기본형 교사용'),('hw-blank','손글씨 빈칸용'),('hw-full','손글씨 완성본')]:
    shutil.copy(H/'out'/f'f{n}-{key}.pdf',D/f'{key}.pdf')
    subprocess.run(['pdftoppm','-r','130','-jpeg','-jpegopt','quality=85',str(D/f'{key}.pdf'),str(D/key)],check=True)
    pages=sorted(D.glob(f'{key}-[0-9].jpg'))
    imgs=''.join(f'<img src="{p.name}" alt="{name} {i}쪽">' for i,p in enumerate(pages,1))
    (D/f'{key}.html').write_text(f'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>힘 {n}차시 {title} {name}</title><style>{CSS}</style><a href="{key}.pdf" target="_blank" rel="noopener">PDF 열기 · 인쇄</a>{imgs}\n',encoding='utf-8')
# 인쇄용 보정(직인 크기·회색 글씨·쪽 아래 저작권 줄과 슬로건). 쪽 그림도 함께 다시 만든다.
subprocess.run([sys.executable,str(H/'printfix.py'),str(D)],check=True)
