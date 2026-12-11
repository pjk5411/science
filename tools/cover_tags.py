"""첫 화면(표지): coverfx.js 를 화면과 함께 바로 불러, 예전 모양이 잠깐 비치지 않게 한다.
빌드 스크립트가 HTML 을 저장하기 직전에 add(html, 버전) 을 부른다. 여러 번 불러도 한 번만 들어간다."""
import re

# coverfx.js 가 준비(.cvr)되기 전에는 표지를 숨긴다. 파일을 못 불러와도 3초 뒤에는 보인다.
HEAD = ('<style id="cvwait">[id^="sc-cover"]:not(.cvr){opacity:0;animation:cvwait 0s 3s forwards}'
        '@keyframes cvwait{to{opacity:1}}</style>')   # 줄바꿈 없음: 열·태양계 빌드가 틀을 줄 번호로 읽는다


def add(html, v):
    html = html.replace(HEAD, '')
    html = re.sub(r'<script src="\.\./\.\./coverfx\.js\?v=[0-9a-z]+"></script>\n', '', html)
    tag = '<script type="module" src="../../live-tv.js'
    i = html.rindex(tag)
    html = html[:i] + '<script src="../../coverfx.js?v=%s"></script>\n' % v + html[i:]
    return html.replace('</head>', HEAD + '</head>', 1)
