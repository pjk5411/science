// 자극과 반응 4차시 「미각과 후각」에서 학생 기기로 보내는 활동과 정답 (g3/sense/tools/build_sense.py 가 g3/sense/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225n4';

export const LESSON_ID = 'sense-4';
export const LESSON_TITLE = '자극과 반응 4차시 · 미각과 후각(혀와 코)';

const OX = [{"t": "음식의 맛은 혀에서 받아들인 자극만으로 정해진다.", "a": false}, {"t": "혀에서는 단맛, 신맛, 짠맛, 쓴맛, 감칠맛을 느낀다.", "a": true}, {"t": "매운맛은 단맛, 짠맛처럼 혀의 미각이다.", "a": false}, {"t": "코감기에 걸리면 음식 맛을 제대로 느끼기 어려울 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-sense4': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "눈을 가리고 코를 막은 채 사과주스와 복숭아주스를 마시면?", "options": ["쉽게 구분한다", "구분하기 어렵다", "아무 맛도 없다"], "a": ["구분하기 어렵다"]}, {"k": "B", "t": "딱딱한 각설탕의 단맛은 어떻게 느낄까?", "options": ["혀에 닿기만 하면 된다", "침에 녹아야 한다"], "a": ["침에 녹아야 한다"]}, {"k": "C", "t": "귤 냄새를 맡을 때 콧속에 들어오는 것은?", "options": ["귤에서 나온 기체 물질", "귤에서 나온 빛"], "a": ["귤에서 나온 기체 물질"]}]},
  "sim-juice": {"type": "sim-se-juice", "title": "탐구 · 눈 가리고 주스 마시기", "guide": "컵을 입으로 끌어 마셔요. 코막개를 코에 끼우고도 해 봐요.", "target": {"text": "코를 막았을 때와 안 막았을 때 모두 해 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-tongue": {"type": "sim-se-tongue", "title": "탐구 · 혀의 돌기", "guide": "각설탕과 주스를 혀에 올려 봐요. 거즈로 침을 닦고도 해 봐요.", "target": {"text": "두 가지 넘게 해 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-smell": {"type": "sim-se-smell", "title": "탐구 · 냄새 맡기", "guide": "뚜껑과 거리를 바꿔 숨을 들이쉬고, 오래 계속 맡아 봐요.", "target": {"text": "서로 다른 세 가지 해 보기"}, "ok": v => !!(v && v.n >= 3)},
  "q-nose": {"type": "choice", "title": "확인 문제 · 냄새를 맡는 과정", "guide": "냄새를 맡는 과정을 순서대로 옳게 나타낸 것은?", "choices": ["① 기체 물질 → 맛봉오리 → 후각신경 → 뇌", "② 기체 물질 → 후각상피의 후각세포 → 후각신경 → 뇌", "③ 액체 물질 → 후각세포 → 미각신경 → 뇌", "④ 기체 물질 → 후각신경 → 후각세포 → 뇌"], "a": 1},
  "q-taste": {"type": "choice", "title": "확인 문제 · 맛을 느끼는 과정", "guide": "혀에서 맛을 느끼는 것에 대한 설명으로 옳은 것은?", "choices": ["① 고체 물질은 녹지 않은 채로 맛세포를 자극한다.", "② 맛봉오리는 후각상피에 있다.", "③ 맛세포가 받아들인 자극은 미각신경을 통해 뇌로 전달된다.", "④ 맛을 알아차리는 곳은 혀의 맛세포이다."], "a": 2},
  "q-hot": {"type": "choice", "title": "확인 문제 · 매운맛과 떫은맛", "guide": "다음 중 혀의 맛봉오리에서 받아들이는 미각에 해당하는 것은?", "choices": ["① 고추의 매운맛", "② 덜 익은 감의 떫은맛", "③ 다시마 국물의 감칠맛", "④ 뜨거운 국의 뜨거움"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 음식 맛은 미각과 후각이 함께 작용해서 느낀다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 매운맛이 미각이 아니라 피부감각이라는 게 새로웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 나이가 들면 냄새를 맡는 것도 달라질까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
