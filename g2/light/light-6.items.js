// 빛과 파동 6차시 「빛의 합성」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223y1';

export const LESSON_ID = 'light-6';
export const LESSON_TITLE = '빛과 파동 6차시 · 빛의 합성';

const OX = [{"t": "빨간색 빛과 초록색 빛을 겹치면 노란색으로 보인다.", "a": true}, {"t": "빛은 여러 색을 겹칠수록 어두워진다.", "a": false}, {"t": "영상 장치의 화면은 작은 점인 화소로 이루어져 있다.", "a": true}, {"t": "화면이 흰색일 때는 흰색 빛을 내는 점만 켜진다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light6': {"type": "predict", "title": "예상하기 · 겹치면 어떤 색일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "흰 화면에 빨간색 빛과 초록색 빛을 겹치면?", "options": ["노란색", "갈색", "검은색"], "a": ["노란색"]}, {"k": "B", "t": "빨간색·초록색·파란색 빛을 모두 겹치면?", "options": ["검은색", "흰색", "회갈색"], "a": ["흰색"]}, {"k": "C", "t": "화면의 노란 풍선을 크게 확대하면?", "options": ["노란 점이 보인다", "빨간 점과 초록 점이 보인다"], "a": ["빨간 점과 초록 점이 보인다"]}]},
  "sim-mix": {"type": "sim-lt-mix", "title": "실험 · 세 빛 겹치기", "guide": "빛 동그라미를 끌어 겹치고, 생기는 색을 살펴봐요.", "target": {"text": "서로 다른 조합 세 가지 이상 만들기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-screen": {"type": "sim-lt-screen", "title": "실험 · 화면 확대하기", "guide": "돋보기를 화면의 물체 위에 놓고 켜진 화소를 확인해요.", "target": {"text": "네 가지 이상 확대하기"}, "ok": v => !!(v && v.n >= 4)},
  "q-pix": {"type": "choice", "title": "확인 문제 · 노란 풍선의 화소", "guide": "영상 장치에서 노란색 풍선을 나타낼 때 켜지는 화소의 색은?", "choices": ["① 빨간색, 초록색", "② 빨간색, 파란색", "③ 초록색, 파란색", "④ 노란색"], "a": 0},
  "q-mix": {"type": "choice", "title": "확인 문제 · 청록색 만들기", "guide": "흰 화면에 청록색을 나타내려면 어떤 빛을 겹쳐야 할까?", "choices": ["① 빨간색과 초록색", "② 초록색과 파란색", "③ 파란색과 빨간색"], "a": 1},
  "q-black": {"type": "choice", "title": "확인 문제 · 화면의 검은색", "guide": "화면에서 검은색을 나타낼 때 화소는 어떤 상태일까?", "choices": ["① 검은색 빛을 낸다", "② 빨간색·초록색·파란색 빛을 모두 가장 밝게 낸다", "③ 세 색의 빛을 모두 끈다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 빨강·초록·파랑 빛으로 여러 색을 만들어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 화면에 노란색 점이 있는 것이 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 소리는 어떻게 전해질까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
