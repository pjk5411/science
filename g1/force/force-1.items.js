// 1차시 「힘의 표현」에서 학생 기기로 보내는 활동과 정답
// 수업 화면(TV), 학생 화면, 리모컨이 모두 이 파일 하나를 함께 씁니다.
import { makeGrade, makeScore } from '../../items-core.js?v=20261210a';

export const LESSON_ID = 'force-1';
export const LESSON_TITLE = '힘의 작용 1차시 · 힘의 표현';

const OX = [
  { t: '힘이 작용하면 물체의 모양만 변한다.', a: false },
  { t: '움직이는 방향만 바뀌어도 물체에 힘이 작용한 것이다.', a: true },
  { t: '힘은 크기만 알면 충분히 나타낼 수 있다.', a: false },
  { t: '크기가 같은 힘이면 어디에, 어느 쪽으로 작용해도 효과가 같다.', a: false },
];

export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {
    type: 'predict', title: '예상하기 · 무엇이 변할까?',
    guide: '힘을 받으면 무엇이 가장 크게 변할지 예상해서 카드마다 하나씩 고르세요.',
    options: ['모양', '운동'], labels: { '모양': '모양이 변한다', '운동': '운동 상태가 변한다' }, short: { '모양': '모양', '운동': '운동' },
    note: '운동 상태 = 빠르기와 운동 방향',
    cards: [
      { k: 'A', t: '알루미늄 캔을 세게 쥔다', a: ['모양'] },
      { k: 'B', t: '정지한 골프공을 친다', a: ['운동'] },
      { k: 'C', t: '날아오는 야구공을 받는다', a: ['운동'] },
      { k: 'D', t: '날아오는 배구공을 받아친다', a: ['모양'] },
    ],
  },
  'sim-arrow': {
    type: 'sim-arrow', title: '실험 · 힘을 화살표로',
    guide: '슬라이더로 화살표를 바꿔 보세요. 미션 화살표를 만들고 「제출」을 누르세요.',
    target: { text: '오른쪽으로 5 N 화살표를 만들어요' },
    ok: (v) => v.mag === 5 && v.dir === 0,
  },
  'q-basic': {
    type: 'choice', title: '확인 문제 · 기본',
    guide: '야구 방망이로 공을 치는 순간 공이 받는 힘을 화살표로 나타냈다. 옳지 않은 것은?',
    choices: ['① 힘의 단위는 N(뉴턴)이다.', '② 화살표의 방향이 힘의 방향이다.', '③ 야구공의 빠르기는 변하지 않는다.', '④ 힘을 작용한 순간 야구공의 모양이 변한다.', '⑤ 화살표의 길이로 힘의 크기를 표현할 수 있다.'],
    a: 2,
  },
  'q-apply': {
    type: 'numbers', title: '확인 문제 · 적용',
    guide: '1칸이 1 N인 모눈에 힘 A는 2칸, 힘 B는 6칸 길이의 화살표로 그렸다.',
    fields: [{ label: 'B의 크기', unit: 'N', a: 6 }, { label: 'B는 A의 몇 배', unit: '배', a: 3 }],
  },
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 힘은 크기뿐 아니라 방향도 있어야 정확히 나타낼 수 있다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 우주에서도 마찰력이 있을까?' }] },
};

export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
