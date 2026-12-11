// 열 6차시 「비열」에서 학생 기기로 보내는 활동과 정답 (heat/tools/build_heat.py 가 heat/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'heat-6';
export const LESSON_TITLE = '열 6차시 · 비열';

const OX = [{"t": "같은 양의 열을 받으면 모든 물질은 온도가 똑같이 오른다.", "a": false}, {"t": "질량이 같은 물과 식용유에 같은 양의 열을 가하면 식용유의 온도가 더 많이 오른다.", "a": true}, {"t": "비열이 큰 물질은 온도가 잘 변하지 않는다.", "a": true}, {"t": "프라이팬을 비열이 큰 재료로 만들면 음식을 더 빨리 익힐 수 있다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 어느 쪽 온도가 더 많이 변할까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "질량이 같은 물과 식용유에 같은 양의 열을 가하면 온도가 더 많이 오르는 쪽은", "options": ["식용유", "물", "똑같다"], "a": ["식용유"]}, {"k": "B", "t": "한낮 해수욕장에서 더 뜨거운 쪽은", "options": ["모래", "바닷물", "똑같다"], "a": ["모래"]}, {"k": "C", "t": "질량이 같다면 더 오래 따뜻한 찜질팩 속 재료는", "options": ["물", "모래", "똑같다"], "a": ["물"]}]},
  "q-graph6": {"type": "choice", "title": "확인 문제 · 가열 그래프", "guide": "질량이 같은 세 물질에 같은 열을 가했을 때, 온도 변화가 가장 작은 물질의 비열이 커요. 비열이 가장 큰 물질은?", "choices": ["① (가)", "② (나)", "③ (다)", "④ 모두 같다"], "a": 2},
  "q-use": {"type": "choice", "title": "확인 문제 · 비열이 작은 물질의 활용", "guide": "비열이 작은 물질을 활용한 예로 알맞은 것은?", "choices": ["① 찜질팩 속에 물을 넣는다.", "② 따뜻한 국을 뚝배기에 담는다.", "③ 얇은 금속 냄비로 라면을 빨리 끓인다.", "④ 자동차 엔진을 식히는 냉각수로 물을 쓴다."], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 비열이 큰 물질은 온도가 잘 변하지 않는다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 같은 열을 받으면 온도가 똑같이 오를 줄 알았는데 물질마다 달랐다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 물은 왜 비열이 이렇게 클까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
