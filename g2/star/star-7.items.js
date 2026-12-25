// 별과 우주 7차시 「멀어지는 은하들」에서 학생 기기로 보내는 활동과 정답 (g2/star/tools/build_star.py 가 g2/star/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'star-7';
export const LESSON_TITLE = '별과 우주 7차시 · 멀어지는 은하들';

const OX = [{"t": "우주에는 우리은하 말고도 수많은 은하가 있다.", "a": true}, {"t": "멀리 있는 은하들은 서로의 거리가 변하지 않는다.", "a": false}, {"t": "우리은하만 가만히 있고 다른 은하들만 움직인다.", "a": false}, {"t": "은하 사이가 멀어지면 은하 하나하나도 같은 비율로 커진다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-star7': {"type": "predict", "title": "예상하기 · 풍선에 붙임딱지를 붙이고 불면?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "풍선을 크게 불면 딱지 사이의 거리는?", "options": ["모두 똑같은 길이만큼 늘어난다", "멀던 사이일수록 더 많이 늘어난다"], "a": ["멀던 사이일수록 더 많이 늘어난다"]}, {"k": "B", "t": "다른 딱지에 올라가서 보면?", "options": ["거기서도 다른 딱지가 멀어진다", "다른 딱지가 그 딱지로 모인다"], "a": ["거기서도 다른 딱지가 멀어진다"]}, {"k": "C", "t": "은하가 계속 멀어졌다면 옛날에는?", "options": ["지금보다 가까웠다", "지금과 같았다"], "a": ["지금보다 가까웠다"]}]},
  "sim-balloon": {"type": "sim-sr-balloon", "title": "탐구 · 풍선 불고 거리 재기", "guide": "손잡이로 풍선 크기를 바꾸고 [거리 재기]를 눌러요.", "target": {"text": "기준 딱지 두 개를 두 크기에서 재기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-view": {"type": "sim-sr-view", "title": "탐구 · 다른 은하에서 보기", "guide": "은하를 고르고 시간 손잡이를 끈 뒤 [기록하기]를 눌러요.", "target": {"text": "은하 세 곳에서 보기"}, "ok": v => !!(v && v.n >= 3)},
  "q-model": {"type": "choice", "title": "확인 문제 · 풍선 모형 읽기", "guide": "풍선 모형에서 우주와 은하에 해당하는 것을 바르게 짝 지은 것은?", "choices": ["① 우주: 풍선 속 공기, 은하: 붙임딱지", "② 우주: 풍선의 표면, 은하: 붙임딱지", "③ 우주: 풍선 전체, 은하: 풍선 매듭", "④ 우주: 붙임딱지, 은하: 풍선의 표면"], "a": 1},
  "q-far": {"type": "choice", "title": "확인 문제 · 거리 변화 비교", "guide": "풍선을 불었더니 딱지 A–B 거리는 2 cm에서 4 cm로, A–C 거리는 5 cm에서 10 cm로 변했다. 옳은 것은?", "choices": ["① 두 거리는 똑같은 길이만큼 늘었다", "② A에서 더 멀던 C가 더 많이 멀어졌다", "③ B는 A에 가까워졌다", "④ 늘어난 까닭은 딱지가 커졌기 때문이다"], "a": 1},
  "q-center": {"type": "choice", "title": "확인 문제 · 해석하기", "guide": "우리은하에서 보면 먼 은하들이 대부분 우리에게서 멀어진다. 이 관측의 해석으로 옳은 것은?", "choices": ["① 우리은하가 우주의 중심이라는 뜻이다", "② 다른 은하에서 보아도 먼 은하들은 멀어져 보인다", "③ 은하들이 커지면서 서로 밀어낸다", "④ 모든 은하는 예외 없이 서로 멀어진다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 어느 은하에서 보아도 먼 은하들은 멀어져요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 풍선 속이 우주인 줄 알았는데 표면이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 우주는 앞으로도 계속 팽창할까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
