// 화학 반응 3차시 「화학 반응을 표현하는 화학 반응식」에서 학생 기기로 보내는 활동과 정답 (g3/reaction/tools/build_reaction.py 가 g3/reaction/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211u2';

export const LESSON_ID = 'reaction-3';
export const LESSON_TITLE = '화학 반응의 규칙성 3차시 · 화학 반응을 표현하는 화학 반응식 (1)';

const OX = [{"t": "화학 반응이 일어나면 원자의 종류와 수가 변한다.", "a": false}, {"t": "화학 반응식에서 반응물은 화살표의 왼쪽에 쓴다.", "a": true}, {"t": "양쪽 원자 수를 맞추려면 화학식의 첨자를 바꿔도 된다.", "a": false}, {"t": "화학 반응식에서 화살표(→) 대신 등호(=)를 써도 된다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-eq': {"type": "predict", "title": "예상하기 · 수소와 산소가 물이 될 때, 원자는?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "수소와 산소가 반응해 물이 생길 때, 반응 전과 후의 원자 수는?", "options": ["늘어난다", "줄어든다", "같다"], "a": ["같다"]}, {"k": "B", "t": "H₂ + O₂ → H₂O 에서 양쪽 산소 원자 수를 맞추려면?", "options": ["H₂O를 H₂O₂로 바꾼다", "H₂O 앞에 2를 쓴다", "O 하나를 지운다"], "a": ["H₂O 앞에 2를 쓴다"]}]},
  "sim-box": {"type": "sim-rx-box", "title": "반응 상자 · 원자는 어떻게 될까?", "guide": "수소 분자와 산소 분자를 끌어 상자에 넣고 [반응시키기]를 눌러요. 반응 전과 후의 원자 수를 비교해요.", "target": {"text": "분자 수를 바꿔 두 번 반응시키기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-eq": {"type": "sim-rx-eq", "title": "반응식 만들기 · 물이 생기는 반응", "guide": "단어 카드를 빈칸에 놓고, 카드를 눌러 화학식으로 바꾼 뒤, 계수를 올리고 내려 양쪽 원자 수를 맞춰요.", "target": {"text": "물이 생기는 반응식 완성하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-more": {"type": "sim-rx-more", "title": "다르게 해 보기 · 다른 반응식 맞추기", "guide": "위에서 반응을 골라 계수를 올리고 내려요. 화학식은 바꿀 수 없어요.", "target": {"text": "반응식 두 개 이상 맞추기"}, "ok": v => !!(v && v.n >= 2)},
  "q-def": {"type": "choice", "title": "확인 문제 · 화학 변화와 화학 반응", "guide": "화학 반응에 대한 설명으로 옳은 것은?", "choices": ["① 화학 반응은 화학 변화가 일어나는 과정이다.", "② 화학 반응이 일어나면 원자가 새로 생기거나 없어진다.", "③ 화학 반응이 일어나면 원자가 다른 종류의 원자로 바뀐다.", "④ 화학 반응이 일어나도 원자의 배열은 그대로이다."], "a": 0},
  "q-sub": {"type": "choice", "title": "확인 문제 · 첨자를 바꾸면?", "guide": "질소(N₂)와 산소(O₂)가 반응해 일산화 질소(NO)가 생긴다. 화학 반응식으로 옳게 나타낸 것은?", "choices": ["① N₂ + O₂ → N₂O₂", "② N₂ + O₂ → 2NO", "③ N + O → NO", "④ 2N₂ + 2O₂ → 4NO"], "a": 1},
  "q-arrow": {"type": "choice", "title": "확인 문제 · 화살표의 뜻", "guide": "화학 반응식의 화살표(→)에 대한 설명으로 옳은 것은?", "choices": ["① 양쪽이 같다는 뜻이므로 = 로 바꿔 써도 된다.", "② 반응물이 생성물로 변하는 방향을 나타낸다.", "③ 화살표 왼쪽에는 생성물, 오른쪽에는 반응물을 쓴다.", "④ 화살표 양쪽의 분자 수는 항상 같아야 한다."], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 화학 반응이 일어나도 원자의 종류와 수는 그대로이고 배열만 바뀐다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 원자 수를 맞추려고 첨자를 바꿔도 되는 줄 알았는데, 그러면 다른 물질이 돼요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 화학 반응식의 계수는 무엇을 알려 줄까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
