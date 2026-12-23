// 별과 우주 5차시 「태양계가 있는 우리은하」에서 학생 기기로 보내는 활동과 정답 (g2/star/tools/build_star.py 가 g2/star/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261224z1';

export const LESSON_ID = 'star-5';
export const LESSON_TITLE = '별과 우주 5차시 · 태양계가 있는 우리은하';

const OX = [{"t": "태양계는 우리은하의 한가운데에 있다.", "a": false}, {"t": "은하수는 우리은하와 따로 떨어진 다른 천체이다.", "a": false}, {"t": "우리은하에는 태양 같은 별이 셀 수 없이 많다.", "a": true}, {"t": "우리는 우리은하의 안에서 밤하늘을 보고 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-star5': {"type": "predict", "title": "예상하기 · 우리는 어디에 살까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "뿌연 띠를 망원경으로 크게 보면?", "options": ["뿌연 구름 덩어리", "수많은 별"], "a": ["수많은 별"]}, {"k": "B", "t": "태양계는 우리은하의 어디에 있을까?", "options": ["한가운데", "한가운데에서 벗어난 곳"], "a": ["한가운데에서 벗어난 곳"]}, {"k": "C", "t": "별이 모인 우리은하를 옆에서 보면?", "options": ["공처럼 둥글다", "납작하다"], "a": ["납작하다"]}]},
  "sim-tele": {"type": "sim-sr-tele", "title": "탐구 · 망원경으로 띠 보기", "guide": "망원경 원을 끌어 놓고 [망원경으로 보기]를 눌러요.", "target": {"text": "세 곳 넘게"}, "ok": v => !!(v && v.n >= 3)},
  "sim-galaxy": {"type": "sim-sr-galaxy", "title": "탐구 · 은하 모형 돌려 보기", "guide": "모형을 끌어 기울이고 [모습 기록하기]를 눌러요.", "target": {"text": "위와 옆 모습"}, "ok": v => !!(v && v.n >= 2)},
  "sim-home": {"type": "sim-sr-home", "title": "탐구 · 태양계의 자리 찾기", "guide": "태양계를 끌어 놓고 [밤하늘 보기]를 눌러요.", "target": {"text": "두 자리 넘게"}, "ok": v => !!(v && v.n >= 2)},
  "q-where": {"type": "choice", "title": "확인 문제 · 태양계의 자리", "guide": "우리은하에서 태양계의 위치로 알맞은 것은?", "choices": ["① 중심", "② 중심에서 약 8,500 pc 떨어진 나선팔", "③ 우리은하의 바깥", "④ 중심에서 약 30,000 pc 떨어진 곳"], "a": 1},
  "q-shape": {"type": "choice", "title": "확인 문제 · 은하의 모양", "guide": "우리은하에 대한 설명으로 옳은 것은?", "choices": ["① 옆에서 보면 공처럼 둥글다", "② 위에서 보면 가운데에 별이 막대 모양으로 모여 있다", "③ 별이 온 곳에 고르게 퍼져 있다", "④ 밖에서 찍은 사진으로 모양을 알아냈다"], "a": 1},
  "q-season": {"type": "choice", "title": "확인 문제 · 여름과 겨울", "guide": "여름 밤 궁수자리 쪽의 은하수가 넓고 밝게 보이는 까닭은?", "choices": ["① 여름에 별이 새로 많이 생겨서", "② 여름에 지구가 별에 훨씬 가까워져서", "③ 그쪽이 우리은하의 중심 방향이어서", "④ 그쪽이 우리은하의 바깥 방향이어서"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 태양계는 우리은하의 중심에서 벗어난 나선팔에 있어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 은하수가 우리은하의 일부라는 것이 놀라웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 우리은하 밖에는 무엇이 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
