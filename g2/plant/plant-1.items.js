// 식물과 에너지 1차시 「식물이 양분을 만드는 일」에서 학생 기기로 보내는 활동과 정답 (g2/plant/tools/build_plant.py 가 g2/plant/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'plant-1';
export const LESSON_TITLE = '식물과 에너지 1차시 · 식물이 양분을 만드는 일';

const OX = [{"t": "식물은 자라는 데 필요한 에너지를 낼 양분을 흙에서 빨아들인다.", "a": false}, {"t": "식물은 햇빛이 아닌 전등 빛을 받아도 양분을 만들 수 있다.", "a": true}, {"t": "식물이 빛을 받아 처음 만드는 양분은 녹말이다.", "a": false}, {"t": "식물을 이루는 모든 세포에서 양분을 만든다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-plant1': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "버드나무가 5년 동안 크게 자랐다. 화분의 마른 흙은?", "options": ["크게 줄었다", "거의 그대로다"], "a": ["거의 그대로다"]}, {"k": "B", "t": "시금칫잎이 든 밀폐 용기에 빛을 비추면 이산화 탄소는?", "options": ["늘어난다", "줄어든다", "그대로다"], "a": ["줄어든다"]}, {"k": "C", "t": "햇빛을 받은 검정말잎의 색을 빼고 아이오딘 용액을 떨어뜨리면?", "options": ["청람색이 된다", "색 변화가 없다"], "a": ["청람색이 된다"]}]},
  "sim-willow": {"type": "sim-pl-willow", "title": "자료 · 버드나무의 5년", "guide": "시간 손잡이를 끌고 [무게 재기]를 눌러요.", "target": {"text": "처음과 5년 뒤 재기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-co2": {"type": "sim-pl-co2", "title": "탐구 · 이산화 탄소는 어떻게 될까?", "guide": "시금칫잎을 용기에 넣고 LED를 끄고, 켜고 재 봐요.", "target": {"text": "LED 끔과 켬 모두 재기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-starch": {"type": "sim-pl-starch", "title": "탐구 · 잎에 무엇이 생겼을까?", "guide": "한 시험관만 포일로 감싸 햇빛에 둔 뒤 색을 빼고 용액을 떨어뜨려요.", "target": {"text": "빛을 받은 잎과 가린 잎 비교하기"}, "ok": v => !!(v && v.n >= 2)},
  "q-need": {"type": "choice", "title": "확인 문제 · 광합성의 재료", "guide": "식물이 광합성을 할 때 재료로 쓰는 물질끼리 짝 지은 것은?", "choices": ["① 빛, 물", "② 산소, 물", "③ 이산화 탄소, 물", "④ 포도당, 흙"], "a": 2},
  "q-leaf": {"type": "choice", "title": "확인 문제 · 녹말 확인", "guide": "녹말을 없앤 검정말 두 개 중 하나만 포일로 감싸 햇빛에 두었어요. 아이오딘 용액에 청람색이 되는 잎은?", "choices": ["① 포일로 감싼 쪽", "② 감싸지 않은 쪽", "③ 둘 다", "④ 둘 다 변하지 않음"], "a": 1},
  "q-first": {"type": "choice", "title": "확인 문제 · 광합성 설명", "guide": "광합성에 대한 설명으로 옳은 것은?", "choices": ["① 흙 속의 양분을 뿌리로 빨아들인다", "② 식물의 모든 세포에서 일어난다", "③ 산소를 재료로 써서 물을 만든다", "④ 처음 만들어지는 양분은 포도당이다"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 식물은 빛에너지로 이산화 탄소와 물을 써서 양분을 만들어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 흙을 먹고 자라는 줄 알았는데 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 빛이 더 밝으면 양분을 더 많이 만들까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
