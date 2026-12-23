// 물질의 구성 8차시 「이온의 이동」에서 학생 기기로 보내는 활동과 정답 (g2/element/tools/build_element.py 가 g2/element/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224b1';

export const LESSON_ID = 'element-8';
export const LESSON_TITLE = '물질의 구성 8차시 · 이온의 이동';

const OX = [{"t": "소금물에 전류가 흐를 때는 전자가 소금물 속을 지나간다.", "a": false}, {"t": "(+)전하를 띤 이온은 (−)극 쪽으로 이동한다.", "a": true}, {"t": "색이 없는 이온은 전원을 연결해도 이동하지 않는다.", "a": false}, {"t": "고체 소금(염화 나트륨)에도 이온이 들어 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-element8': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "전극을 담갔을 때 전구가 켜지는 것은?", "options": ["설탕물", "소금물", "둘 다"], "a": ["소금물"]}, {"k": "B", "t": "전원을 연결하면 파란색 구리 이온(Cu²⁺)은?", "options": ["(+)극 쪽으로", "(−)극 쪽으로", "제자리에 있다"], "a": ["(−)극 쪽으로"]}, {"k": "C", "t": "색이 없는 이온은 전원을 연결하면?", "options": ["가만히 있다", "이동한다"], "a": ["이동한다"]}]},
  "sim-probe": {"type": "sim-el-probe", "title": "탐구 · 전기가 통할까?", "guide": "검사기를 끌어 컵에 담가 봐요.", "target": {"text": "4곳 이상 검사하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-konjac": {"type": "sim-el-konjac", "title": "탐구 · 색이 어디로 갈까?", "guide": "곤약에 물질을 올리고 집게를 연결한 뒤 전원을 켜요.", "target": {"text": "두 가지 이상 관찰하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-go": {"type": "sim-el-go", "title": "탐구 · 어느 쪽으로 갈까?", "guide": "알갱이 카드를 알맞은 칸에 끌어 넣어요.", "target": {"text": "카드 8장 모두 보내기"}, "ok": v => !!(v && v.n >= 8)},
  "q-conduct": {"type": "choice", "title": "확인 문제 · 전기가 통하는 것", "guide": "전극을 담갔을 때 전구가 켜지는 것은?", "choices": ["① 증류수", "② 설탕물", "③ 고체 소금", "④ 소금물"], "a": 3},
  "q-move": {"type": "choice", "title": "확인 문제 · 이동 방향", "guide": "황산 구리(Ⅱ) 수용액에 전원을 연결할 때 (+)극 쪽으로 이동하는 것은?", "choices": ["① 구리 이온(Cu²⁺)", "② 황산 이온(SO₄²⁻)", "③ 두 이온 모두", "④ 아무것도 없다"], "a": 1},
  "q-infer": {"type": "choice", "title": "확인 문제 · 전하 알아내기", "guide": "어떤 수용액에 전원을 연결했더니 노란색이 (+)극 쪽으로 옮겨 갔다. 알 수 있는 것은?", "choices": ["① 노란색 이온은 (+)전하를 띤다", "② 노란색 이온은 (−)전하를 띤다", "③ 노란색 알갱이는 전하가 없다", "④ 전자가 노랗게 보인다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 이온이 있는 수용액에는 전류가 흘러요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 전자가 아니라 이온이 용액 속을 움직여요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 땀이나 바닷물은 왜 전기가 잘 통할까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
