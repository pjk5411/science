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


def add(html, v):
    html = html.replace(HEAD, '').replace(BLANK, '')
    html = re.sub(r'<script src="\.\./\.\./coverfx\.js\?v=[0-9a-z]+"></script>\n', '', html)
    tag = '<script type="module" src="../../live-tv.js'
    i = html.rindex(tag)
    html = html[:i] + '<script src="../../coverfx.js?v=%s"></script>\n' % v + html[i:]
    html = ink_tag(html)
    return html.replace('</head>', HEAD + (BLANK if 'class="blank bk"' in html else '') + '</head>', 1)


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
