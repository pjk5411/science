// 빛과 파동 7차시 「파동의 발생」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223s1';

export const LESSON_ID = 'light-7';
export const LESSON_TITLE = '빛과 파동 7차시 · 파동의 발생과 전달';

const OX = [{"t": "흔들림이 퍼져 나갈 때 물이나 줄도 그 흔들림을 따라 멀리 이동한다.", "a": false}, {"t": "소리를 전달할 수 있는 물질은 공기뿐이다.", "a": false}, {"t": "1초 동안 진동하는 횟수를 진동수라고 한다.", "a": true}, {"t": "지진이 나면 지진이 난 곳의 흙이 먼 마을까지 옮겨 간다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light7': {"type": "predict", "title": "예상하기 · 리본은 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "리본을 묶은 용수철의 끝을 흔들면 리본은?", "options": ["흔들림을 따라 끝까지 간다", "제자리에서 흔들린다"], "a": ["제자리에서 흔들린다"]}, {"k": "B", "t": "물결이 지나갈 때 물에 뜬 공은?", "options": ["물결에 실려 멀리 간다", "제자리에서 오르내린다"], "a": ["제자리에서 오르내린다"]}, {"k": "C", "t": "용수철을 더 큰 폭으로 흔들면?", "options": ["리본이 흔들리는 폭이 커진다", "리본이 앞으로 나아간다"], "a": ["리본이 흔들리는 폭이 커진다"]}]},
  "sim-rope": {"type": "sim-lt-rope", "title": "실험 · 용수철 흔들기", "guide": "단추를 누르거나 손을 끌어 흔들고, 리본을 살펴봐요.", "target": {"text": "두 가지 넘게 흔들어 기록하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-meas": {"type": "sim-lt-meas", "title": "실험 · 파동 재기", "guide": "점 가, 나를 끌어 놓아 파장과 진폭을 찾아요.", "target": {"text": "파장과 진폭 찾기"}, "ok": v => !!(v && v.n >= 2)},
  "q-ball": {"type": "choice", "title": "확인 문제 · 물에 뜬 공", "guide": "오른쪽으로 퍼지는 물결이 물에 뜬 공을 지나갈 때, 공의 움직임으로 알맞은 것은?", "choices": ["① 물결과 함께 오른쪽으로 계속 간다", "② 제자리에서 위아래로 흔들린다", "③ 전혀 움직이지 않는다"], "a": 1},
  "q-size": {"type": "choice", "title": "확인 문제 · 진폭 찾기", "guide": "어떤 파동에서 마루와 골의 높이 차이가 10 cm, 이웃한 마루 사이의 거리가 40 cm이다. 진폭은?", "choices": ["① 5 cm", "② 10 cm", "③ 40 cm"], "a": 0},
  "q-medium": {"type": "choice", "title": "확인 문제 · 지진파의 매질", "guide": "지진파를 전달하는 매질은?", "choices": ["① 공기", "② 물", "③ 땅"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 파동이 지나가도 매질은 제자리에 있어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 마루에서 골까지가 진폭인 줄 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 파동으로 무엇을 보낼 수 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
