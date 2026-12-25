// 별과 우주 3차시 「별의 밝기 등급」에서 학생 기기로 보내는 활동과 정답 (g2/star/tools/build_star.py 가 g2/star/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'star-3';
export const LESSON_TITLE = '별과 우주 3차시 · 겉보기 등급과 절대 등급';

const OX = [{"t": "별의 등급은 숫자가 클수록 밝은 별이다.", "a": false}, {"t": "1등급 별은 6등급 별보다 약 100배 밝다.", "a": true}, {"t": "눈에 더 밝게 보이는 별이 실제로도 항상 더 밝은 별이다.", "a": false}, {"t": "별의 등급에는 0보다 작은 값도 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-star3': {"type": "predict", "title": "예상하기 · 어떻게 정했을까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "더 밝은 별에 붙인 등급 숫자는?", "options": ["더 큰 숫자", "더 작은 숫자"], "a": ["더 작은 숫자"]}, {"k": "B", "t": "1등급 별은 6등급 별보다 약 몇 배 밝을까?", "options": ["5배", "100배"], "a": ["100배"]}, {"k": "C", "t": "눈에 더 밝게 보이면 실제로도 더 밝은 별일까?", "options": ["언제나 그렇다", "아닐 수도 있다"], "a": ["아닐 수도 있다"]}]},
  "sim-ladder": {"type": "sim-sr-ladder", "title": "탐구 · 등급 눈금", "guide": "별을 끌어 등급을 정하고 [빛 모으기]를 눌러요.", "target": {"text": "등급 세 가지 넘게"}, "ok": v => !!(v && v.n >= 3)},
  "sim-shift": {"type": "sim-sr-shift", "title": "탐구 · 10 pc에 세워 보기", "guide": "별을 지금 자리와 10 pc 자리에서 [밝기 재기] 해요.", "target": {"text": "별 세 개 넘게 두 자리에서"}, "ok": v => !!(v && v.n >= 3)},
  "sim-zone": {"type": "sim-sr-zone", "title": "탐구 · 별은 어디에?", "guide": "별 카드를 거리에 끌어 놓고 [확인하기]를 눌러요.", "target": {"text": "별 네 개 모두"}, "ok": v => !!(v && v.n >= 4)},
  "q-ratio": {"type": "choice", "title": "확인 문제 · 등급 차이와 밝기", "guide": "2등급 별은 4등급 별보다 약 몇 배 밝을까?", "choices": ["① 2배", "② 5배", "③ 약 6.3배", "④ 약 40배"], "a": 2},
  "q-two": {"type": "choice", "title": "확인 문제 · 두 별 비교하기", "guide": "별 가는 겉보기 1등급, 절대 −4등급이고 별 나는 겉보기 1등급, 절대 5등급이다. 옳은 것은?", "choices": ["① 눈에 가가 나보다 밝게 보인다", "② 나가 실제로 더 밝은 별이다", "③ 가가 실제로 더 밝고, 더 멀리 있다", "④ 두 별까지의 거리는 같다"], "a": 2},
  "q-dist": {"type": "choice", "title": "확인 문제 · 거리 비교", "guide": "겉보기 등급과 절대 등급이 다음과 같은 별 가운데, 10 pc보다 멀리 있는 별은?", "choices": ["① 겉보기 −1.5, 절대 1.4", "② 겉보기 1.1, 절대 1.1", "③ 겉보기 2.0, 절대 −3.6", "④ 겉보기 0.0, 절대 0.6"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 등급 숫자가 작을수록 밝은 별이에요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 눈에 밝으면 실제로도 밝은 줄 알았는데 거리를 생각해야 했어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 별의 색은 왜 다를까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
