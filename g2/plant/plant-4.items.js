// 식물과 에너지 4차시 「광합성과 호흡의 관계」에서 학생 기기로 보내는 활동과 정답 (g2/plant/tools/build_plant.py 가 g2/plant/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'plant-4';
export const LESSON_TITLE = '식물과 에너지 4차시 · 광합성과 호흡의 관계';

const OX = [{"t": "낮에 식물은 광합성만 하고 호흡은 하지 않는다.", "a": false}, {"t": "호흡에서 생긴 이산화 탄소는 광합성에 쓰일 수 있다.", "a": true}, {"t": "빛이 있기만 하면 식물은 언제나 산소를 내보낸다.", "a": false}, {"t": "광합성은 빛에너지를 흡수하고, 호흡에서는 생명활동에 쓸 에너지를 얻는다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-plant4': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "낮에 산소를 내보내는 잎은 그때 호흡을 할까?", "options": ["한다", "쉰다"], "a": ["한다"]}, {"k": "B", "t": "광합성에서 생긴 산소를 그 식물이 호흡에 쓸 수도 있을까?", "options": ["있다", "없다"], "a": ["있다"]}, {"k": "C", "t": "빛이 약한 곳의 식물도 늘 산소를 내보낼까?", "options": ["늘 내보낸다", "아닐 수 있다"], "a": ["아닐 수 있다"]}]},
  "sim-pl-match": {"type": "sim-pl-match", "title": "탐구 · 물질과 에너지 모형", "guide": "모형을 광합성과 호흡의 칸에 올리고 확인해요.", "target": {"text": "열 칸을 모두 맞히기"}, "ok": v => !!(v && v.n >= 10)},
  "sim-pl-bright": {"type": "sim-pl-bright", "title": "탐구 · 밝기와 드나드는 기체", "guide": "밝기를 바꿔 용기 속 기체의 변화를 재요.", "target": {"text": "서로 다른 세 가지 결과 찾기"}, "ok": v => !!(v && v.n >= 3)},
  "q-pair": {"type": "choice", "title": "확인 문제 · 두 과정 비교", "guide": "광합성과 호흡을 옳게 비교한 것은 무엇일까요?", "choices": ["① 둘 다 빛이 있을 때만 일어난다", "② 광합성은 빛에너지를 흡수하고, 호흡에서는 에너지를 얻는다", "③ 광합성과 호흡은 모두 산소를 만든다", "④ 광합성은 모든 세포에서 일어난다"], "a": 1},
  "q-day": {"type": "choice", "title": "확인 문제 · 맑은 낮의 잎", "guide": "맑은 낮, 어떤 식물의 잎에서 겉으로는 산소가 밖으로 나가요. 까닭으로 옳은 것은?", "choices": ["① 호흡을 멈추고 광합성만 해서", "② 호흡할 때도 산소가 나와서", "③ 광합성에서 생긴 산소가 호흡에 쓰는 양보다 많아서", "④ 낮에는 호흡에 산소가 필요 없어서"], "a": 2},
  "q-same": {"type": "choice", "title": "확인 문제 · 변화가 없는 용기", "guide": "막은 용기 속 살아 있는 잎에 약한 빛을 비췄더니 산소와 이산화 탄소의 양이 그대로였어요. 옳은 해석은?", "choices": ["① 광합성도 호흡도 하지 않았다", "② 호흡만 멈췄다", "③ 광합성만 멈췄다", "④ 광합성과 호흡이 같은 정도로 일어났다"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 낮에도 호흡은 계속 일어나요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 산소가 나오면 호흡을 안 하는 줄 알았는데 둘 다 하고 있었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 광합성으로 만든 양분은 어디에 저장될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
