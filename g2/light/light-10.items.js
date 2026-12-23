// 빛과 파동 10차시 「소리의 표현」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson10.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223y1';

export const LESSON_ID = 'light-10';
export const LESSON_TITLE = '빛과 파동 10차시 · 소리를 과학의 말로';

const OX = [{"t": "북을 세게 칠수록 더 높은 소리가 난다.", "a": false}, {"t": "실로폰의 짧은 막대는 긴 막대보다 높은 소리를 낸다.", "a": true}, {"t": "세기와 높낮이가 같으면 모든 악기 소리는 똑같이 들린다.", "a": false}, {"t": "소리의 특징은 파동의 모습으로 비교할 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light10': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "실로폰의 짧은 막대를 치면 긴 막대보다?", "options": ["높은 소리가 난다", "낮은 소리가 난다"], "a": ["높은 소리가 난다"]}, {"k": "B", "t": "같은 공기 속에서 높은 소리의 마루 사이 거리는?", "options": ["낮은 소리보다 짧다", "낮은 소리보다 길다"], "a": ["낮은 소리보다 짧다"]}, {"k": "C", "t": "같은 음을 '점점 세게' 연주하면 화면에서?", "options": ["위아래 폭이 점점 커진다", "되풀이 횟수가 점점 늘어난다"], "a": ["위아래 폭이 점점 커진다"]}]},
  "sim-bars": {"type": "sim-lt-bars", "title": "실험 · 막대 두드리기", "guide": "길이가 다른 막대를 두드려 마루 사이를 비교해요.", "target": {"text": "세 가지 넘게 비교"}, "ok": v => !!(v && v.n >= 3)},
  "sim-score": {"type": "sim-lt-score", "title": "실험 · 악보의 소리 그리기", "guide": "(나)를 보고 (가)와 (다)의 모양을 그려요.", "target": {"text": "두 모양 맞게 그리기"}, "ok": v => !!(v && v.n >= 2)},
  "q-loud": {"type": "choice", "title": "확인 문제 · 큰 소리", "guide": "같은 북을 세게 쳤을 때가 살살 쳤을 때보다 큰 것은?", "choices": ["① 진동수", "② 진폭", "③ 파형의 종류"], "a": 1},
  "q-pitch": {"type": "choice", "title": "확인 문제 · 음성 변조", "guide": "앱으로 낮은 목소리를 높은 목소리로 바꾸었다. 바뀐 소리의 파동은?", "choices": ["① 진폭이 커지고 파장이 길어진다", "② 진동수가 작아지고 파장이 짧아진다", "③ 진동수가 커지고 파장이 짧아진다"], "a": 2},
  "q-cry": {"type": "choice", "title": "확인 문제 · 울음소리 카드", "guide": "어떤 동물 울음소리를 분석하니 진동수는 작고 진폭은 컸다. 이 소리는?", "choices": ["① 낮고 큰 소리", "② 높고 큰 소리", "③ 낮고 작은 소리"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 세기와 높낮이를 구별할 수 있게 됐어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 막대가 짧으면 높은 소리가 난다는 게 신기했어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 내 목소리의 파형이 궁금해요."}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
