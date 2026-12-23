// 빛과 파동 3차시 「거울 속 모습」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223u1';

export const LESSON_ID = 'light-3';
export const LESSON_TITLE = '빛과 파동 3차시 · 거울 속 모습';

const OX = [{"t": "평면거울에 비친 모습은 거울 면 위에 붙어 있는 것처럼 보인다.", "a": false}, {"t": "평면거울에서 물체가 멀어지면 상의 실제 크기가 작아진다.", "a": false}, {"t": "평면거울에서 상까지의 거리는 물체까지의 거리와 같다.", "a": true}, {"t": "거울 뒤에는 실제로 빛이 지나가는 물체가 있다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light3': {"type": "predict", "title": "예상하기 · 거울 속 모습은 어떨까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "거울 10 cm 앞의 인형. 거울 속 인형은 어디에 있는 것처럼 보일까?", "options": ["거울 면", "거울 뒤 10 cm", "거울 뒤 20 cm"], "a": ["거울 뒤 10 cm"]}, {"k": "B", "t": "인형을 거울에서 더 멀리 옮기면, 상의 실제 크기는?", "options": ["작아진다", "그대로다", "커진다"], "a": ["그대로다"]}, {"k": "C", "t": "보는 눈의 위치를 옮기면, 상이 있는 자리는?", "options": ["눈을 따라 움직인다", "그대로다"], "a": ["그대로다"]}]},
  "sim-glass": {"type": "sim-lt-glass", "title": "실험 · 상의 자리 찾기", "guide": "불을 안 켠 초 (나)를 끌어 거울에 비친 (가)와 겹쳐요. (가)를 옮겨 여러 번 해 봐요.", "target": {"text": "서로 다른 자리에서 두 번 이상 겹치기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-rays": {"type": "sim-lt-rays", "title": "실험 · 빛의 길과 상", "guide": "거울 위의 노란 점을 끌어 빛을 두 눈에 보낸 뒤, 거울 뒤로 늘여 봐요.", "target": {"text": "두 눈에 빛을 보내고 늘인 선 보기"}, "ok": v => !!(v && v.n >= 3)},
  "q-dist": {"type": "choice", "title": "확인 문제 · 물체와 상 사이", "guide": "평면거울에서 30 cm 앞에 곰 인형을 놓았다. 곰 인형과 상 사이의 거리는?", "choices": ["① 15 cm", "② 30 cm", "③ 60 cm", "④ 90 cm"], "a": 2},
  "q-size": {"type": "choice", "title": "확인 문제 · 멀어질 때의 상", "guide": "평면거울 앞의 물체를 거울에서 더 멀리 옮길 때에 대한 설명으로 옳은 것은?", "choices": ["① 상의 크기는 그대로이고, 상도 거울에서 멀어져요", "② 상의 크기가 작아지고, 거울 면에 남아요", "③ 상의 크기가 커지고, 거울에 가까워져요"], "a": 0},
  "q-why": {"type": "choice", "title": "확인 문제 · 상이 생기는 까닭", "guide": "거울 속 물체가 거울 뒤에 있는 것처럼 보이는 까닭은?", "choices": ["① 빛이 거울을 뚫고 뒤쪽에서 나오기 때문이에요", "② 눈에서 나온 빛이 거울 뒤까지 가기 때문이에요", "③ 눈은 반사한 빛이 곧게 온 것으로 느끼기 때문이에요"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 상은 거울 뒤 같은 거리에 있는 것처럼 보여요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 상이 거울 면에 붙어 있는 것이 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 숟가락에 비친 얼굴은 왜 다를까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
