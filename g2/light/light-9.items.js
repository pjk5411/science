// 빛과 파동 9차시 「소리의 관찰」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson9.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223v1';

export const LESSON_ID = 'light-9';
export const LESSON_TITLE = '빛과 파동 9차시 · 소리를 눈으로 보기';

const OX = [{"t": "소리가 날 때 소리를 내는 물체는 떨린다.", "a": true}, {"t": "큰 소리와 높은 소리는 같은 뜻이다.", "a": false}, {"t": "빠르게 떨릴수록 1초 동안 떨리는 횟수가 적다.", "a": false}, {"t": "마이크와 분석 앱을 쓰면 소리를 화면의 모양으로 볼 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light9': {"type": "predict", "title": "예상하기 · 화면은 어떻게 달라질까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "같은 음을 더 세게 내면 화면의 모양은?", "options": ["위아래 폭이 커진다", "더 촘촘해진다"], "a": ["위아래 폭이 커진다"]}, {"k": "B", "t": "더 높은 음을 내면 화면의 모양은?", "options": ["더 촘촘해진다", "위아래 폭만 커진다"], "a": ["더 촘촘해진다"]}, {"k": "C", "t": "다른 악기로 같은 음을 같은 세기로 내면?", "options": ["모양이 다르다", "완전히 똑같다"], "a": ["모양이 다르다"]}]},
  "sim-count": {"type": "sim-lt-count", "title": "실험 · 1초 세기", "guide": "빠르기를 골라 1초 동안 몇 번 떨리는지 세어 봐요.", "target": {"text": "두 가지 넘게 재기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-scope": {"type": "sim-lt-scope", "title": "실험 · 소리 분석", "guide": "한 가지만 바꿔 소리를 내고 모양을 비교해요.", "target": {"text": "세 가지를 하나씩 바꿔 비교"}, "ok": v => !!(v && v.n >= 3)},
  "q-hz": {"type": "choice", "title": "확인 문제 · 횟수 구하기", "guide": "기타 줄의 한 점이 2초 동안 200번 진동했다. 이 줄의 진동수는?", "choices": ["① 100 Hz", "② 200 Hz", "③ 400 Hz"], "a": 0},
  "q-graph": {"type": "choice", "title": "확인 문제 · 그래프 읽기", "guide": "소리 분석 화면에서 (가)와 (나)는 위아래 폭이 같고, 같은 시간 동안 (가)는 2번, (나)는 4번 되풀이된다. 옳은 것은?", "choices": ["① 진폭은 같고 (나)의 진동수가 크다", "② 진동수는 같고 (나)의 진폭이 크다", "③ (가)와 (나)는 같은 소리다"], "a": 0},
  "q-inst": {"type": "choice", "title": "확인 문제 · 두 악기", "guide": "피아노와 바이올린으로 같은 음을 같은 세기로 냈다. 두 소리의 화면에서 주로 다른 것은?", "choices": ["① 1초 동안 진동하는 횟수", "② 위아래 폭", "③ 되풀이되는 곡선의 모양"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 소리를 모양으로 볼 수 있다는 걸 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 큰 소리와 높은 소리가 다르다는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 높은 소리는 왜 파장이 다를까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
