// 동물과 에너지 3차시 「작게, 그리고 몸속으로」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z2';

export const LESSON_ID = 'animal-3';
export const LESSON_TITLE = '동물과 에너지 3차시 · 작게, 그리고 몸속으로';

const OX = [{"t": "쓸개즙은 지방을 지방산으로 분해하는 소화효소이다.", "a": false}, {"t": "녹말, 단백질, 지방은 모두 위에서 소화가 끝난다.", "a": false}, {"t": "소화가 끝난 영양소는 대부분 큰창자에서 흡수된다.", "a": false}, {"t": "작은창자 안쪽 벽의 주름과 돌기는 영양소를 흡수하기에 유리하다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal3': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "포도당 사탕의 포도당은 흡수되기 전에?", "options": ["더 분해되어야 한다", "그대로 흡수된다"], "a": ["그대로 흡수된다"]}, {"k": "B", "t": "식용유 같은 지방이 주로 분해되는 곳은?", "options": ["위", "작은창자"], "a": ["작은창자"]}, {"k": "C", "t": "영양소를 흡수하는 곳의 안쪽 벽은?", "options": ["매끈할 것이다", "주름지고 울퉁불퉁할 것이다"], "a": ["주름지고 울퉁불퉁할 것이다"]}]},
  "sim-path": {"type": "sim-an-path", "title": "탐구 · 세 영양소의 길", "guide": "영양소를 골라 입 → 위 → 작은창자로 끌어 보내요.", "target": {"text": "녹말·단백질·지방 모두 끝까지 보내기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-fold": {"type": "sim-an-fold", "title": "탐구 · 안쪽 벽의 생김새", "guide": "벽을 접고 돌기를 세운 뒤 영양소를 흘려보내요.", "target": {"text": "서로 다른 모양 세 가지 비교하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-final": {"type": "choice", "title": "확인 문제 · 마지막에 되는 물질", "guide": "소화가 모두 끝난 뒤의 물질끼리 바르게 짝지은 것은?", "choices": ["① 녹말 → 아미노산", "② 단백질 → 포도당", "③ 지방 → 지방산 · 모노글리세리드", "④ 지방 → 쓸개즙"], "a": 2},
  "q-bile": {"type": "choice", "title": "확인 문제 · 쓸개즙이 하는 일", "guide": "쓸개즙이 작은창자에서 하는 일로 옳은 것은?", "choices": ["① 지방 덩어리를 작은 지방 방울로 나누어 라이페이스를 돕는다", "② 지방을 지방산으로 분해한다", "③ 단백질을 아미노산으로 분해한다", "④ 녹말을 엿당으로 분해한다"], "a": 0},
  "q-area": {"type": "choice", "title": "확인 문제 · 안쪽 벽의 생김새", "guide": "작은창자 안쪽에 주름과 작은 돌기가 많아서 좋은 점은?", "choices": ["① 음식이 지나가지 못하게 막는다", "② 영양소와 닿는 넓이가 넓어 흡수가 잘된다", "③ 음식을 이로 씹듯이 부순다", "④ 쓸개즙을 만든다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 쓸개즙은 효소가 아니라는 것을 처음 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 녹말은 입과 작은창자 두 곳에서 분해돼요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 흡수된 영양소는 어떻게 온몸으로 갈까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
