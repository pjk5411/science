// 빛과 파동 2차시 「물체가 보이는 길」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223g1';

export const LESSON_ID = 'light-2';
export const LESSON_TITLE = '빛과 파동 2차시 · 물체가 보이는 길';

const OX = [{"t": "우리는 눈에서 빛이 나가기 때문에 물체를 볼 수 있다.", "a": false}, {"t": "스스로 빛을 내지 않는 책은 빛을 반사해야 볼 수 있다.", "a": true}, {"t": "켜진 휴대 기기 화면은 캄캄한 방에서도 볼 수 있다.", "a": true}, {"t": "안경을 지나는 빛은 늘 방향이 바뀌지 않고 눈에 들어간다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light2': {"type": "predict", "title": "예상하기 · 빛은 어떤 길로 올까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "가로등 아래의 공을 볼 때, 빛의 길은?", "options": ["눈 → 공", "가로등 → 눈", "가로등 → 공 → 눈"], "a": ["가로등 → 공 → 눈"]}, {"k": "B", "t": "불 끈 방에서 켜진 휴대 기기 화면을 볼 때?", "options": ["눈 → 화면", "화면 → 눈", "전등 → 화면 → 눈"], "a": ["화면 → 눈"]}, {"k": "C", "t": "전등과 공 사이를 판으로 가리면 공은? (다른 빛은 없어요)", "options": ["그대로 보인다", "보이지 않는다"], "a": ["보이지 않는다"]}]},
  "sim-shade": {"type": "sim-lt-shade", "title": "실험 · 가림판으로 가려 보기", "guide": "전등을 켜고 가림판을 여러 곳에 옮겨, 공이 언제 안 보이는지 알아봐요.", "target": {"text": "가림판을 옮겨 세 가지 경우 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-path": {"type": "sim-lt-path", "title": "활동 · 빛의 길 그리기", "guide": "네 가지 상황에서 빛이 눈까지 오는 길을 화살표로 그리고 확인해요.", "target": {"text": "세 가지 이상 상황의 빛의 길 완성하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-book": {"type": "choice", "title": "확인 문제 · 책을 보는 길", "guide": "전등 아래에서 책을 읽는다. 빛의 길을 옳게 나타낸 것은?", "choices": ["① 눈 → 책 → 전등", "② 전등 → 눈 → 책", "③ 전등 → 책 → 눈", "④ 책 → 전등 → 눈"], "a": 2},
  "q-moon": {"type": "choice", "title": "확인 문제 · 밤하늘의 달", "guide": "밤하늘의 달이 밝게 보이는 까닭으로 옳은 것은?", "choices": ["① 달이 스스로 빛을 내기 때문이에요", "② 눈에서 나온 빛이 달에 닿기 때문이에요", "③ 태양 빛이 달에서 반사해 눈에 들어오기 때문이에요"], "a": 2},
  "q-law": {"type": "choice", "title": "확인 문제 · 반사 법칙", "guide": "거울에 입사각 35°로 들어간 빛이 반사해 눈에 들어왔다. 반사각은?", "choices": ["① 35°", "② 55°", "③ 70°", "④ 90°"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 빛이 눈에 들어와야 볼 수 있어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 눈에서 빛이 나가는 것이 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 물속의 물건은 왜 다른 곳에 있는 것처럼 보일까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
