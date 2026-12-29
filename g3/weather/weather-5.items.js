// 날씨와 기후 변화 5차시 「대기 대순환」에서 학생 기기로 보내는 활동과 정답 (g3/weather/tools/build_weather.py 가 g3/weather/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261229wx1';

export const LESSON_ID = 'weather-5';
export const LESSON_TITLE = '날씨와 기후 변화 5차시 · 대기 대순환과 위도별 바람';

const OX = [{"t": "북반구와 남반구에는 각각 세 개의 커다란 공기 순환이 있다.", "a": true}, {"t": "적도 부근에서는 공기가 내려오고, 북위 30° 부근에서는 공기가 올라간다.", "a": false}, {"t": "우리나라는 편서풍이 부는 위도에 있다.", "a": true}, {"t": "대기 대순환으로 부는 바람은 오늘 우리 동네에 부는 바람과 언제나 같다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-wind': {"type": "predict", "title": "예상하기 · 바다 위 바람, 어떨까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "적도와 북위 30° 사이의 바다에서는 1년 동안 대체로 같은 방향의 바람이 분다", "options": ["그렇다", "아니다"], "a": ["그렇다"]}, {"k": "B", "t": "범선이 유럽에서 아메리카로 갈 때와 돌아올 때는 같은 바닷길이 가장 빠르다", "options": ["그렇다", "아니다"], "a": ["아니다"]}, {"k": "C", "t": "북위 30°~60° 바다에서 대체로 부는 바람은 적도 쪽 바람과 방향이 같다", "options": ["그렇다", "아니다"], "a": ["아니다"]}]},
  "sim-sail": {"type": "sim-wx-sail", "title": "실험 · 바람 타고 항해", "guide": "배를 위아래(남북)로 끌어 위도를 골라요. 바람이 배를 동서로 밀어요. 아메리카에 갔다가 돌아와요.", "target": {"text": "아메리카에 갔다가 출발한 쪽으로 돌아오기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-cell": {"type": "sim-wx-cell", "title": "실험 · 공기 따라가기", "guide": "오른쪽 대기 속을 눌러 연기를 놓아요. 연기가 어디서 올라가고 내려오는지 봐요.", "target": {"text": "북반구의 순환 세 곳을 모두 따라가기"}, "ok": v => !!(v && v.n >= 3)},
  "q-trade": {"type": "choice", "title": "확인 문제 · 북위 20°의 바람", "guide": "북위 20° 바다 위에서 1년 동안 대체로 부는 지표 바람은?", "choices": ["① 북동쪽에서 불어오는 무역풍", "② 서쪽에서 불어오는 편서풍", "③ 동쪽에서 불어오는 극동풍", "④ 바람이 거의 불지 않는다"], "a": 0},
  "q-sink": {"type": "choice", "title": "확인 문제 · 북위 30° 부근의 공기", "guide": "북위 30° 부근에서 공기는 어떻게 움직일까?", "choices": ["① 위로 올라간다.", "② 아래로 내려온다.", "③ 움직이지 않는다.", "④ 땅 가까이에서 극 쪽으로만 간다."], "a": 1},
  "q-dust": {"type": "choice", "title": "확인 문제 · 황사와 편서풍", "guide": "봄에 중국과 몽골의 사막에서 날아오른 흙먼지(황사)가 우리나라 쪽으로 오는 것과 가장 관계 깊은 바람은?", "choices": ["① 무역풍", "② 하늘 높은 곳에서 부는 편서풍", "③ 극동풍", "④ 적도 부근의 약한 바람"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 위도에 따라 무역풍, 편서풍, 극동풍이 분다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 바람은 아무렇게나 분다고 생각했는데, 오래 보면 위도마다 정해진 방향이 있었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 적도의 공기는 왜 올라갈까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
