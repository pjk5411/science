// 동물과 에너지 7차시 「숨이 닿는 곳」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224p1';

export const LESSON_ID = 'animal-7';
export const LESSON_TITLE = '동물과 에너지 7차시 · 숨이 닿는 곳';

const OX = [{"t": "내쉰 숨 속에는 산소가 하나도 없다.", "a": false}, {"t": "폐 속에는 아주 작은 공기주머니가 아주 많이 있다.", "a": true}, {"t": "산소와 이산화 탄소는 같은 곳에서 서로 반대쪽으로 옮겨 갈 수 있다.", "a": true}, {"t": "폐는 커다란 빈 풍선 하나와 같은 모양이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal7': {"type": "predict", "title": "예상하기 · 먼저 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "내쉰 숨 속에 산소가 있을까?", "options": ["남아 있다", "하나도 없다"], "a": ["남아 있다"]}, {"k": "B", "t": "폐 속은 어떻게 생겼을까?", "options": ["큰 주머니 하나", "작은 주머니가 아주 많이"], "a": ["작은 주머니가 아주 많이"]}, {"k": "C", "t": "폐에서 산소는 어느 쪽으로 옮겨 갈까?", "options": ["공기 → 혈액", "혈액 → 공기"], "a": ["공기 → 혈액"]}]},
  "sim-an-air": {"type": "sim-an-air", "title": "탐구 · 공기 덩이의 여행", "guide": "흰 공기 덩이를 흰 점을 따라 끌어, 가장 깊은 곳까지 가 보세요.", "target": {"text": "다섯 곳 모두 지나기"}, "ok": v => !!(v && v.n >= 5)},
  "sim-an-split": {"type": "sim-an-split", "title": "탐구 · 테두리 펼쳐 재기", "guide": "모양을 고르고 흰 손잡이를 끌어 테두리 길이를 재요. 세 가지 넘게 해요.", "target": {"text": "세 가지 모양 넘게 재기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-an-gas": {"type": "sim-an-gas", "title": "탐구 · 벽을 건너는 알갱이", "guide": "혈액(노란 테두리)을 왼쪽에서 오른쪽으로 천천히 끌어요. 폐와 온몸을 모두 해요.", "target": {"text": "폐와 온몸 두 곳 모두 지나기"}, "ok": v => !!(v && v.n >= 2)},
  "q-way": {"type": "choice", "title": "확인 문제 · 공기가 가는 길", "guide": "들이쉰 공기가 폐 속 깊은 곳까지 가는 차례로 옳은 것은?", "choices": ["① 코 → 숨관가지 → 숨관 → 허파꽈리", "② 코 → 숨관 → 숨관가지 → 허파꽈리", "③ 코 → 식도 → 숨관가지 → 허파꽈리", "④ 코 → 허파꽈리 → 숨관가지 → 숨관"], "a": 1},
  "q-wide": {"type": "choice", "title": "확인 문제 · 작은 주머니가 많은 까닭", "guide": "폐가 수많은 허파꽈리로 이루어져 있어 좋은 점은?", "choices": ["① 공기와 닿는 표면적이 넓어져요", "② 폐가 스스로 힘차게 오므라들어요", "③ 공기가 혈관 속으로 바람처럼 불어 들어가요", "④ 폐에서 산소를 새로 만들 수 있어요"], "a": 0},
  "q-gas": {"type": "choice", "title": "확인 문제 · 옮겨 가는 방향", "guide": "산소와 이산화 탄소가 주로 옮겨 가는 방향으로 옳은 것은?", "choices": ["① 폐: 산소가 모세혈관 → 허파꽈리", "② 폐: 이산화 탄소가 허파꽈리 → 모세혈관", "③ 온몸: 산소가 모세혈관 → 조직세포", "④ 온몸: 이산화 탄소가 모세혈관 → 조직세포"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 폐 속이 작은 주머니로 가득해서 벽이 넓다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 내쉰 숨에도 산소가 남아 있다는 것이 뜻밖이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 폐는 어떻게 커졌다 작아졌다 할까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
