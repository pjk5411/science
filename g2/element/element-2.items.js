// 물질의 구성 2차시 「원소를 나타내는 약속」에서 학생 기기로 보내는 활동과 정답 (g2/element/tools/build_element.py 가 g2/element/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223n1';

export const LESSON_ID = 'element-2';
export const LESSON_TITLE = '물질의 구성 2차시 · 원소를 나타내는 약속';

const OX = [{"t": "원소 기호는 나라마다 다르게 쓴다.", "a": false}, {"t": "원소 기호의 첫 글자는 대문자로 쓴다.", "a": true}, {"t": "원소 기호는 모두 두 글자이다.", "a": false}, {"t": "철의 원소 기호는 영어 이름 iron에서 따왔다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-element2': {"type": "predict", "title": "예상하기 · 원소를 어떻게 나타낼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "과학자들은 나라마다 원소를 어떻게 나타낼까?", "options": ["나라마다 다르게", "세계가 똑같이"], "a": ["세계가 똑같이"]}, {"k": "B", "t": "원소 기호는 무엇으로 만들까?", "options": ["그림", "숫자", "알파벳"], "a": ["알파벳"]}, {"k": "C", "t": "이름의 첫 글자가 같은 두 원소는?", "options": ["같은 기호를 쓴다", "글자를 더해 구별한다"], "a": ["글자를 더해 구별한다"]}]},
  "sim-make": {"type": "sim-el-make", "title": "실험 · 원소 기호 만들기", "guide": "이름의 글자를 칸에 끌어 놓고, 칸의 글자를 눌러 대·소문자를 맞춘 뒤 [이 기호로!]를 눌러요.", "target": {"text": "원소 네 가지 이상의 기호 만들기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-match": {"type": "sim-el-match", "title": "활동 · 이름과 기호 짝 맞추기", "guide": "원소 이름 카드를 끌어 알맞은 원소 기호 카드에 놓아요. 어려우면 이름 힌트를 켜요.", "target": {"text": "8쌍 이상 맞히기"}, "ok": v => !!(v && v.n >= 8)},
  "q-write": {"type": "choice", "title": "확인 문제 · 바르게 쓰기", "guide": "염소(Chlorine)의 원소 기호를 바르게 쓴 것은?", "choices": ["① CL", "② cl", "③ Cl", "④ cL"], "a": 2},
  "q-why": {"type": "choice", "title": "확인 문제 · 좋은 점", "guide": "원소 기호를 쓰면 좋은 점이 아닌 것은?", "choices": ["① 원소를 간단하게 나타낼 수 있다", "② 다른 원소와 쉽게 구별할 수 있다", "③ 언어가 달라도 뜻이 통한다", "④ 원소의 색과 모양을 바로 알 수 있다"], "a": 3},
  "q-origin": {"type": "choice", "title": "확인 문제 · 유래", "guide": "철의 영어 이름은 iron인데 원소 기호는 Fe이다. 그 까닭은?", "choices": ["① 잘못 정해진 기호라서", "② 라틴어 이름 Ferrum에서 따와서", "③ 나라마다 다르게 정해서", "④ 한글 이름의 첫 소리라서"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 원소 기호의 첫 글자는 대문자로 써요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 철이 Fe인 것은 라틴어 이름 때문이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 새로 발견한 원소의 기호는 누가 정할까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
