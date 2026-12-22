"""첫 화면(표지): coverfx.js 를 화면과 함께 바로 불러, 예전 모양이 잠깐 비치지 않게 한다.
빌드 스크립트가 HTML 을 저장하기 직전에 add(html, 버전) 을 부른다. 여러 번 불러도 한 번만 들어간다."""
import re

# coverfx.js 가 준비(.cvr)되기 전에는 표지를 숨긴다. 파일을 못 불러와도 3초 뒤에는 보인다.
HEAD = ('<style id="cvwait">[id^="sc-cover"]:not(.cvr){opacity:0;animation:cvwait 0s 3s forwards}'
        '@keyframes cvwait{to{opacity:1}}</style>')   # 줄바꿈 없음: 열·태양계 빌드가 틀을 줄 번호로 읽는다


# 설명 카드 속 번호 빈칸(<span class="blank bk">)의 모양과, 그림이 쓰는 도구 window.BK (2026-12-22)
# stepFix 가 빈칸 정답을 다음 단계로 나누면 단계 번호가 밀리므로, 그림은 BK(장면id, 단계) 로
#   .st = 열린 설명 카드 수(그림의 예전 단계 번호), .ok(n) = 빈칸 n 이 열렸는지 를 읽는다.
BLANK = ('<style id="bkcss">.blank.bk{min-width:130px;padding:0 8px;margin:0 3px;border-bottom-width:3px;white-space:nowrap;line-height:1.25}'
         '.blank.bk .no{position:static;display:inline-block;width:30px;height:30px;line-height:30px;font-size:20px;margin-right:8px;vertical-align:middle}</style>'
         '<script id="bkjs">window.BK=function(id,s){var c=document.getElementById(id),k={},o={};'
         'c.querySelectorAll(".st[data-s]").forEach(function(e){if(+e.dataset.s<=s)k[e.dataset.s]=1});'
         'c.querySelectorAll(".blank[data-s]").forEach(function(e){if(+e.dataset.s<=s)o[e.querySelector(".no").textContent]=1});'
         'return {st:Object.keys(k).length,ok:function(n){return !!o[n]}}}</script>')


# 번호 빈칸 전체 켬/끔. False 로 바꾸고 각 단원을 다시 빌드하면 빈칸이 모두 사라지고 정답이 굵은 글씨로 보인다.
BLANKS_ON = True

# 장면 그림(sims)이 BK 를 직접 쓰지 않는 차시용 자동 맞춤 (2026-12-22)
#   ① 그림에는 빈칸을 빼고 센 단계 번호(열린 카드 수)를 넘겨 그림이 밀리지 않게 하고
#   ② 아직 열지 않은 정답이 같은 장면 캔버스 글자에 있으면 ①②③ 번호로 가린다(data-nomask 를 단 빈칸은 가리지 않음).
BKAUTO = ('<script id="bkauto">window.BKREG=function(id,sc,o){if(!sc.querySelector(".blank.bk"))return;var f=o.step||function(){},ls=-1,lt=-1;'
          'o.step=function(s,i){var b=BK(id,s),same=b.st===lt&&s>ls;ls=s;lt=b.st;'
          'sc._bk=[].map.call(sc.querySelectorAll(".blank.bk:not([data-nomask])"),function(e){var n=e.querySelector(".no").textContent;return b.ok(n)?null:[e.querySelector(".ans").textContent,String.fromCharCode(+n<21?9311+ +n:+n<36?12860+ +n:12941+ +n)]}).filter(Boolean);'
          'if(!same)f.call(o,b.st,i)}};'
          '(function(P){function m(c,s){var v=c.canvas,k;if(v._sc===undefined&&v.isConnected)v._sc=v.closest("section.scene");k=v._sc&&v._sc._bk;if(k&&k.length){s=String(s);k.forEach(function(a){s=s.split(a[0]).join(a[1])})}return s}'
          '["fillText","strokeText","measureText"].forEach(function(n){var g=P[n];P[n]=function(s){var a=[].slice.call(arguments);a[0]=m(this,s);return g.apply(this,a)}})})(CanvasRenderingContext2D.prototype)</script>')
REG = "if(s)s._sim=o}"


def add(html, v):
    html = html.replace(HEAD, '').replace(BLANK, '').replace(BKAUTO, '')
    if not BLANKS_ON:
        html = re.sub(r'<span class="blank bk"[^>]*><i class="no">\d+</i><b class="ans">(.*?)</b></span>', r'<b>\1</b>', html)
    auto = 'class="blank bk"' in html and 'BK(scId' not in html
    if auto:
        assert html.count(REG) == 1
        html = html.replace(REG, "if(s){s._sim=o;if(window.BKREG)BKREG(id,s,o)}}")
    html = re.sub(r'<script src="\.\./\.\./coverfx\.js\?v=[0-9a-z]+"></script>\n', '', html)
    tag = '<script type="module" src="../../live-tv.js'
    i = html.rindex(tag)
    html = html[:i] + '<script src="../../coverfx.js?v=%s"></script>\n' % v + html[i:]
    html = ink_tag(html)
    return html.replace('</head>', HEAD + (BLANK if 'class="blank bk"' in html else '') + (BKAUTO if auto else '') + '</head>', 1)


def ink_tag(html):
    """판서 공통 파일 ink.js 를 live-tv.js 와 따로도 부른다(인터넷이 막혀 live-tv.js 가 안 떠도 판서는 되게).
    live-tv.js 가 가져오는 ink.js 와 같은 주소(?v=)로 불러야 한 번만 실행된다."""
    import os
    lt = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'live-tv.js'), encoding='utf-8').read()
    iv = re.search(r"import '\./ink\.js\?v=(\w+)'", lt).group(1)
    html = re.sub(r'<script type="module" src="\.\./\.\./ink\.js\?v=[0-9a-z]+"></script>\n', '', html)
    tag = '<script type="module" src="../../live-tv.js'
    i = html.rindex(tag)
    return html[:i] + '<script type="module" src="../../ink.js?v=%s"></script>\n' % iv + html[i:]
