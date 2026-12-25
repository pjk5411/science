// 5차시 「마찰력」에서 학생 기기로 보내는 활동과 정답 (build_lessons.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225r10';

export const LESSON_ID = 'force-5';
export const LESSON_TITLE = '힘의 작용 5차시 · 마찰력';

const OX = [{"t": "마찰력은 물체의 운동 방향과 같은 방향으로 작용한다.", "a": false}, {"t": "접촉면이 거칠수록 마찰력이 크다.", "a": true}, {"t": "접촉면의 넓이가 넓을수록 마찰력이 크다.", "a": false}, {"t": "밀어도 움직이지 않는 상자에는 마찰력이 작용하지 않는다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-slope": {"type": "predict", "title": "예상하기 · 마찰력", "guide": "어느 쪽이 더 잘 버틸지(마찰력이 클지) 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "나무판을 기울일 때 더 큰 각도까지 버티는 면은", "options": ["나무 면", "사포 면", "같다"], "a": ["사포 면"]}, {"k": "B", "t": "당겨서 움직이기 시작할 때 힘이 더 드는 것은", "options": ["도막 1개", "도막 2개", "같다"], "a": ["도막 2개"]}, {"k": "C", "t": "같은 도막을 넓은 면과 좁은 면으로 놓으면", "options": ["넓은 면", "좁은 면", "같다"], "a": ["같다"]}]},
  "sim-friction": {"type": "sim-friction", "title": "실험 · 마찰력의 크기", "guide": "조건을 하나씩 바꿔 보며 움직이기 시작하는 힘을 비교하세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"text": "마찰력이 가장 크게 되는 조건을 만들어요"}, "ok": (v) => v.surface === '거친 면' && v.weight === 2},
  "q-fric": {"type": "choice", "title": "확인 문제 · 마찰력의 이용", "guide": "다음 중 마찰력을 크게 하여 이용하는 예가 아닌 것은?", "choices": ["① 등산화 바닥을 울퉁불퉁하게 만든다.", "② 눈길에 모래를 뿌린다.", "③ 기계의 톱니바퀴에 윤활유를 바른다.", "④ 미끄럼 방지 장갑을 낀다."], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 힘은 크기뿐 아니라 방향도 있어야 정확히 나타낼 수 있다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 우주에서도 마찰력이 있을까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
