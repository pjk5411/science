"""확인용: out/ 의 쪽 그림을 한 장으로 모음. python3 sheet.py 2"""
import sys, pathlib
from PIL import Image
O=pathlib.Path(__file__).resolve().parent/'out'; n=sys.argv[1]
for tag,keys in (('b',('basic','basic-teacher')),('h',('hw-full','hw-blank'))):
    fs=[O/f'f{n}-{k}-{i}.png' for k in keys for i in (1,2)]
    if not all(f.exists() for f in fs): continue
    ims=[Image.open(f) for f in fs]; w,h=ims[0].size; c=Image.new('RGB',(w*2+10,h*2+10),'red')
    for k,i in enumerate(ims): c.paste(i,((k%2)*(w+10),(k//2)*(h+10)))
    c.save(O/f'sheet-{n}{tag}.png')
