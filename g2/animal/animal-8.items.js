// 동물과 에너지 8차시 「숨이 드나드는 까닭」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'animal-8';
export const LESSON_TITLE = '동물과 에너지 8차시 · 숨이 드나드는 까닭';

const OX = [{"t": "폐는 스스로 힘을 내어 부풀었다가 오므라든다.", "a": false}, {"t": "숨을 쉴 때 갈비뼈도 움직인다.", "a": true}, {"t": "숨을 내쉴 때 가슴속 공간은 커진다.", "a": false}, {"t": "가슴 아래에 있는 넓은 막은 숨 쉬는 일을 돕는다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal8': {"type": "predict", "title": "예상하기 · 먼저 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "폐는 스스로 부풀 수 있을까?", "options": ["스스로 부푼다", "둘레가 움직여야 한다"], "a": ["둘레가 움직여야 한다"]}, {"k": "B", "t": "숨을 들이쉴 때 먼저 일어나는 일은?", "options": ["공기가 폐를 밀어 넓힌다", "폐가 넓어지고 공기가 들어온다"], "a": ["폐가 넓어지고 공기가 들어온다"]}, {"k": "C", "t": "들이쉴 때 가슴 아래의 넓은 막은?", "options": ["올라간다", "내려간다"], "a": ["내려간다"]}]},
  "sim-an-lungmodel": {"type": "sim-an-lungmodel", "title": "탐구 · 병 속의 풍선", "guide": "병 아래의 노란 고리를 아래로 당기고, 위로도 밀어 올려 보세요.", "target": {"text": "당기기와 밀기 모두 하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-an-chest": {"type": "sim-an-chest", "title": "탐구 · 가로막과 갈비뼈", "guide": "노란 동그라미와 초록 동그라미를 끌어, 공기가 들어오는 자세와 나가는 자세를 만들어 보세요.", "target": {"text": "들숨과 날숨 모두 만들기"}, "ok": v => !!(v && v.n >= 2)},
  "q-order": {"type": "choice", "title": "확인 문제 · 들숨의 차례", "guide": "숨을 들이쉴 때 일어나는 일의 차례로 옳은 것은?", "choices": ["① 공기가 들어옴 → 폐가 커짐 → 흉강이 커짐", "② 갈비뼈 올라감·가로막 내려감 → 흉강·폐 커짐 → 공기 들어옴", "③ 갈비뼈 내려감·가로막 올라감 → 흉강·폐 커짐 → 공기 들어옴", "④ 폐 근육이 늘어남 → 흉강 커짐 → 공기 들어옴"], "a": 1},
  "q-model": {"type": "choice", "title": "확인 문제 · 모형에서 날숨", "guide": "호흡운동 모형에서 고무막을 위로 밀어 올렸을 때 일어나는 일은?", "choices": ["① 병 속 공간이 커지고 풍선에 공기가 들어간다", "② 병 속 공간이 작아지고 풍선에서 공기가 나간다", "③ 병 속 공간은 그대로이고 풍선만 커진다", "④ 병 벽이 움직여 풍선을 손으로 누른 것처럼 된다"], "a": 1},
  "q-lung": {"type": "choice", "title": "확인 문제 · 모형이 알려 주는 것", "guide": "모형의 풍선에 손을 대지 않았는데도 부푼 것으로 알 수 있는 폐의 특징은?", "choices": ["① 폐는 근육이 있어 스스로 움직인다", "② 폐는 둘레 공간의 부피 변화에 따라 커지고 작아진다", "③ 폐는 공기를 새로 만들어 낸다", "④ 폐의 크기는 늘 같다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 폐는 근육이 없어서 갈비뼈와 가로막이 움직여야 한다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 공기가 먼저 폐를 부풀리는 줄 알았는데 흉강이 먼저 커졌어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 딸꾹질은 왜 생길까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
