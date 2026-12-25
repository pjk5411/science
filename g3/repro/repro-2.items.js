// 생식과 유전 2차시 「염색체와 유전자」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z2';

export const LESSON_ID = 'repro-2';
export const LESSON_TITLE = '생식과 유전 2차시 · 염색체와 유전자';

const OX = [{"t": "DNA의 모든 부분이 유전자이다.", "a": false}, {"t": "하나의 염색체에는 많은 유전자가 있다.", "a": true}, {"t": "염색체 수가 같으면 모두 같은 종의 생물이다.", "a": false}, {"t": "사람의 몸을 구성하는 세포에는 염색체가 46개 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro2': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "DNA에서 유전자는 어느 부분일까?", "options": ["DNA 전체", "DNA의 일부분"], "a": ["DNA의 일부분"]}, {"k": "B", "t": "DNA가 복제되어 생긴 두 가닥에 있는 유전자는?", "options": ["서로 같다", "서로 다르다"], "a": ["서로 같다"]}, {"k": "C", "t": "두 생물의 염색체 수가 같으면 반드시 같은 종일까?", "options": ["반드시 같은 종이다", "다른 종일 수도 있다"], "a": ["다른 종일 수도 있다"]}]},
  "sim-fly": {"type": "sim-rp-fly", "title": "탐구 · 두 초파리의 유전자", "guide": "돋보기를 끌어 색 띠에 맞추고 [표에 적기]를 눌러요.", "target": {"text": "세 자리를 모두 표에 적기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-coil": {"type": "sim-rp-coil", "title": "탐구 · DNA가 꼬이고 뭉치면", "guide": "[DNA 복제]를 누르고 손잡이를 끌어 뭉쳤다가 풀어요.", "target": {"text": "복제하고, 뭉쳤다가 풀어 보기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-pair": {"type": "sim-rp-pair", "title": "탐구 · 염색체 짝 찾기", "guide": "크기와 모양이 같은 염색체끼리 짝 칸에 놓고 [확인하기]를 눌러요.", "target": {"text": "세 쌍 모두 짝짓기"}, "ok": v => !!(v && v.n >= 3)},
  "q-gene": {"type": "choice", "title": "확인 문제 · 염색체와 유전자", "guide": "염색체, DNA, 유전자의 관계를 옳게 말한 것은?", "choices": ["① DNA 전체가 하나의 유전자이다", "② 하나의 염색체에는 수많은 유전자가 있다", "③ 유전자 안에 여러 개의 염색체가 들어 있다", "④ 염색체는 단백질로만 이루어져 있다"], "a": 1},
  "q-strand": {"type": "choice", "title": "확인 문제 · 두 가닥", "guide": "DNA가 복제된 뒤 나타난, 두 가닥으로 이루어진 X 모양 염색체에 대해 옳은 것은?", "choices": ["① 두 가닥의 유전정보는 서로 같다", "② 두 가닥은 아버지와 어머니에게서 하나씩 받은 것이다", "③ 가닥이 두 개이므로 염색체는 2개이다", "④ 두 가닥을 상동염색체라고 한다"], "a": 0},
  "q-pair": {"type": "choice", "title": "확인 문제 · 염색체의 쌍", "guide": "초파리의 몸을 구성하는 세포에는 염색체가 8개 있어요. 상동염색체는 몇 쌍일까요?", "choices": ["① 2쌍", "② 4쌍", "③ 8쌍", "④ 23쌍"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) DNA의 일부분이 유전자라는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) X 모양 하나가 염색체 1개라는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 분열할 때 두 가닥은 어디로 갈까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
