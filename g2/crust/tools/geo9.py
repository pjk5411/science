# 지진(USGS, 2007~2016, 규모 5.5+) · 화산(스미스소니언 GVP, 홀로세) · 판 경계(Bird 2003) → JS 자료
import csv, json, math, sys, datetime
D = sys.argv[1]; OUT = sys.argv[2]
q = []
for r in csv.DictReader(open(D + '/plotly/earthquakes-23k.csv', encoding='utf-8')):
    s = r['Date']
    y = int(s[6:10]) if s[2] == '/' else int(s[0:4])
    m = float(r['Magnitude'])
    if 2007 <= y <= 2016 and m >= 5.5:
        md = (int(s[0:2]) - 1) * 30 + int(s[3:5]) if s[2] == '/' else 0
        q.append((y, md, float(r['Longitude']), float(r['Latitude'])))
q.sort()
v = []
for r in csv.DictReader(open(D + '/plotly/volcano_db.csv', encoding='utf-8', errors='replace')):
    try: v.append((float(r['Longitude']), float(r['Latitude'])))
    except ValueError: pass
def dp(pts, eps):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]; dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy)
    best, bi = 0, 0
    for i in range(1, len(pts) - 1):
        x, y = pts[i]
        d = abs(dy * (x - x1) - dx * (y - y1)) / L if L > 1e-9 else math.hypot(x - x1, y - y1)
        if d > best: best, bi = d, i
    if best <= eps: return [pts[0], pts[-1]]
    return dp(pts[:bi + 1], eps)[:-1] + dp(pts[bi:], eps)
# 작은 판(미소판)은 둘레의 큰 판에 합쳐, 교과서처럼 큰 판의 경계만 남김
PAR = {'AM':'EU','YA':'EU','ON':'EU','SU':'EU','BU':'EU','AT':'EU','AS':'EU','MS':'EU','BS':'EU','OK':'NA','SO':'AF','AP':'SA','ND':'SA',
 'MA':'PS','CR':'PA','BH':'AU','TO':'AU','KE':'AU','NB':'AU','SB':'AU','SS':'AU','WL':'AU','MN':'AU','NI':'AU','FT':'AU','BR':'AU','NH':'PA','MO':'AU','TI':'AU',
 'CL':'PA','GP':'NZ','EA':'NZ','JZ':'NZ','PM':'CA','RI':'CO','SL':'AN','SW':'SA'}
B = []
g = json.load(open(D + '/plates/GeoJSON/PB2002_boundaries.json', encoding='utf-8'))
for f in g['features']:
    pr = f['properties']
    if PAR.get(pr['PlateA'], pr['PlateA']) == PAR.get(pr['PlateB'], pr['PlateB']): continue
    geo = f['geometry']
    lines = geo['coordinates'] if geo['type'] == 'MultiLineString' else [geo['coordinates']]
    for ln in lines:
        pts = [(p[0], p[1]) for p in ln]
        B.append(dp(pts, .35))
# 지진마다 경계에서 300 km 안인지
def km(a, b):
    la1, la2 = math.radians(a[1]), math.radians(b[1]); dl = math.radians(b[0] - a[0])
    return 6371 * math.acos(max(-1, min(1, math.sin(la1)*math.sin(la2) + math.cos(la1)*math.cos(la2)*math.cos(dl))))
BP = []
for l in B:
    for i in range(len(l) - 1):
        a, b = l[i], l[i+1]; d = b[0] - a[0]
        if d > 180: d -= 360
        if d < -180: d += 360
        n = max(1, int(math.hypot(d, b[1]-a[1]) / 1.0))
        for k in range(n + 1): BP.append((a[0] + d*k/n, a[1] + (b[1]-a[1])*k/n))
def near(p): return any(abs(x[1]-p[1]) < 3 and km(p, x) <= 300 for x in BP)
nr = ''.join('1' if near((e[2], e[3])) else '0' for e in q)
print('near300', nr.count('1') / len(nr))
years = [sum(1 for e in q if e[0] == y) for y in range(2007, 2017)]
enc = lambda seq: [int(round(a * 10)) for p in seq for a in p]
data = {'n': years, 'q': enc([(e[2], e[3]) for e in q]), 'v': enc(v), 'b': [enc(l) for l in B], 'near': nr}
open(OUT, 'w').write('var GD9=' + json.dumps(data, separators=(',', ':')) + ';\n')
print('quakes', len(q), 'volc', len(v), 'bound', len(B), sum(len(l) for l in B), 'years', years)
