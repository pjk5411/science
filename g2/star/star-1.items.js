// 별과 우주 1차시 「닿지 않는 별까지의 거리」에서 학생 기기로 보내는 활동과 정답 (g2/star/tools/build_star.py 가 g2/star/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224z1';

export const LESSON_ID = 'star-1';
export const LESSON_TITLE = '별과 우주 1차시 · 닿지 않는 별까지의 거리';

const OX = [{"t": "6개월 사이에 어떤 별이 뒤쪽 별들에 대해 다른 자리에 보였다면, 그 별이 그만큼 움직였기 때문이다.", "a": false}, {"t": "가까운 물체일수록, 보는 곳을 바꾸면 뒤 풍경에 대한 위치가 더 크게 달라져 보인다.", "a": true}, {"t": "멀리 있는 별일수록 6개월 사이에 위치가 더 크게 달라져 보인다.", "a": false}, {"t": "별까지의 거리는 직접 가 보지 않아도 알아낼 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-star1': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "연필을 눈에서 멀리 뻗고 두 눈을 번갈아 감으면, 연필이 건너뛰는 폭은?", "options": ["더 커진다", "더 작아진다"], "a": ["더 작아진다"]}, {"k": "B", "t": "같은 별을 1월과 7월에 찍어 겹치면?", "options": ["가까운 별만 자리가 달라 보인다", "모든 별이 늘 같은 자리다"], "a": ["가까운 별만 자리가 달라 보인다"]}, {"k": "C", "t": "두 별 중 사진에서 자리가 더 크게 달라진 별은?", "options": ["더 가까운 별", "더 먼 별"], "a": ["더 가까운 별"]}]},
  "sim-eyes": {"type": "sim-sr-eyes", "title": "탐구 · 보는 자리 바꾸기", "guide": "풍선을 위아래로, 오른쪽 사진기를 좌우로 끌고 [사진 찍기]를 눌러요.", "target": {"text": "거리나 간격을 바꿔 세 번 이상 찍기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-orbit": {"type": "sim-sr-orbit", "title": "탐구 · 6개월 뒤의 별", "guide": "지구를 ㉠에 놓고 찍고, ㉡으로 옮겨 또 찍어요. 별의 거리를 바꿔 되풀이해요.", "target": {"text": "거리가 다른 별 세 개 재기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-place": {"type": "sim-sr-place", "title": "탐구 · 별의 자리 찾기", "guide": "겹친 사진을 보고 별 가·나·다를 알맞은 거리에 끌어 놓은 뒤 [확인하기]를 눌러요.", "target": {"text": "세 별 모두 제자리에"}, "ok": v => !!(v && v.n >= 3)},
  "q-why": {"type": "choice", "title": "확인 문제 · 자리가 달라 보이는 까닭", "guide": "6개월 사이에 가까운 별이 뒤쪽 별들에 대해 다른 자리에 보이는 까닭은?", "choices": ["① 그 별이 태양 둘레를 돌기 때문", "② 지구가 태양 둘레를 돌아 보는 위치가 달라졌기 때문", "③ 뒤쪽의 별들이 크게 움직였기 때문", "④ 별의 밝기가 달라졌기 때문"], "a": 1},
  "q-half": {"type": "choice", "title": "확인 문제 · 연주 시차 구하기", "guide": "6개월 간격으로 찍은 두 사진을 겹치니 별 S의 자리가 0.4″ 차이 났다. 별 S의 연주 시차와 거리는?", "choices": ["① 0.8″, 1.25 pc", "② 0.4″, 2.5 pc", "③ 0.2″, 5 pc", "④ 0.2″, 0.2 pc"], "a": 2},
  "q-dist": {"type": "choice", "title": "확인 문제 · 거리 비교", "guide": "연주 시차가 별 가는 0.1″, 별 나는 0.5″이다. 옳은 것은?", "choices": ["① 가가 나보다 5배 가깝다", "② 가가 나보다 5배 멀다", "③ 두 별의 거리는 같다", "④ 가가 나보다 0.4 pc 멀다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 가까운 별일수록 자리가 크게 달라 보여요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 별이 움직이는 줄 알았는데 지구의 자리가 달라진 거였어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 아주 먼 별까지의 거리는 어떻게 알까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
