// 운동과 에너지 6차시 「중력이 한 일과 에너지」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225g1';

export const LESSON_ID = 'motion-6';
export const LESSON_TITLE = '운동과 에너지 6차시 · 중력이 한 일과 에너지';

const OX = [{"t": "운동하는 물체는 다른 물체에 일을 할 수 있다.", "a": true}, {"t": "속력이 같을 때 질량이 2배이면 운동 에너지는 4배이다.", "a": false}, {"t": "자유 낙하 하는 동안 중력이 물체에 한 일만큼 물체의 운동 에너지가 증가한다.", "a": true}, {"t": "질량이 같을 때 속력이 2배이면 운동 에너지도 2배이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-mv6': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "속력이 같을 때, 질량이 2배인 수레가 자를 미는 일의 양은 몇 배일까?", "options": ["1배", "2배", "4배"], "a": ["2배"]}, {"k": "B", "t": "질량이 같을 때, 속력이 2배인 수레가 자를 미는 일의 양은 몇 배일까?", "options": ["1배", "2배", "4배"], "a": ["4배"]}, {"k": "C", "t": "자유 낙하 하는 공의 낙하 거리가 4배가 되면 속력은 몇 배일까?", "options": ["2배", "4배", "16배"], "a": ["2배"]}]},
  "sim-mv-hit": {"type": "sim-mv-hit", "title": "탐구 · 운동하는 수레가 하는 일", "guide": "수레를 왼쪽으로 당겼다가 놓아요. 질량과 속력을 바꿔 네 번 넘게 해요.", "target": {"text": "네 가지 기록하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-mv-gate": {"type": "sim-mv-gate", "title": "탐구 · 중력이 한 일과 운동 에너지", "guide": "속력 측정기를 끌어 옮기고 [공 놓기]를 눌러요. 낙하 거리와 질량을 바꿔 네 번 넘게 해요.", "target": {"text": "네 가지 기록하기"}, "ok": v => !!(v && v.n >= 4)},
  "q-work6": {"type": "choice", "title": "확인 문제 · 중력이 한 일과 운동 에너지", "guide": "질량이 2 kg인 물체가 정지해 있다가 5 m 자유 낙하 했다. 이때 물체의 운동 에너지는? (단, 공기 저항은 무시한다.)", "choices": ["① 10 J", "② 49 J", "③ 98 J", "④ 196 J"], "a": 2},
  "q-ratio6": {"type": "choice", "title": "확인 문제 · 질량·속력과 운동 에너지", "guide": "질량 m, 속력 v인 물체의 운동 에너지가 E이다. 질량이 2m, 속력이 2v인 물체의 운동 에너지는?", "choices": ["① 2E", "② 4E", "③ 6E", "④ 8E"], "a": 3},
  "q-fall6": {"type": "choice", "title": "확인 문제 · 낙하 거리와 운동 에너지", "guide": "공이 정지해 있다가 자유 낙하 한다. 4.9 m 낙하했을 때와 19.6 m 낙하했을 때의 운동 에너지의 비는?", "choices": ["① 1 : 1", "② 1 : 2", "③ 1 : 4", "④ 1 : 16"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 중력이 한 일이 운동 에너지로 전환돼요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 속력이 2배면 운동 에너지도 2배인 줄 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 떨어지는 동안 위치 에너지는 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
