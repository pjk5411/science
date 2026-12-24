// 운동과 에너지 8차시 「운동 예측하기」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225i1';

export const LESSON_ID = 'motion-8';
export const LESSON_TITLE = '운동과 에너지 8차시 · 물체의 운동 예측하기';

const OX = [{"t": "공기 저항이나 마찰이 없어도 줄에 매단 추는 처음 놓은 곳보다 더 높이 올라갈 수 있다.", "a": false}, {"t": "줄에 매단 추는 가장 낮은 곳을 지날 때 속력이 가장 빠르다.", "a": true}, {"t": "공기 저항이 없을 때, 같은 속력으로 던져 올린 공은 질량이 클수록 더 높이 올라간다.", "a": false}, {"t": "공기 저항이 없으면 공을 놓는 높이를 알 때 바닥에 닿기 직전의 속력을 예측할 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-mv8': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "줄에 매단 추를 A에서 놓으면 반대편에서 어디까지 올라갈까? (저항 무시)", "options": ["A보다 낮게", "A와 같은 높이", "A보다 높게"], "a": ["A와 같은 높이"]}, {"k": "B", "t": "왔다 갔다 하는 추의 속력이 가장 빠른 곳은?", "options": ["A", "가장 낮은 곳", "반대편 끝"], "a": ["가장 낮은 곳"]}, {"k": "C", "t": "질량이 2배인 공을 같은 속력으로 던져 올리면 가장 높은 곳의 높이는?", "options": ["더 낮다", "같다", "더 높다"], "a": ["같다"]}]},
  "sim-mv-pend": {"type": "sim-mv-pend", "title": "탐구 · 줄에 매단 추는 어디까지", "guide": "추를 끌어 A를 정하고 반대편 깃발로 예측한 뒤 [추 놓기]를 눌러요. 세 번 넘게 해요.", "target": {"text": "세 가지 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-mv-fire": {"type": "sim-mv-fire", "title": "탐구 · 폭죽이 올라가는 높이", "guide": "처음 속력 손잡이를 끌고 깃발로 예측한 뒤 [쏘아 올리기]를 눌러요. 세 번 넘게 해요.", "target": {"text": "세 가지 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-pend8": {"type": "choice", "title": "확인 문제 · 추의 운동", "guide": "줄에 매단 추가 A에서 출발해 가장 낮은 O를 지나 반대편 B까지 운동한다. 옳은 것은? (단, 공기 저항과 마찰은 무시한다.)", "choices": ["① O에서 위치 에너지가 가장 크다.", "② O에서 속력이 가장 빠르다.", "③ B는 A보다 높다.", "④ B에서 운동 에너지가 가장 크다."], "a": 1},
  "q-half8": {"type": "choice", "title": "확인 문제 · 속력이 절반인 높이", "guide": "20 m 높이에서 가만히 놓은 공의 속력이 바닥에 닿기 직전의 절반이 되는 곳의 높이는? (단, 공기 저항은 무시하고, 기준면은 바닥이다.)", "choices": ["① 5 m", "② 10 m", "③ 15 m", "④ 18 m"], "a": 2},
  "q-up8": {"type": "choice", "title": "확인 문제 · 최고 높이 예측", "guide": "어떤 속력으로 위로 던진 공이 2 m까지 올라갔다. 3배의 속력으로 던지면 몇 m까지 올라갈까? (단, 공기 저항은 무시한다.)", "choices": ["① 6 m", "② 12 m", "③ 18 m", "④ 24 m"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 처음 높이를 알면 속력을 예측할 수 있어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 질량이 크면 더 높이 올라가는 줄 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 진짜 폭죽은 공기 저항이 있으면 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
