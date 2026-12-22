// 지권의 변화 2차시 「광물의 특성」에서 학생 기기로 보내는 활동과 정답 (g2/crust/tools/build_crust.py 가 g2/crust/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261222d1';

export const LESSON_ID = 'crust-2';
export const LESSON_TITLE = '지권의 변화 2차시 · 광물의 특성';

const OX = [{"t": "같은 종류의 광물은 색이 항상 똑같다.", "a": false}, {"t": "겉색이 비슷한 광물도 가루 색(조흔색)은 다를 수 있다.", "a": true}, {"t": "다이아몬드는 가장 단단하므로 망치로 세게 쳐도 깨지지 않는다.", "a": false}, {"t": "방해석에 묽은 염산을 떨어뜨리면 거품이 생긴다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-crust2': {"type": "predict", "title": "예상하기 · 광물은 어떤 특성이 있을까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "석영은 색이 몇 가지일까?", "options": ["한 가지", "여러 가지"], "a": ["여러 가지"]}, {"k": "B", "t": "검은 광물을 긁으면 가루 색은 모두 검은색일까?", "options": ["모두 검은색", "광물마다 달라요"], "a": ["광물마다 달라요"]}, {"k": "C", "t": "석영과 방해석을 서로 긁으면 흠집이 나는 쪽은?", "options": ["석영", "방해석", "둘 다 그대로"], "a": ["방해석"]}, {"k": "D", "t": "묽은 염산을 떨어뜨리면 거품이 생기는 광물은?", "options": ["석영", "방해석", "장석"], "a": ["방해석"]}]},
  "sim-streak": {"type": "sim-cr-streak", "title": "실험 · 색과 조흔색", "guide": "광물 조각을 끌어 조흔판에 문지르며 긁어요. 겉색과 가루 색을 비교해요. 위의 단추로 색이 다른 석영도 긁어 봐요.", "target": {"text": "광물 6가지 이상의 가루 색 알아내기"}, "ok": v => !!(v && v.n >= 6)},
  "sim-scratch": {"type": "sim-cr-scratch", "title": "실험 · 굳기 비교", "guide": "석영과 방해석을 번갈아 끌어 서로 문지르고, 묻은 가루를 닦아 표면을 살펴봐요.", "target": {"text": "두 방향으로 모두 문질러 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-test": {"type": "sim-cr-test", "title": "실험 · 염산 반응과 자성", "guide": "보안경과 장갑을 착용하고 스포이트를 광물 위로 끌어 놓아요. 광물을 클립에도 대어 봐요.", "target": {"text": "다섯 광물의 염산 반응과 자성 채우기"}, "ok": v => !!(v && v.n >= 8)},
  "q-streak": {"type": "choice", "title": "확인 문제 · 검은 광물 구별", "guide": "겉색이 모두 검은 자철석, 적철석, 흑운모를 구별하기에 가장 알맞은 방법은?", "choices": ["① 겉색을 더 자세히 본다", "② 조흔판에 긁어 가루 색을 본다", "③ 덩어리의 크기를 잰다", "④ 묽은 염산을 떨어뜨린다"], "a": 1},
  "q-hard": {"type": "choice", "title": "확인 문제 · 어느 쪽이 단단할까", "guide": "광물 ㉠과 ㉡을 문지른 뒤 닦아 보니 ㉡에만 흠집이 있었어요. 알 수 있는 것은?", "choices": ["① ㉡이 ㉠보다 단단하다", "② ㉠이 ㉡보다 단단하다", "③ ㉠과 ㉡의 색이 같다", "④ ㉡에는 자성이 있다"], "a": 1},
  "q-calcite": {"type": "choice", "title": "확인 문제 · 석영과 방해석", "guide": "겉모습이 비슷한 석영과 방해석을 구별하는 방법으로 알맞은 것은?", "choices": ["① 겉색을 비교한다", "② 조흔색을 비교한다", "③ 묽은 염산을 떨어뜨려 거품을 본다", "④ 클립에 대어 본다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 석영은 색이 여러 가지여도 조흔색은 흰색이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 검은 광물은 다 비슷한 줄 알았는데 적철석은 가루가 적갈색이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 마그마가 식어 굳으면 광물 알갱이는 어떤 모습일까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
