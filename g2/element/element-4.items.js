// 물질의 구성 4차시 「원자의 구조」에서 학생 기기로 보내는 활동과 정답 (g2/element/tools/build_element.py 가 g2/element/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223s1';

export const LESSON_ID = 'element-4';
export const LESSON_TITLE = '물질의 구성 4차시 · 원자의 구조';

const OX = [{"t": "원자의 속은 빈틈없이 꽉 차 있다.", "a": false}, {"t": "원자 속의 (−)전하를 띤 알갱이는 다른 원자로 옮겨 갈 수 있다.", "a": true}, {"t": "(−)전하를 띤 알갱이의 수가 원소의 종류를 정한다.", "a": false}, {"t": "원자 모형의 색은 실제 원자의 색과 같다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-element4': {"type": "predict", "title": "예상하기 · 원자 속은 어떤 모습일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "원자의 속은?", "options": ["꽉 차 있다", "대부분 비어 있다"], "a": ["대부분 비어 있다"]}, {"k": "B", "t": "원자 한가운데에 있는 것의 전하는?", "options": ["(+)", "(−)", "없다"], "a": ["(+)"]}, {"k": "C", "t": "원소가 다른 원자는 무엇이 다를까?", "options": ["(+) 알갱이 수", "알갱이의 색", "이름만"], "a": ["(+) 알갱이 수"]}]},
  "sim-atom": {"type": "sim-el-atom", "title": "실험 · 원자 만들기", "guide": "양성자와 전자를 끌어 원자를 만들고 [확인하기]를 눌러요.", "target": {"text": "서로 다른 원자 세 가지 만들기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-gate": {"type": "sim-el-gate", "title": "활동 · 원소 심사대", "guide": "알갱이를 끌어 알맞은 원소의 방으로 보내요.", "target": {"text": "알갱이 여섯 개 모두 보내기"}, "ok": v => !!(v && v.n >= 6)},
  "q-part": {"type": "choice", "title": "확인 문제 · 원자를 이루는 것", "guide": "원자의 구조에 대한 설명으로 옳은 것은?", "choices": ["① 전자는 원자핵 속에 있다", "② 원자핵은 (+)전하를 띤다", "③ 중성자는 (−)전하를 띤다", "④ 원자 속은 빈틈이 없다"], "a": 1},
  "q-same": {"type": "choice", "title": "확인 문제 · 같은 원소 찾기", "guide": "알갱이 ㉠ (양성자 3, 전자 3), ㉡ (양성자 3, 전자 2), ㉢ (양성자 4, 전자 3) 중 같은 원소인 것은?", "choices": ["① ㉠과 ㉡", "② ㉠과 ㉢", "③ ㉡과 ㉢", "④ 모두 같다"], "a": 0},
  "q-neutral": {"type": "choice", "title": "확인 문제 · 탄소 원자", "guide": "탄소 원자핵에는 양성자가 6개 있다. 탄소 원자에 대한 설명으로 옳은 것은?", "choices": ["① 전자는 6개이고 전하의 합은 0이다", "② 전자는 12개이다", "③ 전자는 없고 (+)전하를 띤다", "④ 전자가 옮겨 가면 다른 원소가 된다"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 원자는 원자핵과 전자로 되어 있어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 전자 수가 아니라 양성자 수가 원소를 정해요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 전자가 빠진 원자는 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
