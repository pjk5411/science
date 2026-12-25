"""나눔손글씨 철필글씨 — 글자 모양을 획 윤곽으로 꺼내 글자마다 조금씩 비틀어 씀"""
import math, random, glob
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
import pen as old
from pen import catmull, CIRC
R=random.Random(19)
F=TTFont(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','.cache','cheolpilgeul-ssi.woff2'))
GS=F.getGlyphSet(); CM=F.getBestCmap(); UPM=F['head'].unitsPerEm; HM=F['hmtx']
class Flat(BasePen):
    def __init__(s): super().__init__(GS); s.c=[]
    def _moveTo(s,p): s.c.append([p])
    def _lineTo(s,p):
        a=s.c[-1][-1]; n=max(1,int(math.dist(a,p)/(UPM/25)))
        s.c[-1]+= [(a[0]+(p[0]-a[0])*i/n,a[1]+(p[1]-a[1])*i/n) for i in range(1,n+1)]
    def _curveToOne(s,b,c,d):
        a=s.c[-1][-1]
        for i in range(1,7):
            t=i/6;u=1-t
            s.c[-1].append(tuple(u**3*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t**3*d[k] for k in (0,1)))
    def _closePath(s): pass
_cache={}
def contours(ch):
    if ch not in _cache:
        p=Flat(); GS[CM[ord(ch)]].draw(p); _cache[ch]=p.c
    return _cache[ch]
def cap_height():
    ys=[y for c in contours('한') for x,y in c]; return max(ys)-min(ys)
K=0.90/(cap_height()/UPM)*1.02          # '한' 높이 = 글자 크기의 0.90
INK=['#1E293B','#2A3447']
def has(ch): return ord(ch) in CM and ch not in CIRC and ch not in '★✔✎●→×·「」'
def adv(ch,sz):
    if ch==' ': return .34*sz
    if has(ch): return HM[CM[ord(ch)]][0]*sz*K/UPM*1.02
    return old.adv(ch,sz)
def width(s,sz): return sum(adv(c,sz) for c in s)
BOXES=[]
def glyph(ch,x,y,sz):
    s=sz*K/UPM*R.uniform(.965,1.035); sx=s*R.uniform(.96,1.045)
    a=sz*.022; f=2*math.pi/(sz*R.uniform(1.0,1.6)); p1,p2=R.uniform(0,6.3),R.uniform(0,6.3)
    rot=math.radians(R.uniform(-1.8,1.8)); cr,sr=math.cos(rot),math.sin(rot)
    lean=R.uniform(-.035,.035); w2=adv(ch,sz)/2; h2=sz*.45; dy=R.uniform(-.018,.018)*sz
    d=''
    for c in contours(ch):
        pts=[]
        for u,v in c:
            px,py=u*sx-w2, -v*s+h2
            px-=py*lean; px,py=px*cr-py*sr, px*sr+py*cr
            px+=a*math.sin(py*f+p1); py+=a*math.sin(px*f+p2)
            pts.append(f'{x+w2+px:.2f} {y-h2+py+dy:.2f}')
        d+='M'+'L'.join(pts)+'Z'
    return d
def write(x,y,s,sz=18,c='#1E293B',w=None,a='start',tag=True):
    sz2=sz; W=width(s,sz)
    if a=='middle': x-=W/2
    elif a=='end': x-=W
    bold=w is not None
    if tag: BOXES.append((x,y-sz*.92,x+W,y+sz*.04,s))
    out=''; cx=x
    for i,word in enumerate(s.split(' ')):
        if i: cx+=adv(' ',sz2)
        if not word: continue
        ww=width(word,sz2); col=R.choice(INK) if c.upper() in ('#242C3D','#1E293B') else c
        g=''
        for ch in word:
            if has(ch): g+=glyph(ch,cx,y,sz2)
            else:
                g_old=old.write(cx,y,ch,sz2,col,w=(sz2*.11 if bold else None),tag=False)
                out_extra=g_old; out+=out_extra
            cx+=adv(ch,sz2)
        if g:
            t=f'translate(0 {R.uniform(-.8,.8):.2f}) rotate({R.uniform(-1,1):.2f} {cx-ww/2:.1f} {y-sz/2:.1f})'
            sw=sz*(.058 if bold else .028)
            out+=f'<path transform="{t}" d="{g}" fill="{col}" stroke="{col}" stroke-width="{sw:.2f}" stroke-linejoin="round"/>'
    return out
