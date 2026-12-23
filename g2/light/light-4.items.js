// 빛과 파동 4차시 「거울과 렌즈」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223y1';

export const LESSON_ID = 'light-4';
export const LESSON_TITLE = '빛과 파동 4차시 · 거울과 렌즈';

const OX = [{"t": "거울과 렌즈는 모두 빛의 반사를 이용한다.", "a": false}, {"t": "도로 안전 거울에는 실제보다 작은 모습이 보인다.", "a": true}, {"t": "돋보기로 보면 멀리 있는 것도 언제나 크게 보인다.", "a": false}, {"t": "근시용 안경알은 가운데가 가장자리보다 얇다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light4': {"type": "predict", "title": "예상하기 · 어떤 모습으로 보일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "도로 모퉁이의 안전 거울에 비친 차는?", "options": ["실제보다 크게", "실제와 같게", "실제보다 작게"], "a": ["실제보다 작게"]}, {"k": "B", "t": "화장용 확대 거울에 얼굴을 가까이 대면?", "options": ["크고 바로 선 모습", "작고 바로 선 모습", "거꾸로 선 모습"], "a": ["크고 바로 선 모습"]}, {"k": "C", "t": "돋보기로 아주 먼 창밖 풍경을 보면?", "options": ["크고 바로 선 모습", "작고 거꾸로 선 모습"], "a": ["작고 거꾸로 선 모습"]}]},
  "sim-sort": {"type": "sim-lt-sort", "title": "활동 · 거울과 렌즈 나누기", "guide": "카드를 끌어 모양에 맞는 칸에 넣어요.", "target": {"text": "다섯 개 이상 바르게 나누기"}, "ok": v => !!(v && v.n >= 5)},
  "sim-look": {"type": "sim-lt-look", "title": "실험 · 상의 특징 관찰", "guide": "거울·렌즈를 고르고 양초를 가까이, 멀리, 아주 멀리 끌어 봐요.", "target": {"text": "네 가지 이상 기록하기"}, "ok": v => !!(v && v.n >= 4)},
  "q-shape": {"type": "choice", "title": "확인 문제 · 렌즈의 모양", "guide": "가운데 부분이 가장자리보다 두꺼운 렌즈는?", "choices": ["① 볼록 렌즈", "② 오목 렌즈", "③ 볼록 거울"], "a": 0},
  "q-use": {"type": "choice", "title": "확인 문제 · 넓게 보는 거울", "guide": "굽은 도로에서 넓은 범위를 비춰 볼 때 알맞은 거울은?", "choices": ["① 평면거울", "② 볼록 거울", "③ 오목 거울"], "a": 1},
  "q-image": {"type": "choice", "title": "확인 문제 · 항상 작고 바로", "guide": "거리에 관계없이 항상 물체보다 작고 바로 선 상이 보이는 것끼리 짝 지은 것은?", "choices": ["① 볼록 거울, 볼록 렌즈", "② 오목 거울, 오목 렌즈", "③ 볼록 거울, 오목 렌즈", "④ 오목 거울, 볼록 렌즈"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 거울과 렌즈는 모양에 따라 상이 달라요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 돋보기가 늘 크게 보이는 것은 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 왜 거꾸로 보이는지 궁금해요."}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
