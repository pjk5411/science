// 5차시 「오줌싸개 인형의 비밀」에서 학생 기기로 보내는 활동과 정답 (tools/build_gas.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211g5';

export const LESSON_ID = 'gas-5';
export const LESSON_TITLE = '기체의 성질 5차시 · 오줌싸개 인형의 비밀';

const OX = [{"t": "기체의 온도가 높아지면 부피가 커진다.", "a": true}, {"t": "인형 속 공기를 식히면 공기의 부피가 커진다.", "a": false}, {"t": "인형의 물줄기는 도자기가 뜨거워져 오그라들며 짜내는 것이다.", "a": false}, {"t": "갇힌 공기가 식으면 빨대 속 방울이 아래로 내려간다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-doll": {"type": "predict", "title": "예상하기 · 구멍 하나뿐인 인형", "guide": "그림의 A, B, C에서 일어날 일을 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "뜨거운 물에 담그면 구멍에서", "options": ["공기가 나온다", "물이 들어간다", "아무 일도 없다"], "a": ["공기가 나온다"]}, {"k": "B", "t": "이어서 찬물에 담그면 구멍으로", "options": ["공기가 나온다", "물이 들어간다", "아무 일도 없다"], "a": ["물이 들어간다"]}, {"k": "C", "t": "꺼내서 머리에 뜨거운 물을 부으면", "options": ["물이 나온다", "물이 들어간다", "아무 일도 없다"], "a": ["물이 나온다"]}]},
  "sim-doll": {"type": "sim-doll", "title": "탐구 1 · 물줄기를 만들어라", "guide": "인형과 주전자를 끌어서 물줄기가 나오는 방법을 찾아보세요.", "target": {"text": "인형에서 물줄기가 힘차게 나오게 만들어요"}, "ok": (v) => !!v.squirt},
  "q-doll": {"type": "choice", "title": "확인 문제 · 물줄기의 까닭", "guide": "물이 든 인형의 머리에 뜨거운 물을 부으면 물이 뿜어져 나오는 까닭은?", "choices": ["① 부은 물이 인형 속으로 스며들어 넘치기 때문", "② 인형 속 공기의 온도가 높아져 부피가 커지며 물을 밀어내기 때문", "③ 도자기가 오그라들어 물을 짜내기 때문", "④ 공기 입자 하나하나가 커지기 때문"], "a": 1},
  "sim-straw": {"type": "sim-straw", "title": "탐구 2 · 빨대 속 공기", "guide": "얼음이나 뜨거운 물을 끌어 넣고, 방울이 멈추면 눈금을 기록하세요.", "target": {"text": "서로 다른 온도 4곳에서 방울의 눈금을 기록해요"}, "ok": (v) => (v.recs || []).length >= 4},
  "q-straw": {"type": "choice", "title": "확인 문제 · 빨대를 식히면", "guide": "끝을 막은 빨대 장치를 담근 물이 식으면 방울은 어떻게 될까?", "choices": ["① 위로 올라간다", "② 아래로 내려간다", "③ 그대로 있다", "④ 방울이 점점 커진다"], "a": 1},
  "sim-kelvin": {"type": "sim-kelvin", "title": "★ 도전(교육과정 밖) · 계속 식히면?", "guide": "온도를 바꿔 점 3개를 찍고, 예상한 뒤 선을 늘여 보세요. 시험에는 나오지 않는 도전이에요.", "target": {"text": "점 3개를 찍고, 예상한 뒤 선을 늘여 봐요"}, "ok": (v) => !!v.line},
  "sim-collide": {"type": "sim-collide", "title": "★ 도전(교육과정 밖) · 더 자주 부딪칠까?", "guide": "예상한 뒤 온도를 높여 재어 비교해 보세요. 시험에는 나오지 않는 도전이에요.", "target": {"text": "예상한 뒤, 처음과 데운 뒤를 재어 비교해요"}, "ok": (v) => !!v.guess && (v.recs || []).length >= 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 기체 입자가 벽에 충돌해서 압력이 생긴다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 풍선을 냉동실에 넣으면 어떻게 될까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
