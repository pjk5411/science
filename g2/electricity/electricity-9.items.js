// 전기 9차시 「코일이 받는 힘」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson9.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r5';

export const LESSON_ID = 'electricity-9';
export const LESSON_TITLE = '전기와 자기 9차시 · 자기장 속에서 전류가 흐르는 코일이 받는 힘';

const OX = [{"t": "구리는 자석에 붙지 않으므로, 전류가 흘러도 자석 앞의 구리 코일은 힘을 받지 않는다.", "a": false}, {"t": "코일에 흐르는 전류의 방향을 바꾸면 코일이 받는 힘의 방향도 바뀐다.", "a": true}, {"t": "코일에 흐르는 전류가 셀수록 코일이 받는 힘이 크다.", "a": true}, {"t": "자석을 뒤집어 반대 극이 마주 보게 해도 코일이 움직이는 방향은 그대로이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-force': {"type": "predict", "title": "예상하기 · 어떻게 될까? 먼저 예상해요", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "자석 바로 앞에 매단 구리 코일에 전류를 흘리면?", "options": ["가만히 있다", "옆으로 움직인다", "계속 빙글빙글 돈다"], "a": ["옆으로 움직인다"]}, {"k": "B", "t": "자석을 뒤집어 반대 극이 마주 보게 하면, 코일이 움직이는 방향은?", "options": ["처음과 반대", "처음과 같다", "움직이지 않는다"], "a": ["처음과 반대"]}, {"k": "C", "t": "자석도 뒤집고 전류의 방향도 바꾸면?", "options": ["처음과 반대", "움직이지 않는다", "처음과 같다"], "a": ["처음과 같다"]}]},
  "sim-swing": {"type": "sim-swing", "title": "탐구 · 그네 코일 실험", "guide": "스위치를 닫고, 자석을 뒤집고, 플러그를 바꿔 꽂고, 전류를 조절해요. 기록이 쌓이면 「제출」을 눌러요.", "target": {"text": "자석 뒤집기 · 전류 방향 바꾸기 · 세기 바꾸기를 해요"}, "ok": v => !!(v && v.n >= 3)},
  "sim-pole9": {"type": "sim-pole9", "title": "탐구 · 밀릴까? 끌릴까?", "guide": "자석과 전지를 눌러 네 가지 경우를 만들고, 먼저 예상한 뒤 확인해요.", "target": {"text": "네 가지 경우를 모두 예상해요"}, "ok": v => !!(v && v.n >= 4)},
  "q-move": {"type": "choice", "title": "확인 문제 · 어느 쪽으로 움직일까", "guide": "그림처럼 전류가 흐를 때 매달린 코일은?", "choices": ["① 자석 쪽으로 끌려온다.", "② 자석 반대쪽으로 밀려난다.", "③ 움직이지 않는다."], "a": 0},
  "q-rev": {"type": "choice", "title": "확인 문제 · 방향 바꾸기", "guide": "자석에서 밀려난 코일을 자석 쪽으로 끌려오게 하는 방법은?", "choices": ["① 전류를 더 세게 흘린다.", "② 스위치를 열었다가 다시 닫는다.", "③ 코일에 흐르는 전류의 방향을 바꾼다."], "a": 2},
  "q-big": {"type": "choice", "title": "확인 문제 · 힘의 크기", "guide": "그네 코일이 더 크게 움직이게 하는 방법은?", "choices": ["① 전류의 방향을 바꾼다.", "② 코일에 더 센 전류를 흘린다.", "③ 자석을 코일에서 더 멀리 둔다."], "a": 1},
  "q-both": {"type": "choice", "title": "확인 문제 · 둘 다 바꾸면", "guide": "자석을 뒤집고, 동시에 전류의 방향도 바꾸면 코일이 받는 힘의 방향은?", "choices": ["① 처음과 같다.", "② 처음과 반대이다.", "③ 힘을 받지 않는다."], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 자석 앞의 코일에 전류를 흘리면 코일이 힘을 받는다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 구리는 자석에 안 붙어서 안 움직일 줄 알았는데 전류가 흐르면 움직인다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 한 번 밀리고 마는 코일을 계속 돌게 하려면 어떻게 할까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
