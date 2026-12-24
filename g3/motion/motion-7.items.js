// 운동과 에너지 7차시 「올라가고 내려오는 물체」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225h1';

export const LESSON_ID = 'motion-7';
export const LESSON_TITLE = '운동과 에너지 7차시 · 올라가고 내려오는 물체의 에너지';

const OX = [{"t": "위로 던져 올린 공이 올라가는 동안 위치 에너지는 증가한다.", "a": true}, {"t": "위로 던져 올린 공은 가장 높은 곳에서 힘을 받지 않는다.", "a": false}, {"t": "공기 저항이 없으면 자유 낙하 하는 공의 위치 에너지와 운동 에너지의 합은 일정하다.", "a": true}, {"t": "마찰이 있어도 위치 에너지와 운동 에너지의 합은 항상 일정하다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-mv7': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "위로 던져 올린 공이 올라가는 동안 운동 에너지는?", "options": ["증가한다", "감소한다", "변하지 않는다"], "a": ["감소한다"]}, {"k": "B", "t": "자유 낙하 하는 공의 위치 에너지와 운동 에너지의 합은? (공기 저항 무시)", "options": ["증가한다", "감소한다", "일정하다"], "a": ["일정하다"]}, {"k": "C", "t": "위로 던져 올린 공이 가장 높은 곳에 있을 때 공에 작용하는 힘은?", "options": ["없다", "위쪽 힘", "중력"], "a": ["중력"]}]},
  "sim-mv-toss": {"type": "sim-mv-toss", "title": "탐구 · 던져 올린 공의 두 에너지", "guide": "공을 끌어 올렸다가 내리며 세 순간 넘게 [기록하기]를 눌러요.", "target": {"text": "세 순간 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-mv-fall": {"type": "sim-mv-fall", "title": "탐구 · 자유 낙하 하는 쇠구슬의 에너지", "guide": "A를 끌어 놓고 [쇠구슬 놓기]를 눌러요. A의 높이를 바꿔 세 번 넘게 해요.", "target": {"text": "세 높이 재기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-mv-coaster": {"type": "sim-mv-coaster", "title": "탐구 · 마찰이 없을 때와 있을 때", "guide": "수레를 끌어 높이를 정하고 [수레 놓기]를 눌러요. 마찰 없음과 있음을 비교해요.", "target": {"text": "세 가지 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-up7": {"type": "choice", "title": "확인 문제 · 올라갈 때의 에너지", "guide": "위로 던져 올린 공이 올라가는 동안에 대한 설명으로 옳은 것은? (단, 공기 저항은 무시한다.)", "choices": ["① 위치 에너지가 운동 에너지로 전환된다.", "② 운동 에너지가 위치 에너지로 전환된다.", "③ 역학적 에너지가 증가한다.", "④ 위치 에너지와 운동 에너지가 모두 증가한다."], "a": 1},
  "q-sum7": {"type": "choice", "title": "확인 문제 · 운동 에너지 구하기", "guide": "가만히 놓은 물체의 처음 위치 에너지가 200 J이다. 자유 낙하 하여 위치 에너지가 60 J인 곳을 지날 때 운동 에너지는? (단, 공기 저항은 무시한다.)", "choices": ["① 60 J", "② 140 J", "③ 200 J", "④ 260 J"], "a": 1},
  "q-height7": {"type": "choice", "title": "확인 문제 · 높이 예측하기", "guide": "바닥에서 8 m 높이에 있던 공을 가만히 놓았다. 운동 에너지가 위치 에너지의 3배가 되는 곳의 높이는? (단, 공기 저항은 무시하고, 기준면은 바닥이다.)", "choices": ["① 2 m", "② 4 m", "③ 5 m", "④ 6 m"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 위치 에너지와 운동 에너지는 서로 전환돼요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 가장 높은 곳에서는 힘이 없는 줄 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 어디까지 올라갈지 미리 알 수 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
