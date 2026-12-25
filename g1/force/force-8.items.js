// 8차시 「힘의 평형 관계 · 단원 정리」에서 학생 기기로 보내는 활동과 정답 (build_lessons.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225r10';

export const LESSON_ID = 'force-8';
export const LESSON_TITLE = '힘의 작용 8차시 · 힘의 평형 관계 · 단원 정리';

const OX = [{"t": "정지해 있는 물체에는 힘이 작용하지 않는다.", "a": false}, {"t": "책상 위에 놓인 책에는 중력만 작용한다.", "a": false}, {"t": "공중에 가만히 떠 있는 풍선의 부력과 중력은 크기가 같다.", "a": true}, {"t": "두 힘이 평형을 이루면 운동하던 물체도 곧 멈춘다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-bal": {"type": "predict", "title": "예상하기 · 힘이 작용할까?", "guide": "가만히 있는 물체에 힘이 작용하는지 카드마다 골라 보세요.", "options": ["힘이 작용한다", "힘이 작용하지 않는다"], "cards": [{"k": "A", "t": "책상 위에 가만히 놓인 책", "a": ["힘이 작용한다"]}, {"k": "B", "t": "용수철에 매달려 멈춰 있는 추", "a": ["힘이 작용한다"]}, {"k": "C", "t": "공중에 가만히 떠 있는 풍선", "a": ["힘이 작용한다"]}]},
  "q-e1": {"type": "choice", "title": "확인 문제 · 떠 있는 풍선", "guide": "공중에 가만히 떠 있는 헬륨 풍선에 작용하는 중력과 부력에 대한 설명으로 옳은 것은?", "choices": ["① 부력이 중력보다 크다.", "② 중력이 부력보다 크다.", "③ 두 힘의 크기가 같고 방향이 반대이다.", "④ 정지해 있으므로 힘이 작용하지 않는다."], "a": 2},
  "q-e2": {"type": "choice", "title": "확인 문제 · 책상 위의 책", "guide": "책상 위에 놓인 책에 작용하는 중력과 평형을 이루는 힘은?", "choices": ["① 책이 책상을 누르는 힘", "② 책상이 책을 떠받치는 힘", "③ 책의 질량", "④ 책과 책상 사이의 마찰력"], "a": 1},
  "q-e3": {"type": "numbers", "title": "확인 문제 · 일정한 속력", "guide": "수평면 위의 상자를 용수철저울로 수평하게 당겼더니 상자가 일정한 속력으로 움직였고, 저울은 6 N을 가리켰다.", "fields": [{"label": "마찰력", "unit": "N", "a": 6}]},
  "q-t1": {"type": "choice", "title": "총정리 1 · 탄성력", "guide": "용수철이 늘어난 길이를 2배로 하면 탄성력의 크기는?", "choices": ["① 그대로", "② 1/2배", "③ 2배", "④ 4배"], "a": 2},
  "q-t2": {"type": "choice", "title": "총정리 2 · 마찰력", "guide": "마찰력의 크기와 관계가 없는 것은?", "choices": ["① 접촉면의 거칠기", "② 물체의 무게", "③ 접촉면의 넓이"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 힘은 크기뿐 아니라 방향도 있어야 정확히 나타낼 수 있다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 우주에서도 마찰력이 있을까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
