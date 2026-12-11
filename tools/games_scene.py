"""수업 화면에 넣는 기록 게임 장면 (games.js가 그림). 각 차시 본문 끝, 서술·도전 앞에 들어간다."""
COPY = '<div class="copy">© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</div>'
GAMES = {
    'goal': ('한 방 골인', '힘 화살표 하나로 퍽을 원 안에 멈춰라!',
             '이번엔 게임이에요. 화살표 방향이 힘의 방향, 길이가 힘의 크기예요. 힘 화살표 하나로 퍽을 노란 원에 멈추게 해 보세요. 단계마다 기회는 세 번이에요.'),
    'bal': ('밸런스 타임어택', '상자가 꼼짝 않게 힘을 맞춰라!',
            '이번엔 게임이에요. 상자에 이미 힘이 작용하고 있어요. 내 힘을 하나 더해서 상자가 움직이지 않게 만들어 보세요. 알짜힘이 0이 되어야 해요. 다섯 단계를 빨리 깰수록 좋아요.'),
    'sling': ('용수철 새총', '용수철을 얼마나 늘여야 과녁에 맞을까?',
              '이번엔 게임이에요. 용수철을 많이 늘일수록 탄성력이 커져서 공이 멀리 날아가요. 과녁까지 얼마나 늘여야 할지 생각하면서 쏴 보세요.'),
    'curl': ('마찰력 컬링', '바닥이 바뀌면 얼마나 세게 밀어야 할까?',
             '이번엔 게임이에요. 판마다 바닥이 나무, 얼음, 사포로 바뀌어요. 마찰력이 다르니까 같은 5 m를 가려면 미는 속력을 바꿔야 해요.'),
    'ship': ('침몰 직전 화물선', '가라앉기 직전까지 짐을 실어라!',
             '이번엔 게임이에요. 배의 부피와 무게를 보고 짐을 얼마나 실을 수 있을지 생각해 보세요. 너무 많이 실으면 가라앉아요. 세 번째 배는 바닷물에 띄워요.'),
    'surv': ('단원 서바이벌', '힘 단원 개념, 끝까지 살아남아라!',
             '단원을 정리하는 서바이벌 퀴즈예요. 그림을 보고 10초 안에 답해요. 틀리면 탈락이에요. 끝까지 살아남으면 보스 문제가 나와요.'),
}

def game_scene(n, unit, gid):
    title, sub, script = GAMES[gid]
    return f'''<!-- ============ 게임 · {title} ============ -->
<section class="scene s-black" id="sc-game" data-title="{n} · 게임 {title}" data-sec="{n}" data-tries="1,2,3" data-game="{gid}">
  <div class="head"><div class="tag">{n} {unit} · 게임</div><h1><span class="mtag">GAME</span>{title} <span class="mute" style="font-size:.6em">{sub}</span></h1></div>
  <div class="abs nonav gm" data-game="{gid}" style="left:120px;top:228px;width:1680px;height:760px"></div>
  <div class="abs lvb" data-k="board" style="left:120px;top:870px;width:1100px;z-index:3"></div>
  {COPY}
  <div class="script">{script} (태블릿으로 보내면 한 사람씩 해요. 보낼 때 기회 수를 고르세요. 기록이 좋은 다섯 명이 여기 이름으로 떠요.)</div>
</section>
'''

SCRIPT_TAG = '<script src="games.js?v=%s"></script>\n'
