// 2차시 「힘의 평형」에서 학생 기기로 보내는 활동과 정답 (build_lessons.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225r10';

export const LESSON_ID = 'force-2';
export const LESSON_TITLE = '힘의 작용 2차시 · 힘의 평형';

const OX = [{"t": "같은 방향으로 작용하는 두 힘의 알짜힘은 두 힘을 더한 값이다.", "a": true}, {"t": "반대 방향으로 작용하는 두 힘의 알짜힘은 작은 힘의 방향을 향한다.", "a": false}, {"t": "힘의 평형을 이룬 물체는 항상 정지해 있다.", "a": false}, {"t": "크기가 같고 방향이 반대인 두 힘도 일직선 위에 있지 않으면 평형이 아니다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "sim-net": {"type": "sim-net", "title": "실험 · 두 힘의 알짜힘", "guide": "힘 ②의 크기와 방향을 바꿔 보며 알짜힘을 관찰하세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"f1": 5, "text": "힘 ①이 오른쪽 5 N일 때, 힘 ②를 조절해 상자가 움직이지 않게(힘의 평형) 만들어요"}, "ok": (v) => v.f2 === -5},
  "q-sum": {"type": "numbers", "title": "확인 문제 · 알짜힘 구하기", "guide": "A는 같은 방향으로 5 N, 3 N, B는 오른쪽 5 N, 왼쪽 3 N이 작용한다.", "fields": [{"label": "A의 알짜힘", "unit": "N", "a": 8}, {"label": "B의 알짜힘", "unit": "N", "a": 2}]},
  "q-eq": {"type": "numbers", "title": "확인 문제 · 힘의 평형", "guide": "왼쪽으로 5 N, 오른쪽으로 3 N과 (가)가 작용해 힘의 평형을 이룬다.", "fields": [{"label": "(가)의 크기", "unit": "N", "a": 2}]},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 힘은 크기뿐 아니라 방향도 있어야 정확히 나타낼 수 있다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 우주에서도 마찰력이 있을까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
