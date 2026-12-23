// 물질의 구성 3차시 「물질을 기호로 나타내기」에서 학생 기기로 보내는 활동과 정답 (g2/element/tools/build_element.py 가 g2/element/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223s1';

export const LESSON_ID = 'element-3';
export const LESSON_TITLE = '물질의 구성 3차시 · 물질을 기호로 나타내기';

const OX = [{"t": "물 알갱이 하나는 수소 원자 2개와 산소 원자 1개로 이루어져 있다.", "a": true}, {"t": "O₂와 O₃은 숫자만 다를 뿐 같은 물질이다.", "a": false}, {"t": "CO₂에는 탄소 원자가 2개 들어 있다.", "a": false}, {"t": "NaCl은 나트륨과 염소가 둘씩 짝지어 따로 떨어진 알갱이이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-element3': {"type": "predict", "title": "예상하기 · 물질을 어떻게 적을까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "수소 원자 2개와 산소 원자 1개를 짧게 쓰면?", "options": ["HHO", "H₂O", "2H1O"], "a": ["H₂O"]}, {"k": "B", "t": "원자가 1개일 때 숫자 1은?", "options": ["꼭 쓴다", "쓰지 않는다"], "a": ["쓰지 않는다"]}, {"k": "C", "t": "산소 원자만 2개 붙은 것과 3개 붙은 것은?", "options": ["같은 물질", "다른 물질"], "a": ["다른 물질"]}]},
  "sim-build": {"type": "sim-el-build", "title": "실험 · 원자를 모아 붙이기", "guide": "물질을 고르고 원자를 주머니로 끌어 담은 뒤 [붙이기!]를 눌러요.", "target": {"text": "물질 네 가지 이상 만들기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-write": {"type": "sim-el-write", "title": "활동 · 모형을 보고 식 쓰기", "guide": "모형의 원자를 세어 기호와 숫자를 칸에 놓고 [확인하기]를 누른 뒤, 원소인지 화합물인지 골라요.", "target": {"text": "물질 네 가지 이상 쓰기"}, "ok": v => !!(v && v.n >= 4)},
  "q-write": {"type": "choice", "title": "확인 문제 · 식 쓰기", "guide": "암모니아는 질소 원자 1개와 수소 원자 3개로 이루어져 있다. 화학식은?", "choices": ["① N₃H", "② NH₃", "③ N₁H₃", "④ 3NH"], "a": 1},
  "q-read": {"type": "choice", "title": "확인 문제 · 식 읽기", "guide": "포도당의 화학식 C₆H₁₂O₆에 대한 설명으로 옳은 것은?", "choices": ["① 원자는 모두 3개이다", "② 탄소 원자가 12개이다", "③ 세 종류의 원자 24개로 이루어져 있다", "④ 한 종류의 원자로 이루어진 원소이다"], "a": 2},
  "q-ratio": {"type": "choice", "title": "확인 문제 · NaCl의 뜻", "guide": "염화 나트륨의 화학식 NaCl의 뜻으로 옳은 것은?", "choices": ["① 입자가 정확히 2개만 있다", "② 두 원소가 섞인 혼합물이다", "③ 나트륨과 염소의 개수비가 1 : 1이다", "④ 둘씩 짝지은 알갱이가 떨어져 있다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 원자가 하나면 숫자 1은 쓰지 않아요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) NaCl은 개수비를 나타낸다는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 더 긴 화학식을 가진 물질도 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
