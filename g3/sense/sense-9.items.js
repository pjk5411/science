// 자극과 반응 9차시 「호르몬」에서 학생 기기로 보내는 활동과 정답 (g3/sense/tools/build_sense.py 가 g3/sense/src/lesson9.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261229a1';

export const LESSON_ID = 'sense-9';
export const LESSON_TITLE = '자극과 반응 9차시 · 호르몬';

const OX = [{"t": "호르몬은 작용할 세포가 있는 곳으로만 이동한다.", "a": false}, {"t": "호르몬은 신경보다 신호를 빠르게 전달한다.", "a": false}, {"t": "호르몬은 적은 양으로도 몸의 기능을 조절한다.", "a": true}, {"t": "인슐린이 제대로 작용하지 않으면 병에 걸릴 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-sense9': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "몸의 한 곳에서 분비된 호르몬은 어떻게 이동할까?", "options": ["작용할 곳으로만 바로 간다", "온몸으로 퍼져 간다"], "a": ["온몸으로 퍼져 간다"]}, {"k": "B", "t": "호르몬은 닿는 세포 가운데 어느 세포에 작용할까?", "options": ["닿는 모든 세포", "정해진 세포"], "a": ["정해진 세포"]}, {"k": "C", "t": "신호가 더 빨리 전달되는 것은?", "options": ["신경", "호르몬"], "a": ["신경"]}]},
  "sim-flow": {"type": "sim-se-flow", "title": "탐구 · 호르몬은 어디까지 갈까?", "guide": "호르몬을 분비하고, 돋보기를 혈관 세 곳과 세포 세 개에 대 봐요.", "target": {"text": "다섯 곳 넘게 확인하기"}, "ok": v => !!(v && v.n >= 5)},
  "sim-effect": {"type": "sim-se-effect", "title": "탐구 · 호르몬이 분비되면", "guide": "내분비샘을 누르고 호르몬을 분비시켜요.", "target": {"text": "호르몬 네 가지"}, "ok": v => !!(v && v.n >= 4)},
  "sim-signal": {"type": "sim-se-signal", "title": "탐구 · 두 가지 신호", "guide": "신경과 호르몬으로 신호를 보내고 비교해요.", "target": {"text": "두 가지 모두 끝까지"}, "ok": v => !!(v && v.n >= 2)},
  "q-way": {"type": "choice", "title": "확인 문제 · 호르몬이 작용하는 과정", "guide": "호르몬이 작용하는 과정으로 옳은 것은?", "choices": ["① 내분비샘에서 분비 → 뉴런을 따라 이동 → 표적세포에 작용", "② 내분비샘에서 분비 → 혈액을 따라 이동 → 표적세포에 작용", "③ 내분비샘에서 분비 → 분비관을 따라 이동 → 표적세포에 작용", "④ 내분비샘에서 분비 → 혈액을 따라 이동 → 닿는 모든 세포에 작용"], "a": 1},
  "q-comp": {"type": "choice", "title": "확인 문제 · 신경과 비교", "guide": "신경과 비교한 호르몬 작용의 특징으로 옳은 것은?", "choices": ["① 신호가 빠르게 전달되고 효과가 곧 사라진다.", "② 느리지만 작용 범위가 넓고 효과가 오래 지속된다.", "③ 뉴런이 연결된 곳에만 신호를 전달한다.", "④ 느리고 작용 범위가 좁으며 효과가 곧 사라진다."], "a": 1},
  "q-case": {"type": "choice", "title": "확인 문제 · 호르몬의 기능", "guide": "밥을 먹은 뒤 혈당량이 높아지면, 이자에서 분비되어 혈당량을 낮추는 호르몬은?", "choices": ["① 성장호르몬", "② 타이록신", "③ 인슐린", "④ 글루카곤"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 호르몬은 혈액을 따라 온몸으로 가요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 인슐린과 글루카곤이 반대로 일해요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 호르몬은 언제 분비량이 늘어날까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
