// 자극과 반응 2차시 「밝기·거리에 따른 눈의 변화」에서 학생 기기로 보내는 활동과 정답 (g3/sense/tools/build_sense.py 가 g3/sense/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225k2';

export const LESSON_ID = 'sense-2';
export const LESSON_TITLE = '자극과 반응 2차시 · 밝기·거리에 따른 눈의 변화';

const OX = [{"t": "주변이 밝으면 동공의 크기가 커진다.", "a": false}, {"t": "동공의 크기는 홍채의 크기가 달라지면서 조절된다.", "a": true}, {"t": "어두운 곳에서는 눈으로 들어오는 빛의 양이 늘어나도록 조절된다.", "a": true}, {"t": "가까운 물체를 볼 때와 먼 물체를 볼 때 수정체의 두께는 같다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-sense2': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "어두운 방에서 밝은 곳으로 나오면, 동공의 크기는?", "options": ["커진다", "작아진다", "그대로다"], "a": ["작아진다"]}, {"k": "B", "t": "동공의 크기를 바꾸는 것은?", "options": ["홍채", "각막", "눈꺼풀"], "a": ["홍채"]}, {"k": "C", "t": "먼 산을 보다가 손에 든 책을 볼 때, 눈에서 달라지는 것은?", "options": ["수정체의 모양", "눈알의 길이", "아무것도 없다"], "a": ["수정체의 모양"]}]},
  "sim-light": {"type": "sim-se-light", "title": "탐구 · 손전등과 눈", "guide": "손전등을 눈 옆에서 가까이 하고 멀리하며 사진을 찍어요.", "target": {"text": "세 가지 경우의 사진 찍기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-focus": {"type": "sim-se-focus", "title": "탐구 · 꽃을 또렷하게", "guide": "꽃을 끌고 수정체 두께를 바꿔 또렷하게 만들어요.", "target": {"text": "먼 곳과 가까운 곳에서 또렷하게 만들어 기록하기"}, "ok": v => !!(v && v.n >= 2)},
  "q-bright": {"type": "choice", "title": "확인 문제 · 그늘에서 햇빛으로", "guide": "그늘에 있던 사람이 햇빛이 비치는 곳으로 나갔을 때, 눈에서 일어나는 변화로 옳은 것은?", "choices": ["① 홍채가 축소되면서 동공이 커진다", "② 홍채가 확장되면서 동공이 작아진다", "③ 홍채는 그대로이고 동공만 작아진다", "④ 수정체가 얇아지면서 동공이 커진다"], "a": 1},
  "q-near": {"type": "choice", "title": "확인 문제 · 먼 산과 책", "guide": "창밖의 먼 산을 보다가 손에 든 책의 글씨를 볼 때, 눈에서 일어나는 변화는?", "choices": ["① 수정체가 두꺼워진다", "② 수정체가 얇아진다", "③ 눈알이 앞뒤로 길어진다", "④ 망막이 수정체 쪽으로 다가온다"], "a": 0},
  "q-both": {"type": "choice", "title": "확인 문제 · 밝기와 거리", "guide": "밝은 곳에서 먼 곳의 간판을 보다가, 어두운 곳에 들어와 가까이 있는 사진을 본다. 눈의 변화는?", "choices": ["① 동공이 작아지고 수정체가 얇아진다", "② 동공이 작아지고 수정체가 두꺼워진다", "③ 동공이 커지고 수정체가 두꺼워진다", "④ 동공이 커지고 수정체가 얇아진다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 밝으면 동공이 작아지고 어두우면 커진다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 동공이 스스로 바뀌는 줄 알았는데 홍채의 크기가 달라지는 것이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 가까운 글씨가 잘 안 보이는 눈은 왜 그럴까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
