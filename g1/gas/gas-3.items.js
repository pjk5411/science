// 3차시 「보일 법칙」에서 학생 기기로 보내는 활동과 정답 (tools/build_gas.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'gas-3';
export const LESSON_TITLE = '기체의 성질 3차시 · 보일 법칙';

const OX = [{"t": "온도가 일정할 때 압력이 2배가 되면 기체의 부피는 1/2이 된다.", "a": true}, {"t": "피스톤을 누르면 기체 입자의 크기가 작아진다.", "a": false}, {"t": "피스톤을 누르면 기체 입자의 운동이 빨라진다.", "a": false}, {"t": "부피가 줄어들면 입자가 벽에 충돌하는 횟수가 많아진다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "sim-weights": {"type": "sim-weights", "title": "실험 · 추를 올려 압력 높이기", "guide": "추를 올리거나 내리며 압력과 부피를 관찰하세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"text": "기체의 부피가 처음(20 mL)의 1/4이 되게 해요"}, "ok": (v) => v.w === 3},
  "predict-model": {"type": "predict", "title": "예상하기 · 피스톤을 누르면 입자는?", "guide": "온도가 일정할 때 피스톤을 눌러 부피를 줄였어요. 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "입자의 개수는", "options": ["늘어난다", "줄어든다", "그대로"], "a": ["그대로"]}, {"k": "B", "t": "입자의 크기는", "options": ["커진다", "작아진다", "그대로"], "a": ["그대로"]}, {"k": "C", "t": "입자 운동의 빠르기는", "options": ["빨라진다", "느려진다", "그대로"], "a": ["그대로"]}, {"k": "D", "t": "입자가 벽에 충돌하는 횟수는", "options": ["많아진다", "적어진다", "그대로"], "a": ["많아진다"]}]},
  "q-balloon": {"type": "choice", "title": "확인 문제 · 주사기 속 풍선", "guide": "주사기에 작게 분 풍선을 넣고 끝을 막은 뒤 피스톤을 당기면 풍선은?", "choices": ["① 커진다", "② 작아진다", "③ 그대로이다", "④ 터진다"], "a": 0},
  "q-boyle": {"type": "choice", "title": "확인 문제 · 피스톤을 누르면", "guide": "온도가 일정할 때 피스톤을 눌렀다. 주사기 속 기체에 대한 설명으로 옳지 않은 것은?", "choices": ["① 기체의 압력이 커진다.", "② 기체의 부피가 줄어든다.", "③ 기체 입자의 크기가 작아진다.", "④ 입자 사이의 거리가 가까워진다."], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 기체 입자가 벽에 충돌해서 압력이 생긴다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 풍선을 냉동실에 넣으면 어떻게 될까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
