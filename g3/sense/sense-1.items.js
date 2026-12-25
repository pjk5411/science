// 자극과 반응 1차시 「눈과 보는 과정」에서 학생 기기로 보내는 활동과 정답 (g3/sense/tools/build_sense.py 가 g3/sense/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'sense-1';
export const LESSON_TITLE = '자극과 반응 1차시 · 눈과 보는 과정';

const OX = [{"t": "눈은 빛을 자극으로 받아들인다.", "a": true}, {"t": "눈에서 빛이 나가 물체에 닿기 때문에 물체가 보인다.", "a": false}, {"t": "눈에 들어온 빛이 그대로 뇌까지 가서 물체가 보인다.", "a": false}, {"t": "눈 안에 물체의 상이 맺히기만 하면, 어디에 맺혀도 보인다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-sense1': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "눈을 뜨고 있는데, 눈앞의 그림이 안 보일 수 있을까?", "options": ["그럴 수 있다", "그럴 수 없다"], "a": ["그럴 수 있다"]}, {"k": "B", "t": "눈 안에 맺히는 물체의 모습(상)은?", "options": ["바로 선 모습", "거꾸로 선 모습"], "a": ["거꾸로 선 모습"]}, {"k": "C", "t": "‘보인다’고 알아차리는 곳은?", "options": ["눈", "뇌"], "a": ["뇌"]}]},
  "sim-blind": {"type": "sim-se-blind", "title": "탐구 · 사라지는 고양이", "guide": "오른쪽 눈을 가리고 왼쪽 눈으로 숫자를 차례대로 보며 기록해요.", "target": {"text": "네 개 넘는 숫자에서 기록하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-path": {"type": "sim-se-path", "title": "탐구 · 빛의 길", "guide": "전등을 켜고 고양이와 가리개를 끌어요.", "target": {"text": "세 가지 넘는 경우 확인하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-spot": {"type": "sim-se-spot", "title": "탐구 · 상이 맺히는 곳", "guide": "고양이를 옆으로 끌어 여러 곳에 놓아요.", "target": {"text": "세 곳 넘게 확인하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-path": {"type": "choice", "title": "확인 문제 · 보는 과정", "guide": "물체를 보는 과정을 순서대로 옳게 나타낸 것은?", "choices": ["① 빛 → 수정체 → 각막 → 시각세포 → 시각신경 → 뇌", "② 빛 → 각막 → 수정체 → 망막의 시각세포 → 시각신경 → 뇌", "③ 빛 → 각막 → 수정체 → 시각신경 → 시각세포 → 뇌", "④ 뇌 → 시각신경 → 시각세포 → 수정체 → 각막"], "a": 1},
  "q-spot": {"type": "choice", "title": "확인 문제 · 사라진 고양이", "guide": "왼쪽 눈으로 숫자를 보다가 고양이가 안 보였어요. 까닭은?", "choices": ["① 고양이에서 온 빛이 눈에 들어오지 않아서", "② 고양이의 상이 황반에 맺혀서", "③ 고양이의 상이 맹점에 맺혀서", "④ 고양이의 상이 바로 선 모습이라서"], "a": 2},
  "q-nerve": {"type": "choice", "title": "확인 문제 · 전달 경로 추론", "guide": "빛이 망막까지 잘 닿는 눈에서 시각신경이 끊어지면?", "choices": ["① 눈에서 느끼므로 잘 보인다", "② 상은 맺히지만 뇌로 전달되지 않아 보이지 않는다", "③ 빛이 직접 뇌로 가서 보인다", "④ 거꾸로 선 모습으로만 보인다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 맹점에는 시각세포가 없어서 상이 맺혀도 안 보인다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 눈이 본다고 생각했는데 뇌가 알아차리는 것이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 어두운 곳에 가면 눈은 어떻게 달라질까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
