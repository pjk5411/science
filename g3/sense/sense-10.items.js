// 자극과 반응 10차시 「일정하게 유지되는 몸」에서 학생 기기로 보내는 활동과 정답 (g3/sense/tools/build_sense.py 가 g3/sense/src/lesson10.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'sense-10';
export const LESSON_TITLE = '자극과 반응 10차시 · 일정하게 유지되는 몸';

const OX = [{"t": "더운 날에는 체온이 바깥 기온만큼 올라간다.", "a": false}, {"t": "이자는 혈당량이 낮아져도 인슐린 분비를 늘린다.", "a": false}, {"t": "추울 때 몸이 떨리면 열이 발생한다.", "a": true}, {"t": "체온 조절에는 신경계와 호르몬이 함께 관여한다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-sense10': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "밥을 먹어 늘어난 혈액 속 포도당은?", "options": ["계속 늘어난 채로 있다", "다시 줄어든다"], "a": ["다시 줄어든다"]}, {"k": "B", "t": "더울 때 피부 근처의 혈관은?", "options": ["넓어진다", "좁아진다"], "a": ["넓어진다"]}, {"k": "C", "t": "추울 때 근육이 떨리면?", "options": ["열이 더 발생한다", "열이 덜 발생한다"], "a": ["열이 더 발생한다"]}]},
  "sim-sugar": {"type": "sim-se-sugar", "title": "탐구 · 혈당량이 달라지면", "guide": "밥 먹기와 오래 걷기 카드를 사람에게 끌어다 놓아요.", "target": {"text": "두 가지 모두 해 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-temp": {"type": "sim-se-temp", "title": "탐구 · 더울 때와 추울 때", "guide": "위의 동그라미를 끌어 주위를 바꾸고 [지금 모습 기록]을 눌러요.", "target": {"text": "두 곳 넘게 기록하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-loop": {"type": "sim-se-loop", "title": "탐구 · 체온 조절 과정 완성하기", "guide": "카드를 끌어 두 과정을 완성해요.", "target": {"text": "카드 일곱 장 놓기"}, "ok": v => !!(v && v.n >= 7)},
  "q-sugar": {"type": "choice", "title": "확인 문제 · 혈당량 조절", "guide": "식사를 하여 혈당량이 높아졌을 때 일어나는 일로 옳은 것은?", "choices": ["① 이자에서 인슐린 분비 → 간에서 글라이코젠을 분해", "② 이자에서 인슐린 분비 → 간에 저장하고 세포가 흡수", "③ 이자에서 글루카곤 분비 → 간에 저장하고 세포가 흡수", "④ 갑상샘에서 타이록신 분비 → 간에서 포도당을 내보냄"], "a": 1},
  "q-temp": {"type": "choice", "title": "확인 문제 · 체온 조절", "guide": "추위로 체온이 낮아졌을 때 일어나는 일로 옳은 것은?", "choices": ["① 피부 혈관이 확장된다.", "② 땀 분비량이 늘어난다.", "③ 피부 혈관이 수축하고 근육이 떨린다.", "④ 타이록신 분비가 줄어 세포호흡이 억제된다."], "a": 2},
  "q-how": {"type": "choice", "title": "확인 문제 · 조절하는 것", "guide": "몸의 상태를 일정하게 유지하는 것에 대한 설명으로 옳은 것은?", "choices": ["① 신경계의 작용으로만 유지된다.", "② 호르몬의 작용으로만 유지된다.", "③ 대뇌로 마음먹어야만 조절된다.", "④ 신경계와 호르몬이 함께 조절한다."], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 더우면 피부 혈관이 넓어지고 땀이 나요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 인슐린과 글루카곤이 언제 나오는지 헷갈려요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 열이 날 때는 왜 춥게 느껴질까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
