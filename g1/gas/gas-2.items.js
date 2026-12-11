// 2차시 「기체의 압력과 부피 (탐구)」에서 학생 기기로 보내는 활동과 정답 (tools/build_gas.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'gas-2';
export const LESSON_TITLE = '기체의 성질 2차시 · 기체의 압력과 부피 (탐구)';

const OX = [{"t": "주사기 속 기체의 부피가 줄어들면 압력은 커진다.", "a": true}, {"t": "기체의 압력은 부피와 관계가 없다.", "a": false}, {"t": "실험할 때 주사기 몸통을 손으로 꼭 쥐어도 결과는 같다.", "a": false}, {"t": "주사기 눈금은 피스톤 윗부분이 닿은 곳을 읽는다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-ball": {"type": "predict", "title": "예상하기 · 찌그러진 고무공", "guide": "사람이 앉아 고무공이 찌그러졌을 때를 생각해 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "공 속 공기의 부피는", "options": ["늘어난다", "줄어든다", "같다"], "a": ["줄어든다"]}, {"k": "B", "t": "공 속 공기의 압력은", "options": ["커진다", "작아진다", "같다"], "a": ["커진다"]}, {"k": "C", "t": "공 속 공기 입자의 개수는", "options": ["늘어난다", "줄어든다", "같다"], "a": ["같다"]}]},
  "sim-boyle": {"type": "sim-boyle", "title": "탐구 · 압력 센서로 재기", "guide": "피스톤을 1 mL씩 밀며 압력을 기록하세요. 그다음 주사기를 손으로 감싸 쥐고 다시 재어 두 그래프를 비교해 보세요.", "target": {"text": "손으로 쥐지 않은 채 20 mL부터 12 mL까지 9개를 기록해요"}, "ok": (v) => (v.recs || []).filter((r) => !r[2]).length >= 9},
  "q-graph": {"type": "choice", "title": "확인 문제 · 그래프 해석", "guide": "실험 결과로 알 수 있는 것은?", "choices": ["① 부피가 줄어들면 압력이 작아진다.", "② 부피가 줄어들면 압력이 커진다.", "③ 부피와 압력은 관계가 없다.", "④ 압력이 커지면 부피도 커진다."], "a": 1},
  "q-hand": {"type": "choice", "title": "확인 문제 · 실험할 때 주의할 점", "guide": "실험 중 주사기 몸통을 손으로 감싸 쥐면 안 되는 까닭은?", "choices": ["① 주사기가 미끄러지기 때문", "② 주사기 속 기체의 온도가 높아져 결과가 달라지기 때문", "③ 기체 입자의 크기가 커지기 때문", "④ 압력 센서가 고장 나기 때문"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 기체 입자가 벽에 충돌해서 압력이 생긴다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 풍선을 냉동실에 넣으면 어떻게 될까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
