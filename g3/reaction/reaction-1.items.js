// 화학 반응 1차시 「물질의 변화」에서 학생 기기로 보내는 활동과 정답 (g3/reaction/tools/build_reaction.py 가 g3/reaction/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'reaction-1';
export const LESSON_TITLE = '화학 반응의 규칙성 1차시 · 물질의 변화';

const OX = [{"t": "얼음이 녹아 물이 되면 물질의 성질이 변한다.", "a": false}, {"t": "물리 변화가 일어나면 모양이나 상태가 변해도 물질의 종류는 그대로이다.", "a": true}, {"t": "색이 변하거나 기포가 생기면 언제나 화학 변화이다.", "a": false}, {"t": "화학 변화가 일어나면 처음과 성질이 다른 새로운 물질이 생긴다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-change': {"type": "predict", "title": "예상하기 · 변한 뒤에도 같은 물질일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "얼음이 녹아 물이 되었다", "options": ["같은 물질", "다른 물질"], "a": ["같은 물질"]}, {"k": "B", "t": "깎아 둔 사과의 겉이 갈색이 되었다", "options": ["같은 물질", "다른 물질"], "a": ["다른 물질"]}, {"k": "C", "t": "마그네슘 리본을 태워 흰 가루가 남았다", "options": ["같은 물질", "다른 물질"], "a": ["다른 물질"]}]},
  "sim-mg": {"type": "sim-rx-mg", "title": "실험 · 마그네슘 리본의 변화", "guide": "리본을 그대로 두기·구부리기·태우기로 준비한 뒤, 각각 묽은 염산을 떨어뜨려 비교해요.", "target": {"text": "세 가지 리본에 모두 묽은 염산을 대 보기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-lens": {"type": "sim-rx-lens", "title": "입자 돋보기 · 얼음과 물", "guide": "가열 장치와 전원을 끌어 자리에 놓고 입자가 어떻게 달라지는지 비교해요.", "target": {"text": "두 경우를 모두 끝까지 관찰하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-candle": {"type": "sim-rx-candle", "title": "관찰 · 촛불 속의 변화", "guide": "돋보기를 양초의 여러 곳에 대고 잠시 기다려요.", "target": {"text": "네 곳을 모두 관찰하기"}, "ok": v => !!(v && v.n >= 4)},
  "q-sort": {"type": "choice", "title": "확인 문제 · 화학 변화 찾기", "guide": "다음 중 화학 변화는 어느 것일까?", "choices": ["① 유리컵이 깨진다.", "② 설탕이 물에 녹는다.", "③ 쇠못이 녹슨다.", "④ 물이 끓는다."], "a": 2},
  "q-bubble": {"type": "choice", "title": "확인 문제 · 끓는 물의 기포", "guide": "물이 끓을 때 속에서 올라오는 기포에 대한 설명으로 옳은 것은?", "choices": ["① 기포가 생기므로 화학 변화이다.", "② 물이 수증기로 상태만 변한 것이다.", "③ 물이 수소와 산소로 나뉜 것이다.", "④ 물과 다른 새로운 기체가 생긴 것이다."], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 물리 변화는 물질의 종류가 그대로이고, 화학 변화는 새로운 물질이 생긴다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 모습이 많이 바뀌면 화학 변화라고 생각했는데, 새로운 물질인지 확인해야 했어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 눈으로 보이지 않는 새로운 물질은 어떻게 확인할까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
