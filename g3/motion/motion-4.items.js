// 운동과 에너지 4차시 「물체에 한 일」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225h1';

export const LESSON_ID = 'motion-4';
export const LESSON_TITLE = '운동과 에너지 4차시 · 물체에 한 일';

const OX = [{"t": "힘을 주어도 물체가 움직이지 않으면 그 힘은 물체에 일을 하지 않는다.", "a": true}, {"t": "가방을 든 채 일정한 속력으로 옆으로 걸으면 드는 힘은 가방에 일을 한다.", "a": false}, {"t": "같은 상자를 같은 힘으로 두 배 더 멀리 밀면 한 일의 양도 두 배이다.", "a": true}, {"t": "물체에 일을 하면 물체의 에너지는 줄어든다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-mv4': {"type": "predict", "title": "예상하기 · 일을 한 것일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "집게가 인형을 들어 올릴 때, 집게의 힘은 인형에 일을 할까?", "options": ["일을 한다", "일을 하지 않는다"], "a": ["일을 한다"]}, {"k": "B", "t": "인형을 든 집게가 옆으로만 움직일 때, 드는 힘은 일을 할까?", "options": ["일을 한다", "일을 하지 않는다"], "a": ["일을 하지 않는다"]}, {"k": "C", "t": "상자를 든 채 가만히 있을 때, 드는 힘은 일을 할까?", "options": ["일을 한다", "일을 하지 않는다"], "a": ["일을 하지 않는다"]}]},
  "sim-mv-push": {"type": "sim-mv-push", "title": "탐구 · 상자를 밀어 일하기", "guide": "밀차를 잡고 오른쪽으로 끈 뒤 [기록하기]를 눌러요. 상자 수와 거리를 바꿔 세 번 넘게 해요.", "target": {"text": "세 가지 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-mv-claw": {"type": "sim-mv-claw", "title": "탐구 · 인형 뽑기 집게가 한 일", "guide": "집게를 위로, 옆으로 끌고, [10초 동안 가만히 들고 있기]도 눌러요.", "target": {"text": "위로·옆으로·들고 있기 해 보기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-mv-pile": {"type": "sim-mv-pile", "title": "탐구 · 추를 들어 올려 말뚝 박기", "guide": "추를 위로 끌고 [추 놓기]를 눌러요. 무게와 높이를 바꿔 세 번 넘게 해요.", "target": {"text": "세 가지 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-lift": {"type": "choice", "title": "확인 문제 · 일의 양 구하기", "guide": "무게가 30 N인 상자를 일정한 속력으로 2 m 들어 올렸다. 들어 올리는 힘이 상자에 한 일의 양은?", "choices": ["① 15 J", "② 32 J", "③ 60 J", "④ 0 J"], "a": 2},
  "q-zero": {"type": "choice", "title": "확인 문제 · 일을 하지 않은 경우", "guide": "밑줄 친 힘이 물체에 한 일의 양이 0인 경우는?", "choices": ["① 수레를 <u>미는 힘</u>: 수레가 앞으로 이동", "② 상자를 <u>들어 올리는 힘</u>: 상자가 위로 이동", "③ 상자를 <u>드는 힘</u>: 일정한 속력으로 수평 이동", "④ 상자를 <u>끄는 힘</u>: 상자가 끄는 방향으로 이동"], "a": 2},
  "q-moon": {"type": "choice", "title": "확인 문제 · 지구와 달에서 한 일", "guide": "같은 상자를 지구와 달에서 각각 1 m씩 일정한 속력으로 들어 올렸다. 옳은 것은?", "choices": ["① 지구에서 한 일이 더 많다", "② 달에서 한 일이 더 많다", "③ 두 곳에서 한 일이 같다", "④ 두 곳 모두 일이 0이다"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 힘의 방향으로 이동해야 일을 한 것이에요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 들고 서 있으면 힘드니까 일인 줄 알았는데 일의 양은 0이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 물체를 내려놓을 때는 일이 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
