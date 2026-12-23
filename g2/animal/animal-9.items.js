// 동물과 에너지 9차시 「오줌이 만들어지는 길」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson9.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224r1';

export const LESSON_ID = 'animal-9';
export const LESSON_TITLE = '동물과 에너지 9차시 · 오줌이 만들어지는 길';

const OX = [{"t": "요소는 콩팥에서 만들어진다.", "a": false}, {"t": "콩팥에서 만든 오줌은 방광에 모인다.", "a": true}, {"t": "혈액 속의 단백질은 걸러져서 오줌에 많이 섞여 나간다.", "a": false}, {"t": "한 번 걸러진 물질 가운데에는 다시 혈액으로 돌아오는 것이 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal9': {"type": "predict", "title": "예상하기 · 먼저 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "오줌 속의 요소가 만들어지는 곳은?", "options": ["콩팥", "간"], "a": ["간"]}, {"k": "B", "t": "건강한 사람의 오줌에 포도당이 거의 없는 까닭은?", "options": ["처음부터 안 걸러져서", "걸러졌다가 되돌아가서"], "a": ["걸러졌다가 되돌아가서"]}, {"k": "C", "t": "혈액 속의 단백질은 콩팥에서?", "options": ["걸러져 빠져나간다", "혈액에 남는다"], "a": ["혈액에 남는다"]}]},
  "sim-an-sieve": {"type": "sim-an-sieve", "title": "탐구 · 토리의 벽", "guide": "혈액 속 알갱이를 하나씩 벽 아래로 끌어 보세요.", "target": {"text": "일곱 가지를 모두 해 보기"}, "ok": v => !!(v && v.n >= 7)},
  "sim-an-sample": {"type": "sim-an-sample", "title": "탐구 · 세 곳 검사", "guide": "스포이트를 ⓐ, ⓑ, ⓒ에 끌어 놓아 검사하세요.", "target": {"text": "세 곳을 모두 검사하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-an-urine": {"type": "sim-an-urine", "title": "탐구 · 물질의 길 그리기", "guide": "물질을 고르고 지나는 곳으로 끌어 길을 그리세요.", "target": {"text": "다섯 가지 길 모두 그리기"}, "ok": v => !!(v && v.n >= 5)},
  "q-path": {"type": "choice", "title": "확인 문제 · 오줌이 나가는 길", "guide": "콩팥에서 만들어진 오줌이 몸 밖으로 나가는 차례로 옳은 것은?", "choices": ["① 콩팥 → 요도 → 방광 → 오줌관", "② 콩팥 → 오줌관 → 방광 → 요도", "③ 콩팥 → 방광 → 오줌관 → 요도", "④ 방광 → 콩팥 → 오줌관 → 요도"], "a": 1},
  "q-glu": {"type": "choice", "title": "확인 문제 · 오줌 속 포도당", "guide": "건강한 사람의 오줌에 포도당이 거의 없는 까닭으로 옳은 것은?", "choices": ["① 포도당은 커서 토리에서 걸러지지 않는다", "② 여과되지만 세뇨관에서 모두 재흡수된다", "③ 세뇨관에서 모두 요소로 바뀐다", "④ 방광에서 모두 분해된다"], "a": 1},
  "q-test": {"type": "choice", "title": "확인 문제 · 오줌 검사", "guide": "오줌 검사에서 단백질이 많이 나왔어요. 먼저 살펴야 할 것은?", "choices": ["① 토리에서 여과가 제대로 되는지", "② 방광이 오줌을 잘 모으는지", "③ 작은창자에서 흡수가 잘 되는지", "④ 오줌관이 오줌을 잘 보내는지"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 포도당이 걸러졌다가 다시 돌아온다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 요소를 콩팥이 만드는 줄 알았는데 간에서 만들어졌어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 콩팥이 하나만 있어도 살 수 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
