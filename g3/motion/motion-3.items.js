// 운동과 에너지 3차시 「자유 낙하 하는 물체의 운동」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225d1';

export const LESSON_ID = 'motion-3';
export const LESSON_TITLE = '운동과 에너지 3차시 · 자유 낙하 하는 물체의 운동';

const OX = [{"t": "공기를 모두 뺀 관 속에서는 깃털을 놓아도 떨어지지 않고 떠 있다.", "a": false}, {"t": "진공 중에서 가만히 놓은 물체는 속력이 일정하게 증가한다.", "a": true}, {"t": "진공 중에서는 무거운 물체가 가벼운 물체보다 먼저 바닥에 도달한다.", "a": false}, {"t": "공기 중에서 떨어지는 물체에는 아래쪽 힘만 작용한다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-mv3': {"type": "predict", "title": "예상하기 · 떨어뜨리면 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "진공 중에서 공을 가만히 놓으면 떨어지는 동안 속력은?", "options": ["점점 증가한다", "일정하다"], "a": ["점점 증가한다"]}, {"k": "B", "t": "공기를 뺀 관에서 쇠공과 깃털을 동시에 놓으면?", "options": ["동시에 도달한다", "쇠공이 먼저 도달한다"], "a": ["동시에 도달한다"]}, {"k": "C", "t": "공기를 뺀 관 속에서 깃털을 놓으면?", "options": ["떨어진다", "떠 있는다"], "a": ["떨어진다"]}]},
  "sim-mv-tube": {"type": "sim-mv-tube", "title": "탐구 · 공기를 빼고 떨어뜨리기", "guide": "손잡이로 관 속 공기의 양을 정하고 [동시에 떨어뜨리기]를 눌러요. 공기가 있을 때와 없을 때를 해 봐요.", "target": {"text": "공기 있음·진공 두 가지 해 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-mv-drop": {"type": "sim-mv-drop", "title": "탐구 · 1초마다 위치 읽기", "guide": "시간 손잡이를 1초에 맞추고, 노란 선을 공의 가운데에 맞춘 뒤 [기록하기]를 눌러요.", "target": {"text": "위치 4번 기록하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-mv-plot3": {"type": "sim-mv-plot3", "title": "탐구 · 낙하하는 공의 속력 그래프", "guide": "표를 보고 노란 점을 끌어 구간 속력을 나타낸 뒤 [확인하기]를 눌러요.", "target": {"text": "두 공의 그래프 맞히기"}, "ok": v => !!(v && v.n >= 2)},
  "q-read": {"type": "choice", "title": "확인 문제 · 속력 그래프 해석", "guide": "진공 중에서 가만히 놓은 공의 시간–속력 그래프이다. 4초 때의 속력은?", "choices": ["① 29.4 m/s", "② 39.2 m/s", "③ 44.1 m/s", "④ 9.8 m/s"], "a": 1},
  "q-mass": {"type": "choice", "title": "확인 문제 · 질량과 낙하", "guide": "진공 중에서 크기가 같은 쇠공(1 kg)과 나무공(0.1 kg)을 같은 높이에서 동시에 가만히 놓았다. 옳은 것은?", "choices": ["① 쇠공이 먼저 도달한다", "② 동시에 도달하고, 그때의 속력도 같다", "③ 동시에 도달하지만 쇠공이 더 빠르다", "④ 둘 다 떠 있다"], "a": 1},
  "q-air": {"type": "choice", "title": "확인 문제 · 공기 중의 낙하", "guide": "공기 중에서 떨어지고 있는 깃털에 작용하는 힘을 옳게 말한 것은?", "choices": ["① 중력(아래)만", "② 중력(아래) · 떨어지는 힘(아래)", "③ 중력(아래) · 공기 저항(위)", "④ 작용하는 힘이 없다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 진공 중에서는 깃털도 쇠공과 함께 떨어져요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 무거우면 더 빨리 떨어지는 줄 알았는데 공기 때문이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 아주 높은 곳에서 떨어지면 속력이 계속 증가할까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
