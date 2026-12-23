// 빛과 파동 8차시 「파동의 쓰임」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223y1';

export const LESSON_ID = 'light-8';
export const LESSON_TITLE = '빛과 파동 8차시 · 파동이 실어 나르는 것';

const OX = [{"t": "파동이 지나가도 멈춰 있던 물체에는 아무 일도 생기지 않는다.", "a": false}, {"t": "소리는 공기를 모두 뺀 곳에서도 전달된다.", "a": false}, {"t": "지진파를 살펴보면 지진에 대해 알아낼 수 있다.", "a": true}, {"t": "음식을 데우는 기계에도 파동이 쓰인다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light8': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "멀리서 만든 물결이 멈춰 있던 배에 닿으면?", "options": ["배가 흔들린다", "배는 그대로 멈춰 있다"], "a": ["배가 흔들린다"]}, {"k": "B", "t": "배에서 아래로 보낸 소리가 바다 바닥에 닿으면?", "options": ["되돌아온다", "바닥에서 모두 사라진다"], "a": ["되돌아온다"]}, {"k": "C", "t": "공기를 모두 뺀 통 속 스피커의 소리는 밖에서?", "options": ["잘 들린다", "들리지 않는다"], "a": ["들리지 않는다"]}]},
  "sim-float": {"type": "sim-lt-float", "title": "실험 · 물결과 배", "guide": "살살, 세게 흔들어 멀리 있는 배를 살펴봐요.", "target": {"text": "두 가지 세기로 흔들기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-echo": {"type": "sim-lt-echo", "title": "실험 · 바다 속 알아내기", "guide": "배를 옮겨 가며 신호를 보내요.", "target": {"text": "여섯 곳에서 재기"}, "ok": v => !!(v && v.n >= 6)},
  "q-energy": {"type": "choice", "title": "확인 문제 · 에너지 이용", "guide": "파동의 에너지를 주로 이용하는 예는?", "choices": ["① 전자레인지로 음식 데우기", "② 어군 탐지기로 물고기 찾기", "③ 휴대 전화로 통화하기"], "a": 0},
  "q-echo": {"type": "choice", "title": "확인 문제 · 바다 깊이", "guide": "배에서 아래로 보낸 신호가 되돌아오는 데 가 지점에서는 2초, 나 지점에서는 1초가 걸렸다. 더 깊은 곳은? (시간은 예시)", "choices": ["① 가 지점", "② 나 지점", "③ 두 곳은 같다"], "a": 0},
  "q-jar": {"type": "choice", "title": "확인 문제 · 진공과 소리", "guide": "소리가 나는 스피커를 통에 넣고 공기를 빼면 소리가 점점 들리지 않는 까닭은?", "choices": ["① 스피커가 진동을 멈춰서", "② 소리를 전달할 매질이 줄어서", "③ 통이 더 두꺼워져서"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 파동이 무언가를 실어 나른다는 걸 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 소리도 되돌아온다는 게 신기했어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 소리마다 왜 다르게 들릴까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
