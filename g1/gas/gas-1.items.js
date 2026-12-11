// 1차시 「기체의 압력」에서 학생 기기로 보내는 활동과 정답 (tools/build_gas.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'gas-1';
export const LESSON_TITLE = '기체의 성질 1차시 · 기체의 압력';

const OX = [{"t": "같은 힘이라도 힘을 받는 면적이 넓을수록 압력이 크다.", "a": false}, {"t": "스키는 면적을 넓혀 압력을 작게 하는 예이다.", "a": true}, {"t": "기체 입자는 용기의 위쪽 벽에만 충돌한다.", "a": false}, {"t": "기체 입자가 벽에 충돌하는 횟수가 많을수록 기체의 압력이 크다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-bear": {"type": "predict", "title": "예상하기 · 엎드려 기는 북극곰", "guide": "네 발로 걸을 때와 엎드려 길 때를 비교해 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "얼음을 누르는 힘(북극곰의 무게)은", "options": ["커진다", "작아진다", "같다"], "a": ["같다"]}, {"k": "B", "t": "얼음에 닿는 면적은", "options": ["넓어진다", "좁아진다", "같다"], "a": ["넓어진다"]}, {"k": "C", "t": "얼음이 받는 압력은", "options": ["커진다", "작아진다", "같다"], "a": ["작아진다"]}]},
  "sim-press": {"type": "sim-press", "title": "실험 · 스펀지와 벽돌", "guide": "벽돌 수와 놓는 방법을 바꿔 가며 스펀지가 눌리는 깊이를 비교하세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"text": "스펀지가 가장 깊이 눌리게 만들어요"}, "ok": (v) => v.n === 3 && v.or === "세우기"},
  "q-press": {"type": "choice", "title": "확인 문제 · 압력을 크게 하는 예", "guide": "힘을 받는 면적을 좁혀 압력을 크게 하여 이용한 예는?", "choices": ["① 스키", "② 설피(눈신)", "③ 아이젠", "④ 넓은 바퀴의 트랙터"], "a": 2},
  "q-gas": {"type": "choice", "title": "확인 문제 · 기체의 압력", "guide": "기체의 압력에 대한 설명으로 옳지 않은 것은?", "choices": ["① 기체 입자의 운동 때문에 생긴다.", "② 기체 입자가 용기 벽에 충돌해서 생긴다.", "③ 한 방향으로만 작용한다.", "④ 같은 부피에서 입자 수가 많을수록 크다."], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 기체 입자가 벽에 충돌해서 압력이 생긴다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 풍선을 냉동실에 넣으면 어떻게 될까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
