// 동물과 에너지 6차시 「돌아오는 두 갈래 길」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224n1';

export const LESSON_ID = 'animal-6';
export const LESSON_TITLE = '동물과 에너지 6차시 · 돌아오는 두 갈래 길';

const OX = [{"t": "심장에서 나간 혈액은 몸에서 모두 쓰여 없어진다.", "a": false}, {"t": "폐를 지난 혈액은 곧바로 온몸으로 가지 않고 심장으로 돌아온다.", "a": true}, {"t": "동맥이라는 이름의 혈관에는 늘 산소가 많은 혈액만 흐른다.", "a": false}, {"t": "온몸의 모세혈관을 지나면 혈액 속 산소가 줄어든다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal6': {"type": "predict", "title": "예상하기 · 먼저 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "좌심실을 떠난 혈액이 좌심실로 다시 오기까지 심장을 몇 번 거칠까?", "options": ["한 번", "두 번"], "a": ["두 번"]}, {"k": "B", "t": "폐동맥에 흐르는 혈액은?", "options": ["산소가 많은 혈액", "산소가 적은 혈액"], "a": ["산소가 적은 혈액"]}, {"k": "C", "t": "온몸의 모세혈관을 지난 혈액의 산소는?", "options": ["늘어난다", "줄어든다"], "a": ["줄어든다"]}]},
  "sim-an-loop": {"type": "sim-an-loop", "title": "탐구 · 적혈구의 한 바퀴", "guide": "적혈구를 흰 점을 따라 끌어, 좌심실로 돌아올 때까지 가 보세요.", "target": {"text": "한 바퀴 돌아 좌심실로 오기"}, "ok": v => !!(v && v.n >= 10)},
  "sim-an-probe": {"type": "sim-an-probe", "title": "탐구 · 네 혈관의 산소", "guide": "산소 센서를 끌어 네 혈관에 하나씩 대 보세요.", "target": {"text": "네 혈관 모두 재기"}, "ok": v => !!(v && v.n >= 4)},
  "q-path": {"type": "choice", "title": "확인 문제 · 온몸을 다녀오는 길", "guide": "온몸순환의 차례로 옳은 것은?", "choices": ["① 우심실 → 폐동맥 → 폐의 모세혈관 → 폐정맥 → 좌심방", "② 좌심실 → 대동맥 → 온몸의 모세혈관 → 대정맥 → 우심방", "③ 우심방 → 대정맥 → 온몸의 모세혈관 → 대동맥 → 좌심실", "④ 좌심실 → 폐동맥 → 온몸의 모세혈관 → 폐정맥 → 우심방"], "a": 1},
  "q-lung": {"type": "choice", "title": "확인 문제 · 폐동맥과 폐정맥", "guide": "폐정맥의 혈액이 폐동맥의 혈액보다 산소가 많은 까닭은?", "choices": ["① 정맥에는 늘 산소가 많은 혈액이 흐르므로", "② 심장이 혈액 속에 산소를 만들어 넣으므로", "③ 폐의 모세혈관을 지나며 산소를 받았으므로", "④ 온몸의 세포에서 산소를 받아 왔으므로"], "a": 2},
  "q-blood": {"type": "choice", "title": "확인 문제 · 산소가 많은 혈액", "guide": "산소가 많은 혈액이 흐르는 혈관끼리 짝지은 것은?", "choices": ["① 대동맥, 폐동맥", "② 대정맥, 폐정맥", "③ 대정맥, 폐동맥", "④ 대동맥, 폐정맥"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 혈액은 심장을 두 번 거쳐 한 바퀴를 돈다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 폐동맥에 산소가 적은 혈액이 흐른다는 것이 뜻밖이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 공기 속 산소는 어떻게 폐에 들어올까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
