// 빛과 파동 5차시 「물체의 색」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223j1';

export const LESSON_ID = 'light-5';
export const LESSON_TITLE = '빛과 파동 5차시 · 물체의 색';

const OX = [{"t": "빨간 사과는 사과가 스스로 빨간색 빛을 내기 때문에 빨갛게 보인다.", "a": false}, {"t": "흰 종이는 여러 색의 빛을 모두 반사한다.", "a": true}, {"t": "검은 종이는 검은색 빛을 반사한다.", "a": false}, {"t": "같은 물체는 어떤 색 조명 아래에서도 늘 같은 색으로 보인다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light5': {"type": "predict", "title": "예상하기 · 무슨 색으로 보일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "흰색 빛을 비춘 빨간 종이는 어떤 빛을 반사할까?", "options": ["모든 색의 빛", "빨간색 빛", "반사하지 않음"], "a": ["빨간색 빛"]}, {"k": "B", "t": "초록색 조명 아래에서 파란 화분은?", "options": ["파랗게", "초록색으로", "검게"], "a": ["검게"]}, {"k": "C", "t": "검은 종이에 빛을 비추면?", "options": ["검은색 빛을 반사한다", "거의 반사하지 않는다"], "a": ["거의 반사하지 않는다"]}]},
  "sim-box": {"type": "sim-lt-box", "title": "실험 · 색종이가 반사하는 빛", "guide": "색종이를 끌어 상자 바닥에 놓고 안쪽 벽의 색을 봐요.", "target": {"text": "색종이 세 장 이상 해 보기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-stage": {"type": "sim-lt-stage", "title": "실험 · 조명을 바꿔 보기", "guide": "전구를 끌어 끼우고 물체의 색을 비교해요.", "target": {"text": "조명 세 가지 이상 해 보기"}, "ok": v => !!(v && v.n >= 3)},
  "q-red": {"type": "choice", "title": "확인 문제 · 빨갛게 보이는 까닭", "guide": "흰색 빛 아래에서 딸기가 빨갛게 보이는 까닭은?", "choices": ["① 딸기가 빨간색 빛을 내기 때문이에요", "② 빨간색 빛을 반사하고 나머지는 흡수하기 때문이에요", "③ 빨간색 빛만 흡수하기 때문이에요"], "a": 1},
  "q-lamp": {"type": "choice", "title": "확인 문제 · 파란 조명 아래", "guide": "파란색 조명만 켠 방에서 초록색 선인장은 어떻게 보일까?", "choices": ["① 초록색", "② 파란색", "③ 검게"], "a": 2},
  "q-white": {"type": "choice", "title": "확인 문제 · 흰 컵", "guide": "빨간색 조명만 켠 방에서 흰 컵은 어떻게 보일까?", "choices": ["① 흰색", "② 빨간색", "③ 검게", "④ 초록색"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 물체의 색은 반사한 빛의 색이에요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 검은색 빛이 있는 것이 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 화면의 노란색은 어떻게 만들까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
