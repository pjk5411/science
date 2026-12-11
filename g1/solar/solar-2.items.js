// 태양계 2차시 「행성 관측과 분류」에서 학생 기기로 보내는 활동과 정답 (solar/tools/build_solar.py 가 solar/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'solar-2';
export const LESSON_TITLE = '태양계 2차시 · 행성 관측과 행성 분류';

const OX = [{"t": "화성은 지구보다 목성과 특징이 더 비슷하다.", "a": false}, {"t": "고리를 가진 행성은 토성 하나뿐이다.", "a": false}, {"t": "목성은 표면이 단단한 암석으로 되어 있다.", "a": false}, {"t": "지구형 행성은 목성형 행성보다 위성 수가 적다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 관측하기 전에 예상해 봐요", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "화성은 어느 행성과 더 비슷할까", "options": ["지구", "목성"], "a": ["지구"]}, {"k": "B", "t": "고리가 있는 행성은", "options": ["토성뿐", "목성·토성·천왕성·해왕성", "모든 행성"], "a": ["목성·토성·천왕성·해왕성"]}, {"k": "C", "t": "목성에 탐사선이 착륙할 수 있을까", "options": ["있다", "없다"], "a": ["없다"]}]},
  "q-jov": {"type": "choice", "title": "확인 문제 · 목성형 행성의 특징", "guide": "목성형 행성의 특징으로 옳은 것은?", "choices": ["① 표면이 단단한 암석으로 되어 있다.", "② 지구형 행성보다 질량과 반지름이 작다.", "③ 고리가 있고 위성 수가 많다.", "④ 수성, 금성, 지구, 화성이 속한다."], "a": 2},
  "q-graph": {"type": "choice", "title": "확인 문제 · 그래프로 분류하기", "guide": "반지름-질량 그래프에서 목성형 행성 무리와 까닭은?", "choices": ["① (가), 반지름과 질량이 작다.", "② (가), 반지름과 질량이 크다.", "③ (나), 반지름과 질량이 작다.", "④ (나), 반지름과 질량이 크다."], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 화성은 지구형 행성이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 천왕성과 해왕성에도 고리가 있다는 것이 신기했다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 목성 안으로 들어가면 어디까지 내려갈 수 있을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
