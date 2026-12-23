// 물질의 구성 7차시 「알갱이와 전하」에서 학생 기기로 보내는 활동과 정답 (g2/element/tools/build_element.py 가 g2/element/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223x1';

export const LESSON_ID = 'element-7';
export const LESSON_TITLE = '물질의 구성 7차시 · 알갱이와 전하';

const OX = [{"t": "산소 기체는 산소 원자가 하나씩 따로 떠다닌다.", "a": false}, {"t": "원자가 전자를 잃으면 (−)전하를 띠게 된다.", "a": false}, {"t": "원자가 전자를 얻어도 원자핵의 양성자 수는 그대로이다.", "a": true}, {"t": "소금(염화 나트륨)은 전하를 띤 알갱이가 모여 이루어진다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-element7': {"type": "predict", "title": "예상하기 · 어떤 알갱이일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "산소 기체를 이루는 알갱이의 모습은?", "options": ["원자가 하나씩", "원자 2개가 붙은 것", "원자가 끝없이 이어진 것"], "a": ["원자 2개가 붙은 것"]}, {"k": "B", "t": "원자에서 전자 1개가 떨어져 나가면?", "options": ["(+)전하를 띤다", "(−)전하를 띤다", "전하가 없다"], "a": ["(+)전하를 띤다"]}, {"k": "C", "t": "원자가 전하를 띨 때 수가 달라지는 것은?", "options": ["양성자", "전자", "둘 다"], "a": ["전자"]}]},
  "sim-sort": {"type": "sim-el-particle", "title": "탐구 · 알갱이 모형 나누기", "guide": "물질 모형 카드를 알맞은 상자에 끌어 넣어요.", "target": {"text": "카드 8장 모두 나누기"}, "ok": v => !!(v && v.n >= 8)},
  "sim-shift": {"type": "sim-el-shift", "title": "탐구 · 전자를 옮겨 봐요", "guide": "원자를 고르고 전자를 끌어 떼거나 붙여요.", "target": {"text": "원자 4가지 이상 바꿔 보기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-form": {"type": "sim-el-form", "title": "탐구 · 모형을 보고 기호 쓰기", "guide": "모형의 양성자 수와 전자 수를 보고 기호를 써요.", "target": {"text": "모형 4개 이상 기호 쓰기"}, "ok": v => !!(v && v.n >= 4)},
  "q-kind": {"type": "choice", "title": "확인 문제 · 알갱이 구별", "guide": "원자가 붙어 생긴 덩어리(분자)로 이루어진 물질은?", "choices": ["① 헬륨", "② 염화 나트륨", "③ 이산화 탄소", "④ 염화 칼슘"], "a": 2},
  "q-gain": {"type": "choice", "title": "확인 문제 · 전자 수와 기호", "guide": "양성자 8개, 전자 10개인 알갱이를 바르게 나타낸 것은?", "choices": ["① O²⁺", "② O²⁻", "③ O⁻", "④ O"], "a": 1},
  "q-loss": {"type": "choice", "title": "확인 문제 · 이온이 되는 과정", "guide": "마그네슘 원자(Mg)가 마그네슘 이온(Mg²⁺)이 될 때 일어나는 일은?", "choices": ["① 전자 2개를 얻는다", "② 전자 2개를 잃는다", "③ 양성자 2개를 얻는다", "④ 양성자 2개를 잃는다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 원자, 분자, 이온이라는 알갱이가 있어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 전자를 잃으면 (+)전하를 띠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 전하를 띤 알갱이에 전지를 연결하면 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
