"""A4 학습지 인쇄 보정: 연한 회색 글씨를 진하게, 아래 줄(저작권·슬로건·쪽·직인)을 새로 그림.
publish 뒤(또는 새 학습지를 올리기 전)에 한 번 실행한다. 이미 보정한 PDF는 건너뛴다.
  python3 printfix.py <notes 폴더 또는 차시 폴더> ...
"""
import sys, io, base64, pathlib, pikepdf, pypdfium2 as pdfium
from PIL import Image
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).resolve().parent
KINDS=('basic','basic-teacher','hw-blank','hw-full'); MARK='/JvPrintFix'
FONT=base64.b64encode((H/'.cache/PretendardVariable.woff2').read_bytes()).decode()
SEAL=base64.b64encode((H/'seal-blue-j3.svg').read_bytes()).decode()
DARK={(0.541,0.577,0.659):(0.318,0.361,0.447),(0.541,0.588,0.659):(0.318,0.361,0.447),
      (0.58,0.639,0.722):(0.392,0.455,0.545),(0.392,0.455,0.545):(0.278,0.333,0.412)}
def dark(v):
    for k,n in DARK.items():
        if all(abs(a-b)<0.0025 for a,b in zip(v,k)): return n
def recolor(pdf,obj,seen,is_page):
    res=obj.obj.get('/Resources') if is_page else obj.get('/Resources')
    out=[]; changed=False
    for ins in pikepdf.parse_content_stream(obj):
        ops=ins.operands
        if str(ins.operator) in ('rg','RG','sc','SC','scn','SCN') and len(ops)==3:
            n=dark([float(x) for x in ops])
            if n: ins=pikepdf.ContentStreamInstruction(list(n),ins.operator); changed=True
        out.append(ins)
    if changed:
        data=pikepdf.unparse_content_stream(out)
        if is_page: obj.obj['/Contents']=pdf.make_stream(data)
        else: obj.write(data)
    if res is not None and '/XObject' in res:
        for x in res['/XObject'].as_dict().values():
            if x.get('/Subtype')=='/Form' and x.objgen not in seen:
                seen.add(x.objgen); recolor(pdf,x,seen,False)
def find_rule(im,hw):
    g=im.convert('L'); px=g.load(); W,Hh=g.size
    lo,hi,th=(1680,1722,190) if hw else (1655,1712,245)
    # 상자 테두리가 아니라 맨 아래에 있는 긴 선(쪽 아래 구분선)을 고른다. 손그림 선은 흔들려 여러 줄에 걸친다
    ns={y:sum(px[x,y]<th for x in range(150,1100)) for y in range(lo,hi)}
    ys=[y for y in ns if ns[y]>=(300 if hw else 900)]
    if not ys: raise SystemExit('아래 선을 못 찾음')
    return max((y for y in ys if y>=ys[-1]-6),key=ns.get)
def overlay(pg,w,h,y,bg,hw,no):
    k=0.48                                   # 150dpi 픽셀 → pt
    x0,x1=(110,1193) if hw else (66,1176)
    top=(y+6 if hw else y+4)*k
    num=f'- {no} -' if hw else f'{no} / 2쪽'
    pg.set_content(f'''<style>@font-face{{font-family:P;src:url(data:font/woff2;base64,{FONT});font-weight:100 900}}
@page{{size:{w}pt {h}pt;margin:0}}*{{margin:0;padding:0}}body{{width:{w}pt;height:{h-1}pt;position:relative;font-family:P;-webkit-print-color-adjust:exact}}
.c{{position:absolute;left:{(98 if hw else 40)*k}pt;right:{(20 if hw else 30)*k}pt;top:{top}pt;bottom:0;background:rgb{bg}}}
.f{{position:absolute;left:{x0*k}pt;width:{(x1-x0)*k}pt;top:{(y+18)*k-8}pt;height:16pt;display:flex;align-items:center;justify-content:space-between;white-space:nowrap;font-size:6pt;color:#334155}}
img{{width:62pt;display:block}}</style><div class="c"></div><div class="f"><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><b>JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</b><b>{num}</b><img src="data:image/svg+xml;base64,{SEAL}"></div>''')
    pg.evaluate('document.fonts.ready')
    return pg.pdf(prefer_css_page_size=True,print_background=True,page_ranges='1')
def fix(f,pg):
    pdf=pikepdf.open(f,allow_overwriting_input=True)
    if MARK in pdf.docinfo: return False
    hw=f.stem.startswith('hw'); d=pdfium.PdfDocument(f.read_bytes()); keep=[]
    for i,p in enumerate(pdf.pages):
        im=d[i].render(scale=150/72).to_pil().convert('RGB')
        y=find_rule(im,hw); bg=im.getpixel((620,im.height-4))
        w,h=float(p.mediabox[2]),float(p.mediabox[3])
        recolor(pdf,p,set(),True)
        o=pikepdf.open(io.BytesIO(overlay(pg,w,h,y,bg,hw,i+1))); keep.append(o)
        pikepdf.Page(p).add_overlay(o.pages[0],pikepdf.Rectangle(0,0,w,h))
    pdf.docinfo[MARK]='1'
    pdf.save(f,compress_streams=True,object_stream_mode=pikepdf.ObjectStreamMode.generate)
    d=pdfium.PdfDocument(f.read_bytes())
    for i in range(len(d)):
        j=f.with_name(f'{f.stem}-{i+1}.jpg')
        if j.exists():
            size=Image.open(j).size
            d[i].render(scale=(size[0]+1)/d[i].get_width()).to_pil().convert('RGB').resize(size,Image.LANCZOS).save(j,quality=85)
    return True
def main(args):
    files=sorted(f for a in args for f in pathlib.Path(a).rglob('*.pdf') if f.stem in KINDS)
    done=skip=0; bad=[]
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page()
        for f in files:
            try:
                if fix(f,pg): done+=1
                else: skip+=1
            except BaseException as e: bad.append((str(f),str(e)))
        b.close()
    print('보정',done,'건너뜀',skip,'실패',len(bad),bad[:10])
if __name__=='__main__': main(sys.argv[1:])
