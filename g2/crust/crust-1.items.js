// 지권의 변화 1차시 「지구계와 지권의 층상 구조」에서 학생 기기로 보내는 활동과 정답 (g2/crust/tools/build_crust.py 가 g2/crust/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261222r1';

export const LESSON_ID = 'crust-1';
export const LESSON_TITLE = '지권의 변화 1차시 · 지구계와 지권의 층상 구조';

const OX = [{"t": "빙하는 고체이므로 지권에 속한다.", "a": false}, {"t": "생물권은 지권, 수권, 기권에 걸쳐 있다.", "a": true}, {"t": "사람은 땅을 깊이 뚫어 지구 중심까지 직접 확인했다.", "a": false}, {"t": "지권에는 액체 상태로 추정되는 층이 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-crust1': {"type": "predict", "title": "예상하기 · 지구계와 지구 속, 어떻게 생겼을까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "남극의 빙하는 어디에 속할까?", "options": ["땅(지권)", "물(수권)", "공기(기권)"], "a": ["물(수권)"]}, {"k": "B", "t": "사람이 뚫은 가장 깊은 구멍은 어디까지 닿았을까?", "options": ["지각의 일부", "맨틀", "지구 중심"], "a": ["지각의 일부"]}, {"k": "C", "t": "지권에서 가장 두꺼운 층은?", "options": ["지각", "맨틀", "외핵", "내핵"], "a": ["맨틀"]}, {"k": "D", "t": "지권에 액체 상태인 층이 있을까?", "options": ["있다", "없다"], "a": ["있다"]}]},
  "sim-sort": {"type": "sim-cr-sort", "title": "실험 · 지구계 나누기", "guide": "풍경 속 카드를 끌어 지권·수권·기권·생물권·외권 상자에 넣어요. 틀리면 힌트를 보고 다시 해요.", "target": {"text": "카드 11장 모두 알맞은 상자에 넣기"}, "ok": v => !!(v && v.n >= 11)},
  "sim-link": {"type": "sim-cr-link", "title": "실험 · 서로 영향을 주고받아요", "guide": "현상 카드를 끌어, 서로 영향을 주고받는 두 요소 사이의 선에 놓아요.", "target": {"text": "현상 카드 6장 모두 잇기"}, "ok": v => !!(v && v.n >= 6)},
  "sim-dive": {"type": "sim-cr-dive", "title": "실험 · 지구 속으로", "guide": "노란 탐사 장치를 끌어 지구 중심까지 내려가요. 대륙과 바다에서 각각 출발해 지각의 두께도 비교해요.", "target": {"text": "네 층을 모두 찾고, 대륙·바다 지각 두께 비교하기"}, "ok": v => !!(v && v.n >= 5)},
  "q-glacier": {"type": "choice", "title": "확인 문제 · 빙하는 어디에", "guide": "남극의 빙하는 지구계의 어느 요소에 속할까?", "choices": ["① 지권", "② 수권", "③ 기권", "④ 외권"], "a": 1},
  "q-mantle": {"type": "choice", "title": "확인 문제 · 가장 큰 층", "guide": "지권을 이루는 층 중 고체 상태이면서 지구 전체 부피의 약 80 %를 차지하는 층은?", "choices": ["① 지각", "② 맨틀", "③ 외핵", "④ 내핵"], "a": 1},
  "q-probe": {"type": "choice", "title": "확인 문제 · 지구 속을 알아내는 방법", "guide": "지구 내부 전체가 층으로 되어 있다는 것을 알아낸 방법으로 가장 알맞은 것은?", "choices": ["① 지구 중심까지 땅을 뚫어 직접 보았다", "② 화산에서 나온 물질을 모아 보았다", "③ 지진파를 이용해 간접적으로 조사했다", "④ 지표의 암석 색깔을 비교했다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 빙하와 지하수도 수권이고, 사람은 생물권에 속한다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 땅속이 다 고체라고 생각했는데 외핵은 액체로 추정한다는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 지각을 이루는 암석은 무엇으로 이루어져 있을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
