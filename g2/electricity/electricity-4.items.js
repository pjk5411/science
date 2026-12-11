// 전기 4차시 「전류·전압·저항」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r6';

export const LESSON_ID = 'electricity-4';
export const LESSON_TITLE = '전기와 자기 4차시 · 전류, 전압, 저항 사이의 관계';

const OX = [{"t": "전구에 걸리는 전압이 커지면 전류의 세기도 커진다.", "a": true}, {"t": "같은 전압을 걸었을 때 니크롬선이 길수록 전류의 세기는 커진다.", "a": false}, {"t": "전류의 흐름을 방해하는 정도를 저항이라고 한다.", "a": true}, {"t": "저항의 단위는 V(볼트)이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-ohm1': {"type": "predict", "title": "예상하기 · 전압이 커지면 전류는 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "니크롬선에 걸리는 전압을 점점 높이면 전류의 세기는", "options": ["커진다", "작아진다", "그대로이다"], "a": ["커진다"]}, {"k": "B", "t": "전압이 2배가 되면 전류의 세기는", "options": ["그대로이다", "2배가 된다", "4배가 된다"], "a": ["2배가 된다"]}, {"k": "C", "t": "같은 전압을 걸었을 때 짧은 니크롬선의 전류는 긴 니크롬선보다", "options": ["크다", "작다", "같다"], "a": ["크다"]}]},
  "sim-bench": {"type": "sim-bench", "title": "탐구 · 전압을 바꾸며 전류 측정하기", "guide": "긴 니크롬선과 짧은 니크롬선에서 전압을 조금씩 높이며 전류를 기록하고 「제출」을 눌러요.", "target": {"text": "두 니크롬선에서 전압을 높여 가며 전류를 기록해 그래프를 그려요"}, "ok": v => !!(v && v.saw && v.saw.long && v.saw.short)},
  "q-prop": {"type": "choice", "title": "확인 문제 · 전압과 전류", "guide": "저항이 일정한 니크롬선에 걸리는 전압이 3배가 되면 전류의 세기는?", "choices": ["① 그대로이다.", "② 3배가 된다.", "③ 1/3배가 된다.", "④ 9배가 된다."], "a": 1},
  "q-graph": {"type": "choice", "title": "확인 문제 · 그래프 읽기", "guide": "그림은 길이가 다른 니크롬선 A, B에 전압을 걸어 전류를 측정한 그래프이다. 길이가 더 긴 것은?", "choices": ["① A", "② B", "③ 길이가 같다.", "④ 알 수 없다."], "a": 1},
  "q-cause": {"type": "choice", "title": "확인 문제 · 저항이 생기는 까닭", "guide": "전류가 흐를 때 저항이 생기는 까닭으로 옳은 것은?", "choices": ["① 이동하는 전자가 원자와 충돌하기 때문이다.", "② 전류가 흐르면 전자가 사라지기 때문이다.", "③ 전자가 원자핵과 합쳐지기 때문이다.", "④ 전지가 전자를 흡수하기 때문이다."], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 회로에 흐르는 전류의 세기는 전압에 비례하고, 저항이 클수록 작아진다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 전압만 크면 전류가 커진다고 생각했는데, 저항에 따라서도 달라진다는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 전류, 전압, 저항 사이에는 어떤 식이 있을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
