// 동물과 에너지 4차시 「쉬지 않는 펌프」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'animal-4';
export const LESSON_TITLE = '동물과 에너지 4차시 · 쉬지 않는 펌프';

const OX = [{"t": "심장은 주로 근육으로 되어 있다.", "a": true}, {"t": "심장의 왼쪽과 오른쪽 방은 서로 통해 있다.", "a": false}, {"t": "심장 속에는 혈액이 거꾸로 흐르지 않게 하는 구조가 있다.", "a": true}, {"t": "심장에서 나간 혈액은 몸에서 모두 써 버려 없어진다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal4': {"type": "predict", "title": "예상하기 · 심장 속은 어떨까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "심장 속의 방은 몇 칸일까?", "options": ["2칸", "4칸"], "a": ["4칸"]}, {"k": "B", "t": "벽이 가장 두꺼운 방은?", "options": ["폐로 보내는 방", "온몸으로 보내는 방"], "a": ["온몸으로 보내는 방"]}, {"k": "C", "t": "혈액이 거꾸로 흐르지 않는 까닭은?", "options": ["아래로만 흐르니까", "한쪽으로만 열리는 문이 있어서"], "a": ["한쪽으로만 열리는 문이 있어서"]}]},
  "sim-beat": {"type": "sim-an-beat", "title": "탐구 · 심장을 조여 보기", "guide": "심방 조이기, 심실 조이기를 꾹 누르고, 문을 없앤 모형도 해 보세요.", "target": {"text": "심방 조이기 · 심실 조이기(문 있음) · 심실 조이기(문 없음)"}, "ok": v => !!(v && v.n >= 3)},
  "sim-thread": {"type": "sim-an-thread", "title": "탐구 · 혈액의 길에 실 놓기", "guide": "빨간 실을 끌어 혈액이 지나는 차례대로 이어 보세요.", "target": {"text": "두 길을 모두 잇기"}, "ok": v => !!(v && v.n >= 6)},
  "q-room": {"type": "choice", "title": "확인 문제 · 방과 혈관", "guide": "심장의 방과 혈관이 바르게 이어진 것은?", "choices": ["① 우심방 — 폐동맥", "② 우심실 — 대동맥", "③ 좌심방 — 폐정맥", "④ 좌심실 — 대정맥"], "a": 2},
  "q-valve": {"type": "choice", "title": "확인 문제 · 판막이 하는 일", "guide": "심실이 오므라들 때의 모습으로 옳은 것은?", "choices": ["① 심방 쪽 판막이 열리고 혈액이 심방으로 간다", "② 심방 쪽 판막은 닫히고, 혈액은 동맥으로 나간다", "③ 동맥 쪽 판막이 닫혀 혈액이 멈춘다", "④ 혈액이 심실 벽 속으로 스며든다"], "a": 1},
  "q-thick": {"type": "choice", "title": "확인 문제 · 벽의 두께", "guide": "좌심실의 벽이 가장 두꺼운 것과 관련 깊은 것은?", "choices": ["① 혈액을 온몸으로 밀어 보낸다", "② 혈액을 가장 가까운 곳으로만 보낸다", "③ 혈액을 정맥에서 받기만 한다", "④ 혈액을 모두 써서 없앤다"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 심방과 심실 사이에 판막이 있다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 심장에서 나간 혈액이 다시 돌아온다는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 판막 소리도 들을 수 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
