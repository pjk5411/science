// 운동과 에너지 1차시 「속력이 일정한 물체의 운동」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225d1';

export const LESSON_ID = 'motion-1';
export const LESSON_TITLE = '운동과 에너지 1차시 · 속력이 일정한 물체의 운동';

const OX = [{"t": "속력이 일정한 운동을 하는 물체의 이동 거리는 시간에 비례한다.", "a": true}, {"t": "시간–속력 그래프가 옆으로 평평하면(속력이 0보다 큼) 물체는 정지해 있다.", "a": false}, {"t": "시간–이동 거리 그래프의 기울기가 클수록 속력이 빠르다.", "a": true}, {"t": "직선에서 같은 속력으로 계속 가려면 알짜힘이 운동 방향으로 작용해야 한다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-mv1': {"type": "predict", "title": "예상하기 · 그래프로 그리면 어떤 모양일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "1초마다 이동한 거리가 모두 같은 자동차의 속력은?", "options": ["일정하다", "점점 빨라진다"], "a": ["일정하다"]}, {"k": "B", "t": "이 자동차의 시간–이동 거리 그래프는?", "options": ["비스듬히 올라가는 직선", "옆으로 평평한 직선"], "a": ["비스듬히 올라가는 직선"]}, {"k": "C", "t": "두 배 빠른 자동차의 이동 거리 그래프는?", "options": ["더 가파르다", "덜 가파르다"], "a": ["더 가파르다"]}]},
  "sim-mv-belt": {"type": "sim-mv-belt", "title": "탐구 · 1초마다 가방의 위치", "guide": "시간 손잡이를 끌고, 노란 선을 가방 앞쪽 끝에 맞춘 뒤 [기록하기]를 눌러요.", "target": {"text": "서로 다른 시각 4번 기록하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-mv-plot": {"type": "sim-mv-plot", "title": "탐구 · 점을 끌어 그래프 만들기", "guide": "표를 보고 노란 점을 끌어 올린 뒤 [확인하기]를 눌러요.", "target": {"text": "그래프 2개 이상 맞히기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-mv-drive": {"type": "sim-mv-drive", "title": "탐구 · 내가 만드는 운동 그래프", "guide": "자동차를 잡고 오른쪽으로 끌면 5초 동안 그래프가 그려져요.", "target": {"text": "두 번 넘게 달려 보기"}, "ok": v => !!(v && v.n >= 2)},
  "q-dist": {"type": "choice", "title": "확인 문제 · 이동 거리 그래프 읽기", "guide": "자동차 가와 나의 시간–이동 거리 그래프이다. 옳은 것은?", "choices": ["① 나가 가보다 빠르다", "② 가의 속력은 1 m/s이다", "③ 가가 나보다 빠르다", "④ 둘 다 점점 빨라진다"], "a": 2},
  "q-speed": {"type": "choice", "title": "확인 문제 · 속력 그래프에서 거리 구하기", "guide": "직선 위를 움직이는 물체의 시간–속력 그래프이다. 4초 동안 이동한 거리는?", "choices": ["① 3 m", "② 12 m", "③ 7 m", "④ 0 m"], "a": 1},
  "q-flat": {"type": "choice", "title": "확인 문제 · 평평한 이동 거리 그래프", "guide": "어떤 물체의 시간–이동 거리 그래프가 그림과 같다. 물체의 운동은?", "choices": ["① 일정한 속력으로 간다", "② 점점 빨라진다", "③ 점점 느려진다", "④ 멈춰 있다"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 이동 거리 그래프가 가파를수록 빨라요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 평평한 선이면 무조건 멈춘 줄 알았는데 세로축에 따라 달랐어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 속력이 변하면 그래프는 어떤 모양일까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
