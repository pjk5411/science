// 태양계 3차시 「태양의 표면과 대기」에서 학생 기기로 보내는 활동과 정답 (solar/tools/build_solar.py 가 solar/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'solar-3';
export const LESSON_TITLE = '태양계 3차시 · 태양의 표면과 대기';

const OX = [{"t": "태양 표면의 흑점은 주변보다 온도가 높아서 검게 보인다.", "a": false}, {"t": "흑점의 위치가 날마다 바뀌는 것은 태양이 자전하기 때문이다.", "a": true}, {"t": "태양의 코로나는 맑은 날이면 언제든 맨눈으로 볼 수 있다.", "a": false}, {"t": "망원경으로 태양을 볼 때는 투영판에 비춰서 본다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 태양을 관측하기 전에 예상해 봐요", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "흑점이 검게 보이는 까닭은", "options": ["주변보다 온도가 낮아서", "구멍이 뚫려서", "그을음이 덮여서"], "a": ["주변보다 온도가 낮아서"]}, {"k": "B", "t": "태양의 대기(코로나)를 맨눈으로 볼 수 있는 때는", "options": ["맑은 날 언제나", "개기 일식 때", "해 질 녘"], "a": ["개기 일식 때"]}, {"k": "C", "t": "흑점의 위치가 날마다 바뀌는 까닭은", "options": ["태양이 자전해서", "지구가 자전해서", "흑점이 떠다녀서"], "a": ["태양이 자전해서"]}]},
  "q-spot": {"type": "choice", "title": "확인 문제 · 흑점", "guide": "흑점에 대한 설명으로 옳은 것은?", "choices": ["① 주변보다 온도가 높아 밝게 보인다.", "② 주변보다 온도가 낮아 어둡게 보인다.", "③ 채층의 물질이 불꽃처럼 솟아오르는 현상이다.", "④ 태양이 자전해도 위치가 변하지 않는다."], "a": 1},
  "q-layer": {"type": "choice", "title": "확인 문제 · 태양의 대기", "guide": "개기 일식 때 멀리까지 퍼져 보이는 흰 대기층 A는?", "choices": ["① 채층 · 광구 바로 위 붉은 대기층", "② 코로나 · 채층 위로 멀리 뻗은 흰 대기층", "③ 쌀알 무늬 · 광구 아래 대류로 생긴 무늬", "④ 흑점 · 주변보다 온도가 낮은 부분"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 흑점은 주변보다 온도가 낮아서 어둡게 보인다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 코로나는 개기 일식 때만 볼 수 있다는 게 신기했다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 흑점은 왜 생기고 왜 사라질까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
