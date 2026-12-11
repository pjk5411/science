// 열 3차시 「전도」에서 학생 기기로 보내는 활동과 정답 (heat/tools/build_heat.py 가 heat/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'heat-3';
export const LESSON_TITLE = '열 3차시 · 전도';

const OX = [{"t": "고체의 한쪽을 가열하면 입자가 반대쪽 끝까지 직접 이동하며 열을 전달한다.", "a": false}, {"t": "열은 유리 막대보다 구리 막대에서 더 빠르게 전도된다.", "a": true}, {"t": "같은 온도의 철봉과 나무를 만졌을 때 철봉이 더 차갑게 느껴지는 것은 철봉의 온도가 더 낮기 때문이다.", "a": false}, {"t": "프라이팬의 바닥만 가열해도 프라이팬 전체가 뜨거워지는 것은 전도 때문이다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 어느 쪽이 더 빨리, 더 차갑게?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "한쪽 끝을 가열할 때 반대쪽 끝이 가장 먼저 뜨거워지는 막대는", "options": ["구리 막대", "철 막대", "유리 막대"], "a": ["구리 막대"]}, {"k": "B", "t": "온도가 같은 타일 바닥과 나무 바닥을 맨발로 디디면 더 차갑게 느껴지는 쪽은", "options": ["타일 바닥", "나무 바닥", "똑같다"], "a": ["타일 바닥"]}, {"k": "C", "t": "감자에 쇠젓가락을 꽂고 삶으면", "options": ["더 빨리 익는다", "더 늦게 익는다", "똑같다"], "a": ["더 빨리 익는다"]}]},
  "q-rods": {"type": "choice", "title": "확인 문제 · 열화상 사진", "guide": "밝고 붉은 부분이 온도가 높은 곳이에요. 열이 가장 빠르게 전도된 막대는?", "choices": ["① A", "② B", "③ C", "④ 모두 같다"], "a": 1},
  "q-cold": {"type": "choice", "title": "확인 문제 · 철봉과 나무", "guide": "온도가 같은 철봉과 나무 의자 중 철봉이 더 차갑게 느껴지는 까닭은?", "choices": ["① 철봉의 온도가 나무 의자보다 낮아서", "② 철이 손의 열을 더 빠르게 전도해 가져가서", "③ 나무 의자가 스스로 열을 만들어 내서", "④ 철봉의 차가운 기운이 손으로 이동해서"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 전도는 입자의 운동이 이웃한 입자에 차례로 전달되는 것이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 철봉이 더 차가운 줄 알았는데, 온도는 같고 열이 빨리 빠져나가는 거였다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 공기는 왜 열을 잘 전도하지 않을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
