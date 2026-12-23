// 식물과 에너지 5차시 「양분의 저장과 이용」에서 학생 기기로 보내는 활동과 정답 (g2/plant/tools/build_plant.py 가 g2/plant/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224g1';

export const LESSON_ID = 'plant-5';
export const LESSON_TITLE = '식물과 에너지 5차시 · 광합성으로 만든 양분의 저장과 이용';

const OX = [{"t": "낮에 잎에서 만든 양분은 잎에만 계속 남아 있다.", "a": false}, {"t": "잎에서 만든 양분은 줄기를 지나 뿌리로도 옮겨 갈 수 있다.", "a": true}, {"t": "식물은 남은 양분을 모두 똑같은 물질로 저장한다.", "a": false}, {"t": "광합성으로 만든 양분은 식물의 몸이 자라는 데에도 쓰인다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-plant5': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "낮에 잎에서 만든 양분은 밤에도 그대로 잎에 있을까?", "options": ["그대로 있다", "줄어든다"], "a": ["줄어든다"]}, {"k": "B", "t": "땅속 감자의 양분은 주로 어디에서 왔을까?", "options": ["흙에서 빨아들였다", "잎에서 옮겨 왔다"], "a": ["잎에서 옮겨 왔다"]}, {"k": "C", "t": "싹이 터서 자라는 양파의 겉 조각이 쭈글쭈글해지는 까닭은?", "options": ["모아 둔 것을 써서", "햇빛에 녹아서"], "a": ["모아 둔 것을 써서"]}]},
  "sim-pl-day": {"type": "sim-pl-day", "title": "탐구 · 잎의 하루", "guide": "시각을 바꿔 잎을 따서 확인해요.", "target": {"text": "네 번 넘게 확인하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-pl-route": {"type": "sim-pl-route", "title": "탐구 · 양분이 가는 길", "guide": "카드를 칸에 올려 모형을 완성해요.", "target": {"text": "일곱 칸을 모두 맞히기"}, "ok": v => !!(v && v.n >= 7)},
  "sim-pl-store": {"type": "sim-pl-store", "title": "탐구 · 어디에 저장할까", "guide": "작물을 저장한 부분의 칸에 놓아요.", "target": {"text": "일곱 가지를 모두 놓기"}, "ok": v => !!(v && v.n >= 7)},
  "q-night": {"type": "choice", "title": "확인 문제 · 아침의 잎", "guide": "맑은 날 저녁에는 잎에 많던 녹말이 다음 날 이른 아침에는 거의 없었어요. 까닭으로 옳은 것은?", "choices": ["① 녹말이 산소로 바뀌어 날아가서", "② 녹말이 설탕으로 바뀌어 다른 곳으로 옮겨 가서", "③ 녹말이 그대로 물관을 따라 뿌리로 가서", "④ 밤에는 잎이 사라졌다가 다시 생겨서"], "a": 1},
  "q-use": {"type": "choice", "title": "확인 문제 · 어두운 곳의 양파", "guide": "어두운 곳에 둔 양파에서 싹이 길게 자랐어요. 양파의 조각은 쭈글쭈글해졌어요. 옳은 설명은?", "choices": ["① 어둠 속에서 광합성을 많이 해서", "② 양파가 흙에서 양분을 빨아들여서", "③ 저장해 둔 양분을 호흡과 자라는 데에 써서", "④ 싹은 양분이 없어도 자랄 수 있어서"], "a": 2},
  "q-store": {"type": "choice", "title": "확인 문제 · 저장하는 곳과 물질", "guide": "식물, 주로 양분을 저장하는 부분, 저장 물질을 옳게 짝지은 것은?", "choices": ["① 고구마 · 줄기 · 지방", "② 감자 · 뿌리 · 설탕", "③ 땅콩 · 씨 · 지방", "④ 사탕수수 · 열매 · 단백질"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 잎의 녹말이 밤에 설탕이 되어 옮겨 가요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 감자가 흙에서 양분을 먹는 줄 알았는데 잎에서 온 것이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 우리가 먹은 양분은 몸에서 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
