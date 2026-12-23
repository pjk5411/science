// 동물과 에너지 2차시 「음식이 가는 길과 침」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224j1';

export const LESSON_ID = 'animal-2';
export const LESSON_TITLE = '동물과 에너지 2차시 · 음식이 가는 길과 침';

const OX = [{"t": "음식을 삼키면 그 속의 영양소는 곧바로 몸속에 흡수된 것이다.", "a": false}, {"t": "음식물은 간과 이자 속을 지나간다.", "a": false}, {"t": "녹말이 분해되어도 물질의 종류는 그대로이고 크기만 작아진다.", "a": false}, {"t": "침은 녹말을 다른 물질로 바꿀 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal2': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "녹말 용액에 침 희석액을 섞어 체온 정도로 두면?", "options": ["녹말 그대로다", "다른 물질로 변한다"], "a": ["다른 물질로 변한다"]}, {"k": "B", "t": "삼킨 밥은 간 속을 지나갈까?", "options": ["지나간다", "지나가지 않는다"], "a": ["지나가지 않는다"]}, {"k": "C", "t": "지금 위 속에 있는 녹말은?", "options": ["이미 몸속에 들어왔다", "아직 몸속이 아니다"], "a": ["아직 몸속이 아니다"]}]},
  "sim-route": {"type": "sim-an-route", "title": "탐구 · 삼킨 주먹밥 따라가기", "guide": "주먹밥을 끌어 길을 따라가고, 옆의 기관도 눌러 보세요.", "target": {"text": "여섯 곳 넘게 확인하기"}, "ok": v => !!(v && v.n >= 6)},
  "sim-saliva": {"type": "sim-an-saliva", "title": "탐구 · 침의 작용", "guide": "가설을 고르고, 병과 시험관을 끌어 실험해요.", "target": {"text": "녹말 검출과 당 검출 결과 모두 보기"}, "ok": v => !!(v && v.n >= 4)},
  "q-path": {"type": "choice", "title": "확인 문제 · 음식이 지나는 순서", "guide": "음식물이 지나가는 순서로 옳은 것은?", "choices": ["① 입 → 식도 → 간 → 위 → 작은창자 → 항문", "② 입 → 식도 → 위 → 이자 → 큰창자 → 항문", "③ 입 → 식도 → 위 → 작은창자 → 큰창자 → 항문", "④ 입 → 식도 → 위 → 큰창자 → 작은창자 → 항문"], "a": 2},
  "q-result": {"type": "choice", "title": "확인 문제 · 실험 결과 해석", "guide": "35~40 ℃에 10분 둔 뒤 당 검출 반응을 했더니, 녹말 용액+증류수는 푸른색, 녹말 용액+침 희석액은 황적색이었어요. 알 수 있는 것은?", "choices": ["① 증류수가 녹말을 당으로 분해했다", "② 침 속의 물질이 녹말을 당으로 분해했다", "③ 녹말은 따뜻하면 저절로 당이 된다", "④ 침이 녹말을 단백질로 바꾸었다"], "a": 1},
  "q-enzyme": {"type": "choice", "title": "확인 문제 · 효소의 짝", "guide": "삶은 달걀흰자(주로 단백질) 조각에 침 희석액을 떨어뜨렸어요. 아밀레이스는 어떻게 할까요?", "choices": ["① 단백질을 엿당으로 분해한다", "② 단백질을 지방으로 바꾼다", "③ 녹말처럼 단백질도 잘 분해한다", "④ 단백질은 분해하지 못한다"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 간과 이자에는 음식이 지나가지 않고 액만 보내는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 삼키면 바로 몸속인 줄 알았는데 아직 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 단백질과 지방은 어디에서 분해될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
