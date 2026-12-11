// 6차시 「기체의 온도와 부피 (탐구)」에서 학생 기기로 보내는 활동과 정답 (tools/build_gas.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'gas-6';
export const LESSON_TITLE = '기체의 성질 6차시 · 기체의 온도와 부피 (탐구)';

const OX = [{"t": "기체의 온도가 높아지면 부피가 늘어난다.", "a": true}, {"t": "주사기를 얼음물에 넣으면 피스톤이 위로 올라간다.", "a": false}, {"t": "주사기를 뜨거운 물에 넣으면 피스톤이 넣자마자 바로 끝까지 올라간다.", "a": false}, {"t": "기체의 온도가 낮아지면 부피가 줄어든다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-foil": {"type": "predict", "title": "예상하기 · 은박 풍선", "guide": "은박 풍선 속 기체를 생각해 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "추운 밖에서 풍선 속 기체의 부피는", "options": ["늘어난다", "줄어든다", "같다"], "a": ["줄어든다"]}, {"k": "B", "t": "따뜻한 실내에서 풍선 속 기체의 부피는", "options": ["늘어난다", "줄어든다", "같다"], "a": ["늘어난다"]}, {"k": "C", "t": "풍선 속 기체 입자의 개수는", "options": ["늘어난다", "줄어든다", "같다"], "a": ["같다"]}]},
  "sim-hotcold": {"type": "sim-hotcold", "title": "탐구 1 · 뜨거운 물과 얼음물", "guide": "끝을 막은 주사기를 뜨거운 물과 얼음물에 넣어 보고 피스톤의 위치를 비교하세요.", "target": {"text": "뜨거운 물과 얼음물에 모두 넣어 보고 피스톤 위치를 기록해요"}, "ok": (v) => v.hot && v.ice},
  "sim-charles": {"type": "sim-charles", "title": "탐구 2 · 자료로 그래프 그리기", "guide": "표의 값을 하나씩 눌러 그래프에 점을 찍고, 온도와 부피의 관계를 찾아보세요.", "target": {"text": "7개의 점을 모두 찍어요"}, "ok": (v) => (v.pts || []).length >= 7},
  "q-exp": {"type": "choice", "title": "확인 문제 · 무엇을 알아보는 실험일까?", "guide": "끝을 막은 주사기를 뜨거운 물과 얼음물에 넣는 실험으로 알 수 있는 것은?", "choices": ["① 압력과 기체의 부피의 관계", "② 온도와 기체의 부피의 관계", "③ 온도와 기체의 질량의 관계", "④ 압력과 입자의 크기의 관계"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 기체 입자가 벽에 충돌해서 압력이 생긴다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 풍선을 냉동실에 넣으면 어떻게 될까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
