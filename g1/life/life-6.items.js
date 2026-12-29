// 생물의 구성과 다양성 6차시 「생물의 5계」에서 학생 기기로 보내는 활동과 정답 (g1/life/tools/build_life.py 가 g1/life/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231p8';

export const LESSON_ID = 'life-6';
export const LESSON_TITLE = '생물의 5계';

const OX = [{"t": "버섯은 움직이지 않으니 식물이에요.", "a": false}, {"t": "세균은 곰팡이와 같은 무리예요.", "a": false}, {"t": "세포 하나로 이루어진 생물도 있어요.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-kingdom': {"type": "predict", "title": "예상하기 · 어느 쪽이라고 생각하나요?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "표고버섯은 식물일까요?", "options": ["식물이다", "식물이 아니다"], "a": ["식물이 아니다"]}, {"k": "B", "t": "젖산균은 곰팡이와 같은 무리일까요?", "options": ["같은 무리", "다른 무리"], "a": ["다른 무리"]}, {"k": "C", "t": "바닷속 미역은 식물일까요?", "options": ["식물이다", "식물이 아니다"], "a": ["식물이 아니다"]}]},
  "sim-lf-gate": {"type": "sim-lf-gate", "title": "질문 따라 계 찾기", "guide": "생물 카드를 고르고, 질문에 따라 예·아니요로 끌어요. 여러 생물을 해 봐요.", "target": {"text": "세 가지 이상 찾기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-lf-box": {"type": "sim-lf-box", "title": "다섯 상자에 나누기", "guide": "카드를 눌러 관찰 기록을 읽고 알맞은 계 상자로 끌어요.", "target": {"text": "열 가지 모두"}, "ok": v => !!(v && v.n >= 10)},
  "q-mush": {"type": "choice", "title": "확인 문제 · 버섯", "guide": "<b>표고버섯</b>을 식물계로 분류하지 <b>않는</b> 까닭으로 옳은 것은?", "choices": ["① 핵이 없기 때문", "② 광합성을 하지 않기 때문", "③ 세포가 한 개이기 때문", "④ 크기가 작기 때문"], "a": 1},
  "q-bac": {"type": "choice", "title": "확인 문제 · 세균", "guide": "어떤 생물을 관찰했더니 <b>세포에 뚜렷한 핵이 없었어요.</b> 이 생물이 속한 무리는?", "choices": ["① 원핵생물계", "② 원생생물계", "③ 균계", "④ 동물계"], "a": 0},
  "q-kelp": {"type": "choice", "title": "확인 문제 · 미역", "guide": "<b>미역</b>은 광합성을 하지만 <b>원생생물계</b>예요. 그 까닭은?", "choices": ["① 물에 살기 때문", "② 핵이 없기 때문", "③ 뿌리·줄기·잎 같은 기관이 발달하지 않았기 때문", "④ 먹이를 먹기 때문"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 버섯은 식물이 아니에요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 이름에 균이 있어도 균계가 아닐 수 있어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 눈에 안 보이는 생물은 몇 종류나 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
