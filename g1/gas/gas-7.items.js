// 7차시 「샤를 법칙」에서 학생 기기로 보내는 활동과 정답 (tools/build_gas.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261210d';

export const LESSON_ID = 'gas-7';
export const LESSON_TITLE = '기체의 성질 7차시 · 샤를 법칙';

const OX = [{"t": "기체의 온도를 높이면 입자의 크기가 커진다.", "a": false}, {"t": "기체의 온도를 높이면 입자의 운동이 빨라진다.", "a": true}, {"t": "0 °C에서 기체의 부피는 0이다.", "a": false}, {"t": "압력이 일정할 때 온도가 높아지면 기체의 부피는 일정한 비율로 늘어난다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "sim-temp": {"type": "sim-temp", "title": "실험 · 온도와 입자 운동", "guide": "온도를 바꿔 가며 입자의 빠르기와 피스톤 높이를 관찰하세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"text": "피스톤이 처음보다 높이 올라가게 만들어요"}, "ok": (v) => v.T > 20},
  "predict-model2": {"type": "predict", "title": "예상하기 · 온도를 높이면 입자는?", "guide": "압력이 일정할 때 기체의 온도를 높였어요. 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "입자 운동의 빠르기는", "options": ["빨라진다", "느려진다", "그대로"], "a": ["빨라진다"]}, {"k": "B", "t": "입자가 벽에 충돌하는 세기는", "options": ["강해진다", "약해진다", "그대로"], "a": ["강해진다"]}, {"k": "C", "t": "입자의 개수는", "options": ["늘어난다", "줄어든다", "그대로"], "a": ["그대로"]}, {"k": "D", "t": "입자의 크기는", "options": ["커진다", "작아진다", "그대로"], "a": ["그대로"]}]},
  "q-abc": {"type": "choice", "title": "확인 문제 · 세 용기 비교", "guide": "압력이 일정할 때 온도가 (가) < (나) < (다)인 같은 양의 기체이다. 옳은 것은?", "choices": ["① 기체의 부피는 (가)에서 가장 크다.", "② 입자 운동은 (다)에서 가장 빠르다.", "③ 입자의 개수는 (가)가 가장 적다.", "④ 입자 사이의 거리는 모두 같다."], "a": 1},
  "q-graph2": {"type": "choice", "title": "확인 문제 · 그래프 고르기", "guide": "압력이 일정할 때 기체의 온도(°C)와 부피의 관계를 나타낸 그래프로 옳은 것은?", "choices": ["① 원점을 지나는 직선", "② 0 °C에서 부피가 있고 오른쪽 위로 올라가는 직선", "③ 오른쪽 아래로 내려가는 곡선", "④ 가로축과 나란한 직선"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 기체 입자가 벽에 충돌해서 압력이 생긴다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 풍선을 냉동실에 넣으면 어떻게 될까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
