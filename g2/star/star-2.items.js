// 별과 우주 2차시 「별의 밝기와 거리」에서 학생 기기로 보내는 활동과 정답 (g2/star/tools/build_star.py 가 g2/star/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'star-2';
export const LESSON_TITLE = '별과 우주 2차시 · 별의 밝기와 거리';

const OX = [{"t": "밤하늘에서 더 밝게 보이는 별은 반드시 빛을 더 많이 내는 별이다.", "a": false}, {"t": "같은 전등이라도 멀리서 보면 어둡게 보인다.", "a": true}, {"t": "전등에서 거리가 2배가 되면 같은 넓이가 받는 빛은 절반이 된다.", "a": false}, {"t": "멀리서 볼 때 어둡게 보이는 것은 전등이 내는 빛의 양이 줄었기 때문이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-star2': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "같은 전등에서 거리를 2배로 늘리면, 센서가 받는 빛은?", "options": ["2분의 1이 된다", "4분의 1이 된다"], "a": ["4분의 1이 된다"]}, {"k": "B", "t": "멀리 갈수록 받는 빛이 약해지는 까닭은?", "options": ["빛이 가면서 점점 닳아 없어져서", "빛이 더 넓은 곳으로 퍼져서"], "a": ["빛이 더 넓은 곳으로 퍼져서"]}, {"k": "C", "t": "어둡게 보이는 별은 빛을 적게 내는 별일까?", "options": ["언제나 그렇다", "그렇지 않을 수도 있다"], "a": ["그렇지 않을 수도 있다"]}]},
  "sim-meter": {"type": "sim-sr-meter", "title": "탐구 · 거리와 빛의 세기", "guide": "센서를 끌어 20, 40, 60 cm에 놓고 [재기]를 눌러요.", "target": {"text": "거리 세 곳 넘게 재기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-spread": {"type": "sim-sr-spread", "title": "탐구 · 빛이 비추는 칸", "guide": "흰 판을 1, 2, 3칸 거리로 끌어 놓고 [비추기]를 눌러요.", "target": {"text": "세 거리 모두 비추기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-stars": {"type": "sim-sr-stars", "title": "탐구 · 두 별의 밝기", "guide": "별 B를 끌고 내는 빛을 골라 [관측하기]를 눌러요.", "target": {"text": "찾아보기 세 가지"}, "ok": v => !!(v && v.n >= 3)},
  "q-area": {"type": "choice", "title": "확인 문제 · 퍼지는 빛", "guide": "작은 전등에서 1 m 떨어진 곳의 종이 한 칸을 비추던 빛은, 3 m 떨어진 곳에서는 어떻게 될까?", "choices": ["① 3칸에 퍼지고, 한 칸이 받는 빛은 ⅓", "② 9칸에 퍼지고, 한 칸이 받는 빛은 1/9", "③ 1칸만 비추고, 빛의 세기는 그대로", "④ 9칸에 퍼지고, 한 칸이 받는 빛은 9배"], "a": 1},
  "q-lux": {"type": "choice", "title": "확인 문제 · 빛의 세기 구하기", "guide": "작은 전등에서 2 m 떨어진 곳의 빛의 세기가 36 lx였다. 같은 전등에서 6 m 떨어진 곳에서는?", "choices": ["① 4 lx", "② 12 lx", "③ 108 lx", "④ 324 lx"], "a": 0},
  "q-same": {"type": "choice", "title": "확인 문제 · 같게 보이는 두 별", "guide": "별 가와 나는 눈에 똑같이 밝게 보인다. 나는 가보다 2배 멀리 있다. 옳은 것은?", "choices": ["① 두 별이 내는 빛의 양은 같다", "② 나는 가보다 빛을 2배 낸다", "③ 나는 가보다 빛을 4배 낸다", "④ 가는 나보다 빛을 4배 낸다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 거리가 2배면 받는 빛은 4분의 1이에요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 밝게 보이면 빛을 많이 내는 별인 줄 알았는데 거리도 생각해야 했어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 별의 밝기는 숫자로 어떻게 나타낼까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
