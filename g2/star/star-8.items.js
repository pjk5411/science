// 별과 우주 8차시 「우주로 보낸 눈과 손」에서 학생 기기로 보내는 활동과 정답 (g2/star/tools/build_star.py 가 g2/star/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'star-8';
export const LESSON_TITLE = '별과 우주 8차시 · 우주로 보낸 눈과 손';

const OX = [{"t": "우주를 알아보려면 사람이 반드시 직접 가야 한다.", "a": false}, {"t": "우주 망원경은 지구 대기 밖에서 관측해 먼 천체를 또렷하게 볼 수 있다.", "a": true}, {"t": "우주에서 쓰려고 다듬은 기술은 일상생활에는 쓸 수 없다.", "a": false}, {"t": "날씨 위성의 관측 자료는 태풍을 살피는 데 쓰인다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-star8': {"type": "predict", "title": "예상하기 · 우주는 내 생활과 얼마나 가까울까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "휴대전화 지도가 내 위치를 알 때는?", "options": ["우주에 있는 위성의 신호를 받는다", "휴대전화 혼자서 알아낸다"], "a": ["우주에 있는 위성의 신호를 받는다"]}, {"k": "B", "t": "화성의 돌을 가까이에서 살펴보려면?", "options": ["땅 위를 다니는 로봇을 보낸다", "지구의 큰 망원경으로만 본다"], "a": ["땅 위를 다니는 로봇을 보낸다"]}, {"k": "C", "t": "우주에서 쓰려고 만든 기술은?", "options": ["생활에서도 쓰일 수 있다", "우주에서만 쓸 수 있다"], "a": ["생활에서도 쓰일 수 있다"]}]},
  "sim-mission": {"type": "sim-sr-mission", "title": "탐구 · 누구를 보낼까", "guide": "임무 카드를 끌어 알맞은 그림에 올리고 [보내기]를 눌러요.", "target": {"text": "임무 다섯 가지 중 네 가지 이상"}, "ok": v => !!(v && v.n >= 4)},
  "sim-life": {"type": "sim-sr-life", "title": "탐구 · 우주에서 내 생활로", "guide": "왼쪽 카드를 생활 장면에 끌어 놓고 [연결 확인]을 눌러요.", "target": {"text": "다섯 가지 중 네 가지 이상 잇기"}, "ok": v => !!(v && v.n >= 4)},
  "q-tele": {"type": "choice", "title": "확인 문제 · 관측 장소", "guide": "땅에 있는 망원경과 비교해 우주 망원경이 좋은 점은?", "choices": ["① 별을 손으로 만질 수 있다", "② 지구 대기의 영향을 받지 않고 관측할 수 있다", "③ 언제나 별 바로 옆에서 관측한다", "④ 망원경이 스스로 빛을 낸다"], "a": 1},
  "q-tool": {"type": "choice", "title": "확인 문제 · 알맞은 방법", "guide": "화성 땅 위를 옮겨 다니며 암석을 조사하는 데 알맞은 것은?", "choices": ["① 지구 둘레의 인공위성", "② 우주 망원경", "③ 탐사 차", "④ 땅 위의 천체 망원경"], "a": 2},
  "q-life": {"type": "choice", "title": "확인 문제 · 생활과 영향", "guide": "우주를 알아보는 일이 우리에게 준 영향으로 옳지 않은 것은?", "choices": ["① 날씨 위성으로 태풍의 움직임을 살핀다", "② 위성 신호로 길을 찾는다", "③ 우주에서 쓰려던 기술이 생활용품에 쓰인다", "④ 우주로 보낸 물건은 모두 저절로 없어져 문제가 되지 않는다"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 휴대전화 지도에도 위성이 쓰이는 줄 알게 됐어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 우주 망원경이 별 바로 옆까지 가는 것은 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 우주 쓰레기는 어떻게 치울까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
