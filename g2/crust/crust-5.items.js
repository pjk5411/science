// 지권의 변화 5차시 「변성암과 쓰임」에서 학생 기기로 보내는 활동과 정답 (g2/crust/tools/build_crust.py 가 g2/crust/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'crust-5';
export const LESSON_TITLE = '지권의 변화 5차시 · 변성암과 암석의 쓰임';

const OX = [{"t": "변성암은 암석이 녹았다가 다시 굳어 만들어진다.", "a": false}, {"t": "한쪽에서 세게 누르면 광물이 누른 방향에 수직으로 늘어설 수 있다.", "a": true}, {"t": "줄무늬가 없는 변성암도 있다.", "a": true}, {"t": "암석과 광물은 써도 써도 끝없이 생기는 자원이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-crust5': {"type": "predict", "title": "예상하기 · 눌리고 데워지면 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "점토 속 둥근 알갱이를 위에서 꾹 누르면?", "options": ["위아래로 길어진다", "옆으로 납작해진다", "그대로이다"], "a": ["옆으로 납작해진다"]}, {"k": "B", "t": "암석이 새 암석으로 바뀌려면 꼭 녹아야 할까?", "options": ["녹아야 한다", "녹지 않아도 된다"], "a": ["녹지 않아도 된다"]}, {"k": "C", "t": "석회암이 땅속에서 열을 받아 변한 암석은?", "options": ["규암", "대리암", "편마암"], "a": ["대리암"]}, {"k": "D", "t": "유리컵의 원료가 되는 광물은?", "options": ["흑연", "석영", "방해석"], "a": ["석영"]}]},
  "sim-press": {"type": "sim-cr-press", "title": "실험 · 색점토 누르기", "guide": "누름판을 끌어 색점토를 눌러요. 위아래와 양옆, 두 방향에서 눌러 알갱이 모양을 비교해요.", "target": {"text": "한 방향 이상에서 꾹 눌러 알갱이가 납작해지게 하기"}, "ok": v => !!(v && v.n >= 1)},
  "sim-deep": {"type": "sim-cr-deep2", "title": "실험 · 땅속 깊이 보내기", "guide": "암석을 끌어 땅속에 놓고 오랜 시간이 지나길 기다려요. 깊이를 바꿔 어떻게 변하는지 비교해요.", "target": {"text": "암석 두 가지 이상을 변하게 하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-sort": {"type": "sim-cr-sort3", "title": "실험 · 암석 여섯 개 나누기", "guide": "돋보기와 묽은 염산으로 살펴본 뒤, 암석을 화성암·퇴적암·변성암 상자에 끌어 넣어요.", "target": {"text": "암석 여섯 개를 모두 알맞은 상자에 넣기"}, "ok": v => !!(v && v.n >= 6)},
  "sim-use": {"type": "sim-cr-use", "title": "실험 · 물건의 재료", "guide": "재료를 끌어 알맞은 물건에 놓아요.", "target": {"text": "물건 여섯 개에 알맞은 재료 놓기"}, "ok": v => !!(v && v.n >= 6)},
  "q-foli": {"type": "choice", "title": "확인 문제 · 광물의 방향", "guide": "암석이 위아래에서 강하게 눌리면서 열을 받았다. 광물은 어떻게 배열되기 쉬울까?", "choices": ["① 위아래(세로) 방향으로 늘어선다", "② 누른 방향에 수직인 가로 방향으로 늘어선다", "③ 모두 녹아서 방향이 없어진다", "④ 둥근 모양 그대로 남는다"], "a": 1},
  "q-pair": {"type": "choice", "title": "확인 문제 · 원래 암석", "guide": "원래 암석과 변성암을 바르게 짝지은 것은?", "choices": ["① 사암 → 대리암", "② 석회암 → 규암", "③ 이암 → 편암 → 편마암", "④ 화강암 → 규암"], "a": 2},
  "q-class": {"type": "choice", "title": "확인 문제 · 암석 분류", "guide": "표면이 울퉁불퉁하고 자갈이 많이 박힌 암석이 있다. 줄무늬는 없다. 이 암석은?", "choices": ["① 화성암", "② 퇴적암", "③ 변성암", "④ 마그마"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 암석은 녹지 않아도 변할 수 있다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 대리암에도 염산 거품이 난다는 것이 새로웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 변성암이 더 깊이 내려가면 어떻게 될까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
