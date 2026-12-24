// 자극과 반응 8차시 「여러 가지 반응」에서 학생 기기로 보내는 활동과 정답 (g3/sense/tools/build_sense.py 가 g3/sense/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261228a1';

export const LESSON_ID = 'sense-8';
export const LESSON_TITLE = '자극과 반응 8차시 · 여러 가지 반응';

const OX = [{"t": "자신도 모르게 손을 떼는 반응이 일어날 때, 자극은 뇌로 전달되지 않는다.", "a": false}, {"t": "무릎뼈 아래를 치면 다리가 들리는 반응은 대뇌의 판단을 거치지 않는다.", "a": true}, {"t": "우리 몸의 모든 반응은 대뇌가 명령해야 일어난다.", "a": false}, {"t": "날아오는 공을 보고 방망이를 휘두르는 것은 대뇌의 판단을 거친 반응이다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-sense8': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "무릎에 고무망치를 대거나 칠 때, 다리가 더 빨리 올라오는 것은?", "options": ["닿는 것을 느끼고 들 때", "무릎뼈 아래를 칠 때"], "a": ["무릎뼈 아래를 칠 때"]}, {"k": "B", "t": "뜨거운 것에서 자신도 모르게 손을 뗄 때, 명령을 내리는 곳은?", "options": ["대뇌", "척수"], "a": ["척수"]}, {"k": "C", "t": "이때 ‘뜨겁다’는 것을 느낄 수 있을까?", "options": ["느낄 수 있다", "느낄 수 없다"], "a": ["느낄 수 있다"]}]},
  "sim-knee": {"type": "sim-se-knee", "title": "탐구 · 다리가 올라올 때까지", "guide": "고무망치를 (가)와 (나)에 대고 걸린 시간을 비교해요.", "target": {"text": "(가)와 (나)를 세 번씩"}, "ok": v => !!(v && v.n >= 6)},
  "sim-way": {"type": "sim-se-way", "title": "탐구 · 신호의 길 만들기", "guide": "반응을 고르고 노란 신호를 차례로 끌어요.", "target": {"text": "세 가지 반응의 길"}, "ok": v => !!(v && v.n >= 3)},
  "sim-react": {"type": "sim-se-react", "title": "탐구 · 반응 카드 나누기", "guide": "카드를 알맞은 상자에 끌어 넣어요.", "target": {"text": "카드 8장 나누기"}, "ok": v => !!(v && v.n >= 8)},
  "q-kind": {"type": "choice", "title": "확인 문제 · 두 반응의 구별", "guide": "다음 중 무조건반사는?", "choices": ["① 친구가 부르는 소리를 듣고 뒤를 돌아본다.", "② 팔에 앉은 모기를 보고 손으로 쫓는다.", "③ 밝은 빛을 보자 동공이 작아진다.", "④ 신호등의 초록불을 보고 길을 건넌다."], "a": 2},
  "q-way": {"type": "choice", "title": "확인 문제 · 반응 경로", "guide": "뜨거운 것에 닿아 자신도 모르게 손을 뗄 때, 반응이 일어나는 경로는?", "choices": ["① 감각기관 → 감각신경 → 대뇌 → 운동신경 → 근육", "② 감각기관 → 감각신경 → 척수 → 운동신경 → 근육", "③ 감각기관 → 운동신경 → 척수 → 감각신경 → 근육", "④ 감각기관 → 감각신경 → 척수 → 대뇌 → 척수 → 운동신경 → 근육"], "a": 1},
  "q-why": {"type": "choice", "title": "확인 문제 · 반응 속도", "guide": "무릎반사가 닿는 것을 느끼고 다리를 드는 반응보다 빠른 까닭은?", "choices": ["① 신호가 신경을 지나지 않기 때문이다.", "② 대뇌의 판단을 거치지 않아 경로가 짧기 때문이다.", "③ 자극이 대뇌로 전혀 전달되지 않기 때문이다.", "④ 근육이 스스로 판단하기 때문이다."], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 무릎반사는 대뇌의 판단을 거치지 않아 빨라요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 뜨거울 때도 자극이 대뇌로 간다는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 연습하면 의식적 반응도 빨라질까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
