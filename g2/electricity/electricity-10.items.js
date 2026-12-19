// 전기 10차시 「전동기와 활용」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson10.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261219q10';

export const LESSON_ID = 'electricity-10';
export const LESSON_TITLE = '전기와 자기 10차시 · 전동기의 원리와 생활 속 활용';

const OX = [{"t": "전동기의 코일에 흐르는 전류의 방향이 한 번도 바뀌지 않아야 코일이 계속 돈다.", "a": false}, {"t": "전류가 흐르는 코일과 자석의 같은 극끼리는 서로 밀어낸다.", "a": true}, {"t": "스피커는 코일이 받는 힘으로 진동판을 떨게 하여 소리를 낸다.", "a": true}, {"t": "코일에 흐르는 전류가 세지면 전동기는 더 느리게 돈다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-motor': {"type": "predict", "title": "예상하기 · 어떻게 될까? 먼저 예상해요", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "자석 사이의 코일에 전류를 한 방향으로만 계속 흘리면?", "options": ["계속 빙글빙글 돈다", "어느 자리에서 멈춘다", "전혀 움직이지 않는다"], "a": ["어느 자리에서 멈춘다"]}, {"k": "B", "t": "코일을 같은 방향으로 계속 돌게 하려면?", "options": ["때맞춰 전류의 방향을 바꾼다", "전류를 아주 세게 한다", "자석을 더 크게 만든다"], "a": ["때맞춰 전류의 방향을 바꾼다"]}, {"k": "C", "t": "진동판에 붙은 코일에 전류의 방향을 계속 바꿔 흘리면?", "options": ["진동판이 앞으로만 간다", "코일이 빙글빙글 돈다", "진동판이 앞뒤로 떨린다"], "a": ["진동판이 앞뒤로 떨린다"]}]},
  "sim-motor": {"type": "sim-motor", "title": "탐구 · 전동기 돌리기", "guide": "전류를 그대로 두기 → 때맞춰 방향 바꾸기 → 정류자 연결 순서로 해 보고 「제출」을 눌러요.", "target": {"text": "멈춤을 보고, 계속 돌리는 방법을 찾아요"}, "ok": v => !!(v && v.n >= 2)},
  "sim-speaker": {"type": "sim-speaker", "title": "탐구 · 스피커 속 코일", "guide": "전류 손잡이를 위아래로 끌고, 번갈아 흘리기도 해 봐요.", "target": {"text": "한 방향일 때와 번갈아 바꿀 때를 비교해요"}, "ok": v => !!(v && v.n >= 2)},
  "q-keep": {"type": "choice", "title": "확인 문제 · 계속 도는 까닭", "guide": "전동기의 코일이 같은 방향으로 계속 도는 까닭은?", "choices": ["① 구리 코일이 자석에 번갈아 붙기 때문이다.", "② 코일에 흐르는 전류의 방향이 때맞춰 바뀌기 때문이다.", "③ 고정된 자석의 N극과 S극이 계속 바뀌기 때문이다."], "a": 1},
  "q-when": {"type": "choice", "title": "확인 문제 · 바로 이 순간", "guide": "코일의 N극이 자석의 S극을 막 마주 보는 순간, 계속 돌게 하려면?", "choices": ["① 코일에 흐르는 전류의 방향을 바꾼다.", "② 전류를 그대로 흘린다.", "③ 전류를 끊고 다시 흘리지 않는다."], "a": 0},
  "q-fast": {"type": "choice", "title": "확인 문제 · 더 빠르게", "guide": "전동기가 더 빠르게 돌게 하는 방법으로 알맞은 것은?", "choices": ["① 코일에 흐르는 전류를 약하게 한다.", "② 자석을 코일에서 멀리 떼어 놓는다.", "③ 코일에 더 센 전류를 흘리거나 더 센 자석을 쓴다."], "a": 2},
  "q-use": {"type": "choice", "title": "확인 문제 · 생활 속 활용", "guide": "자기장 속 코일이 받는 힘을 이용하지 않는 것은?", "choices": ["① 선풍기", "② 스피커", "③ 전기다리미"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 전류의 방향이 때맞춰 바뀌면 코일이 계속 돈다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 자석의 극이 아니라 코일의 극이 바뀌는 것이었다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 내 방에 있는 물건 중 전동기가 든 것은 몇 개일까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
