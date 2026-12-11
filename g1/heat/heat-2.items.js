// 열 2차시 「열평형」에서 학생 기기로 보내는 활동과 정답 (heat/tools/build_heat.py 가 heat/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'heat-2';
export const LESSON_TITLE = '열 2차시 · 열평형';

const OX = [{"t": "온도가 다른 두 물체가 닿으면 열은 온도가 높은 물체에서 낮은 물체로 이동한다.", "a": true}, {"t": "찬물에 넣은 달걀은 찬물보다 더 차가워질 때까지 식는다.", "a": false}, {"t": "열평형이 되면 두 물체 사이에 열이 전혀 오가지 않는다.", "a": false}, {"t": "온도계로 온도를 잴 때 눈금이 멈출 때까지 기다리는 것은 열평형을 이용한 것이다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 달걀과 찬물은 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "뜨거운 달걀의 온도는", "options": ["낮아진다", "높아진다", "그대로다"], "a": ["낮아진다"]}, {"k": "B", "t": "찬물의 온도는", "options": ["높아진다", "낮아진다", "그대로다"], "a": ["높아진다"]}, {"k": "C", "t": "충분한 시간이 지나면", "options": ["두 온도가 같아진다", "달걀이 물보다 차가워진다", "계속 차이가 난다"], "a": ["두 온도가 같아진다"]}]},
  "q-graph": {"type": "choice", "title": "확인 문제 · 열평형 그래프", "guide": "그래프를 보고 옳지 않은 것을 골라요.", "choices": ["① 5분부터 열평형 상태이다.", "② 0~5분 동안 열은 (가)에서 (나)로 이동한다.", "③ 열평형일 때 두 물의 온도는 40 ℃이다.", "④ 2분일 때 (나)의 입자 운동이 (가)보다 활발하다."], "a": 3},
  "q-abcd": {"type": "choice", "title": "확인 문제 · 열의 이동 방향", "guide": "열은 온도가 높은 쪽에서 낮은 쪽으로 이동해요. 처음 온도가 가장 높은 물체는?", "choices": ["① A", "② B", "③ C", "④ D"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 열은 온도가 높은 물체에서 낮은 물체로 이동한다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 열평형이면 열이 안 움직인다고 생각했는데, 주고받는 양이 같은 거였다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 질량이 다르면 열평형 온도는 어떻게 정해질까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
