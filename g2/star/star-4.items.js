// 별과 우주 4차시 「별의 색이 알려 주는 것」에서 학생 기기로 보내는 활동과 정답 (g2/star/tools/build_star.py 가 g2/star/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'star-4';
export const LESSON_TITLE = '별과 우주 4차시 · 별의 색과 표면 온도';

const OX = [{"t": "파란색으로 보이는 별은 붉은색으로 보이는 별보다 차갑다.", "a": false}, {"t": "별은 모두 같은 색으로 빛난다.", "a": false}, {"t": "별의 색을 보면 별의 뜨거운 정도를 비교할 수 있다.", "a": true}, {"t": "태양보다 겉이 더 뜨거운 별도 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-star4': {"type": "predict", "title": "예상하기 · 색은 무엇을 말할까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "쇠를 더 뜨겁게 달구면 색은?", "options": ["붉은색 → 흰색 쪽", "흰색 → 붉은색 쪽"], "a": ["붉은색 → 흰색 쪽"]}, {"k": "B", "t": "파란색 별과 붉은색 별 가운데 겉이 더 뜨거운 별은?", "options": ["붉은색 별", "파란색 별"], "a": ["파란색 별"]}, {"k": "C", "t": "별에 가지 않고 별의 온도를 짐작할 수 있을까?", "options": ["방법이 없다", "방법이 있다"], "a": ["방법이 있다"]}]},
  "sim-sky": {"type": "sim-sr-sky", "title": "탐구 · 별의 색 조사", "guide": "관측 원을 별에 끌어 놓고 [색 기록하기]를 눌러요.", "target": {"text": "별 네 개 넘게"}, "ok": v => !!(v && v.n >= 4)},
  "sim-iron": {"type": "sim-sr-iron", "title": "탐구 · 달군 쇠의 색", "guide": "온도를 정하고 [가열하기]를 눌러요.", "target": {"text": "온도 세 가지 넘게"}, "ok": v => !!(v && v.n >= 3)},
  "sim-temp": {"type": "sim-sr-temp", "title": "탐구 · 별의 온도 바꾸기", "guide": "별의 온도를 정하고 [별빛 보기]를 눌러요.", "target": {"text": "색 네 가지 넘게"}, "ok": v => !!(v && v.n >= 4)},
  "q-hot": {"type": "choice", "title": "확인 문제 · 가장 뜨거운 별", "guide": "다음 가운데 표면 온도가 가장 높은 별은?", "choices": ["① 베텔게우스 (적색)", "② 태양 (황색)", "③ 시리우스 (백색)", "④ 리겔 (청백색)"], "a": 3},
  "q-two": {"type": "choice", "title": "확인 문제 · 두 별 비교하기", "guide": "별 가는 적색, 별 나는 청색으로 보인다. 색만 보고 말할 수 있는 것은?", "choices": ["① 가의 표면 온도가 더 높다", "② 나의 표면 온도가 더 높다", "③ 가가 나보다 밝게 보인다", "④ 가가 나보다 가까이 있다"], "a": 1},
  "q-order": {"type": "choice", "title": "확인 문제 · 온도 순서", "guide": "표면 온도가 낮은 별부터 차례로 바르게 늘어놓은 것은?", "choices": ["① 청색 – 백색 – 적색", "② 적색 – 황색 – 청색", "③ 백색 – 적색 – 황색", "④ 황색 – 청색 – 적색"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 파란색 별이 붉은색 별보다 표면 온도가 높아요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 파란색은 차갑다고 생각했는데 별은 반대였어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 별들은 어디에 모여 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
