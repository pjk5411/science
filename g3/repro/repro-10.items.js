// 생식과 유전 10차시 「멘델의 유전 원리 (2)」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson10.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'repro-10';
export const LESSON_TITLE = '생식과 유전 10차시 · 멘델의 유전 원리 (2)';

const OX = [{"t": "유전자형이 RrYy인 완두의 생식세포 1개에는 R, r, Y, y가 모두 들어 있다.", "a": false}, {"t": "씨의 모양이 둥근 완두는 씨의 색이 모두 노란색이다.", "a": false}, {"t": "자손은 부모에게서 대립유전자를 하나씩 물려받는다.", "a": true}, {"t": "같은 부모에게서 생긴 자손은 유전자 구성이 모두 같다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro10': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "둥글고 노란색인 자손 1대(RrYy)가 만드는 생식세포는 몇 가지일까?", "options": ["2가지", "4가지", "16가지"], "a": ["4가지"]}, {"k": "B", "t": "자손 1대를 자가수분하면 주름지고 노란색인 씨도 나올까?", "options": ["나올 수 없다", "나올 수 있다"], "a": ["나올 수 있다"]}, {"k": "C", "t": "그 씨들을 모양만 보고 세면, 둥근 것 : 주름진 것은 약?", "options": ["1 : 1", "3 : 1", "9 : 1"], "a": ["3 : 1"]}]},
  "sim-four": {"type": "sim-rp-four", "title": "탐구 · 생식세포 만들기", "guide": "긴 염색체 쌍과 짧은 염색체 쌍에서 하나씩 끌어 생식세포에 담아요. 서로 다른 조합을 모두 만들어요.", "target": {"text": "네 가지 생식세포 만들기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-table": {"type": "sim-rp-table", "title": "탐구 · 자손 2대 만들기", "guide": "빈칸을 눌러 자손을 만든 뒤, 모양만 · 색만 · 두 가지 함께 세어 봐요.", "target": {"text": "세 가지 방법으로 모두 세기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-pet": {"type": "sim-rp-pet", "title": "탐구 · 유전 모의 활동", "guide": "[나무 막대 뽑기]를 누르고 자손의 털 길이와 털 색을 골라요. 4번 해요.", "target": {"text": "자손 4마리 만들기"}, "ok": v => !!(v && v.n >= 4)},
  "q-four": {"type": "choice", "title": "확인 문제 · 생식세포", "guide": "유전자형이 RrYy인 완두가 만드는 생식세포를 옳게 나타낸 것은?", "choices": ["① R, r, Y, y", "② RY, ry 두 가지만", "③ RY, Ry, rY, ry", "④ RrYy 한 가지"], "a": 2},
  "q-type": {"type": "choice", "title": "확인 문제 · 유전자형", "guide": "씨가 둥글고 초록색인 완두의 유전자형으로 알맞은 것은? (R: 둥근, r: 주름진, Y: 노란색, y: 초록색)", "choices": ["① RRyy만", "② Rryy만", "③ RRyy 또는 Rryy", "④ rrYy"], "a": 2},
  "q-law": {"type": "choice", "title": "확인 문제 · 유전 원리", "guide": "독립의 법칙을 옳게 설명한 것은?", "choices": ["① 두 형질의 유전자는 늘 함께 전달된다", "② 두 형질의 대립유전자 쌍이 서로 영향 없이 각각 분리된다", "③ 자손 2대의 결과는 늘 정확히 9 : 3 : 3 : 1이다", "④ 우성 유전자끼리만 같은 생식세포에 들어간다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) RrYy 완두는 네 가지 생식세포를 만든다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 둥근 완두라고 모두 노란색은 아니라는 것이 새로웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 사람의 유전은 어떻게 알아낼까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
