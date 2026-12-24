// 운동과 에너지 5차시 「높은 곳의 물체와 에너지」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225g1';

export const LESSON_ID = 'motion-5';
export const LESSON_TITLE = '운동과 에너지 5차시 · 높은 곳의 물체와 에너지';

const OX = [{"t": "물체를 일정한 속력으로 들어 올리는 힘의 크기는 물체에 작용하는 중력의 크기와 같다.", "a": true}, {"t": "책상 위의 책이 높이 때문에 가지는 에너지의 값은 높이를 어디서부터 재어도 같다.", "a": false}, {"t": "높이가 같으면 질량이 2배인 물체를 들어 올리는 데 한 일의 양도 2배이다.", "a": true}, {"t": "높이를 잴 때 0 m로 삼는 곳은 항상 땅바닥이어야 한다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-mv5': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "같은 상자를 2 m 들어 올릴 때 한 일은 1 m 들어 올릴 때의 몇 배일까?", "options": ["1배", "2배", "4배"], "a": ["2배"]}, {"k": "B", "t": "같은 높이까지 들어 올릴 때, 질량이 2배인 상자에 한 일은 몇 배일까?", "options": ["1배", "2배", "4배"], "a": ["2배"]}, {"k": "C", "t": "책상 위에 놓인 책이 높이 때문에 가지는 에너지의 값은 하나로 정해져 있을까?", "options": ["정해져 있다", "높이를 재는 곳에 따라 다르다"], "a": ["재는 곳에 따라"]}]},
  "sim-mv-lift": {"type": "sim-mv-lift", "title": "탐구 · 들어 올리며 한 일 구하기", "guide": "물건을 저울에 올려 질량을 재고, 힘 센서에 걸어 위로 끈 뒤 [기록하기]를 눌러요. 세 번 넘게 해요.", "target": {"text": "세 가지 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-mv-stake": {"type": "sim-mv-stake", "title": "탐구 · 추의 질량과 높이 바꾸기", "guide": "추를 위로 끌고 [추 놓기]를 눌러요. 질량과 높이를 바꿔 네 번 넘게 해요.", "target": {"text": "네 가지 기록하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-mv-ref": {"type": "sim-mv-ref", "title": "탐구 · 0 m를 옮기면?", "guide": "책과 0 m 손잡이를 끌어 옮기고 [기록하기]를 눌러요. 세 번 넘게 해요.", "target": {"text": "세 가지 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-work5": {"type": "choice", "title": "확인 문제 · 중력에 대해서 한 일", "guide": "질량이 3 kg인 상자를 일정한 속력으로 2 m 들어 올렸다. 중력에 대해서 한 일의 양은?", "choices": ["① 6 J", "② 29.4 J", "③ 58.8 J", "④ 0 J"], "a": 2},
  "q-ratio5": {"type": "choice", "title": "확인 문제 · 질량·높이와 위치 에너지", "guide": "기준면에서 높이 h인 곳에 있는 질량 m인 물체의 위치 에너지가 E이다. 질량 2m인 물체가 높이 3h인 곳에 있을 때의 위치 에너지는?", "choices": ["① 2E", "② 3E", "③ 5E", "④ 6E"], "a": 3},
  "q-ref5": {"type": "choice", "title": "확인 문제 · 기준면과 위치 에너지", "guide": "높이가 0.8 m인 책상 위에 질량 1 kg인 책이 놓여 있다. 옳은 것은?", "choices": ["① 책상 면을 기준면으로 하면 0 J이다", "② 바닥을 기준면으로 하면 0 J이다", "③ 기준면과 관계없이 0.8 J이다", "④ 기준면은 항상 바닥이어야 한다"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 들어 올리며 한 일이 위치 에너지로 전환돼요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 위치 에너지는 항상 바닥에서부터 재는 줄 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 떨어지는 동안 위치 에너지는 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
