// 동물과 에너지 5차시 「온몸에 뻗은 길」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224m1';

export const LESSON_ID = 'animal-5';
export const LESSON_TITLE = '동물과 에너지 5차시 · 온몸에 뻗은 길';

const OX = [{"t": "심장에서 나가는 혈액이 흐르는 관은 벽이 두껍다.", "a": true}, {"t": "몸속의 세포는 굵은 혈관의 벽을 통해 물질을 주고받는다.", "a": false}, {"t": "혈액은 붉은 액체 한 가지로만 되어 있다.", "a": false}, {"t": "혈액 속에는 상처의 피를 멎게 하는 것이 들어 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal5': {"type": "predict", "title": "예상하기 · 먼저 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "벽이 더 두꺼운 혈관은?", "options": ["심장에서 나가는 관", "심장으로 들어가는 관"], "a": ["심장에서 나가는 관"]}, {"k": "B", "t": "세포와 물질을 주고받기 알맞은 관은?", "options": ["굵고 벽이 두꺼운 관", "아주 가늘고 벽이 얇은 관"], "a": ["아주 가늘고 벽이 얇은 관"]}, {"k": "C", "t": "혈액을 빠르게 돌려 가라앉히면?", "options": ["붉은 한 가지 그대로", "색이 다른 층으로 나뉜다"], "a": ["색이 다른 층으로 나뉜다"]}]},
  "sim-an-swap": {"type": "sim-an-swap", "title": "탐구 · 벽을 건너는 것들", "guide": "벽 위의 카드를 혈액 쪽(위)이나 세포 쪽(아래)으로 끌어요.", "target": {"text": "네 가지 물질의 방향 정하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-an-vein": {"type": "sim-an-vein", "title": "탐구 · 혈관을 눌러 보기", "guide": "누르개를 끌어내려 눌렀다 놓고, 판막 없는 모형도 해 보세요.", "target": {"text": "판막 있음 · 판막 없음 모두 눌러 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-an-spin": {"type": "sim-an-spin", "title": "탐구 · 혈액 나눠 보기", "guide": "시험관을 장치로 끌어 돌리고, 돋보기를 세 층에 놓아 보세요.", "target": {"text": "돌리기와 세 층 관찰하기"}, "ok": v => !!(v && v.n >= 4)},
  "q-wall": {"type": "choice", "title": "확인 문제 · 혈관의 특징", "guide": "혈관에 대한 설명으로 옳은 것은?", "choices": ["① 동맥은 벽이 얇고 판막이 많다", "② 모세혈관의 벽은 세포 한 겹이다", "③ 정맥에는 심장에서 나가는 혈액이 흐른다", "④ 동맥의 벽은 모세혈관의 벽보다 얇다"], "a": 1},
  "q-valve": {"type": "choice", "title": "확인 문제 · 판막이 있는 정맥", "guide": "판막이 있는 팔의 정맥을 둘레 근육이 눌렀다 놓기를 되풀이하면 혈액은 주로 어떻게 될까?", "choices": ["① 손 쪽으로 옮겨 간다", "② 누른 곳에서 없어진다", "③ 심장 쪽으로 옮겨 간다", "④ 벽을 뚫고 모두 빠져나간다"], "a": 2},
  "q-blood": {"type": "choice", "title": "확인 문제 · 혈액의 성분", "guide": "혈액의 성분과 하는 일이 바르게 짝지어진 것은?", "choices": ["① 혈장 — 산소를 주로 나른다", "② 적혈구 — 세균을 없앤다", "③ 백혈구 — 영양소를 녹여 나른다", "④ 혈소판 — 상처의 피를 굳게 한다"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 모세혈관은 벽이 한 겹이라 물질을 주고받기 좋다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 혈액이 붉은 액체 하나가 아니라 여러 성분이라는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 멍은 왜 색이 변할까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
