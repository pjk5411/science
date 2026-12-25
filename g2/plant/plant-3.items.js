// 식물과 에너지 3차시 「식물의 호흡」에서 학생 기기로 보내는 활동과 정답 (g2/plant/tools/build_plant.py 가 g2/plant/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'plant-3';
export const LESSON_TITLE = '식물과 에너지 3차시 · 식물의 호흡';

const OX = [{"t": "식물은 밤에만 호흡한다.", "a": false}, {"t": "식물의 뿌리도 호흡한다.", "a": true}, {"t": "호흡은 양분을 분해해 에너지를 얻는 과정이다.", "a": true}, {"t": "식물의 호흡은 잎에서만 일어난다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-plant3': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "빛이 없는 상자에 식물과 공기를 가두면 산소의 양은?", "options": ["늘어난다", "줄어든다", "그대로다"], "a": ["줄어든다"]}, {"k": "B", "t": "흙 속에 있는 뿌리도 숨을 쉴까?", "options": ["쉰다", "쉬지 않는다"], "a": ["쉰다"]}, {"k": "C", "t": "식물은 언제 숨을 쉴까?", "options": ["낮에만", "밤에만", "낮에도 밤에도"], "a": ["낮에도 밤에도"]}]},
  "sim-pl-dark": {"type": "sim-pl-dark", "title": "탐구 · 어둠상자 속 기체", "guide": "시금칫잎을 넣고 10분 재요. 이산화 탄소 변화를 예상한 뒤 확인해요.", "target": {"text": "잎을 넣은 용기와 빈 용기 모두 확인하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-pl-parts": {"type": "sim-pl-parts", "title": "탐구 · 어디에서 숨 쉴까", "guide": "식물의 여러 부분을 봉지에 넣고 석회수로 확인해요.", "target": {"text": "네 가지 넘게 확인하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-pl-heat": {"type": "sim-pl-heat", "title": "탐구 · 콩을 담은 보온병", "guide": "두 보온병에 콩을 넣고 때를 바꿔 온도를 재요.", "target": {"text": "서로 다른 때에 세 번 재기"}, "ok": v => !!(v && v.n >= 3)},
  "q-graph": {"type": "choice", "title": "확인 문제 · 기체의 변화", "guide": "식물이 든 밀폐 용기를 어둠상자에 두었더니 산소 농도가 점점 낮아졌어요. 이산화 탄소 농도는 어떻게 될까요?", "choices": ["① 산소처럼 점점 낮아진다", "② 점점 높아진다", "③ 처음 그대로다", "④ 곧바로 0이 된다"], "a": 1},
  "q-day": {"type": "choice", "title": "확인 문제 · 호흡하는 때", "guide": "햇빛이 밝은 낮, 잎에서 광합성이 활발한 식물에 대한 설명으로 옳은 것은?", "choices": ["① 광합성만 하고 호흡은 쉰다", "② 호흡은 밤에 몰아서 한다", "③ 광합성을 하면서 호흡도 한다", "④ 산소를 만드니 산소가 필요 없다"], "a": 2},
  "q-where": {"type": "choice", "title": "확인 문제 · 호흡하는 곳", "guide": "화분에 물을 너무 많이 주어 흙 속에 공기가 거의 없어졌어요. 뿌리가 상하기 쉬운 까닭은?", "choices": ["① 뿌리의 세포가 호흡하기 어려워서", "② 뿌리는 호흡하지 않는데 물이 차가워서", "③ 뿌리에서 광합성을 못 해서", "④ 잎이 뿌리 대신 호흡하지 않아서"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 뿌리와 꽃도 낮과 밤 내내 호흡해요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 식물은 밤에만 숨 쉬는 줄 알았는데 늘 쉬고 있었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 낮에는 기체가 어느 쪽으로 드나들까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
