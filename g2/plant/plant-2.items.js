// 식물과 에너지 2차시 「광합성에 영향을 주는 조건」에서 학생 기기로 보내는 활동과 정답 (g2/plant/tools/build_plant.py 가 g2/plant/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'plant-2';
export const LESSON_TITLE = '식물과 에너지 2차시 · 광합성에 영향을 미치는 환경요인';

const OX = [{"t": "빛이 셀수록 광합성량은 끝없이 늘어난다.", "a": false}, {"t": "공기 중 이산화 탄소의 농도는 광합성량에 영향을 준다.", "a": true}, {"t": "온도가 높을수록 광합성은 언제나 더 활발하다.", "a": false}, {"t": "빛만 알맞으면 다른 조건과 상관없이 광합성이 가장 활발하다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-plant2': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "잎에 비추는 빛을 점점 세게 하면 광합성량은?", "options": ["끝없이 늘어난다", "늘다가 일정해진다", "변하지 않는다"], "a": ["늘다가 일정해진다"]}, {"k": "B", "t": "온도를 점점 높이면 광합성량은?", "options": ["계속 늘어난다", "늘다가 일정해진다", "늘다가 급격히 줄어든다"], "a": ["늘다가 급격히 줄어든다"]}, {"k": "C", "t": "광합성이 얼마나 일어났는지 비교하려면 무엇을 잴까?", "options": ["같은 시간 동안 늘어난 산소", "잎의 넓이", "용기의 무게"], "a": ["같은 시간 동안 늘어난 산소"]}]},
  "sim-pl-light": {"type": "sim-pl-light", "title": "탐구 · 빛의 세기와 광합성", "guide": "LED 등을 끌어 세기를 바꾸며 5분씩 재요.", "target": {"text": "서로 다른 세기 네 번 재기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-pl-cdo": {"type": "sim-pl-cdo", "title": "탐구 · 이산화 탄소 농도와 광합성", "guide": "농도를 바꾸며 5분씩 재요.", "target": {"text": "서로 다른 농도 네 번 재기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-pl-temp": {"type": "sim-pl-temp", "title": "탐구 · 온도와 광합성", "guide": "온도를 바꾸며 5분씩 재요.", "target": {"text": "서로 다른 온도 네 번 재기"}, "ok": v => !!(v && v.n >= 4)},
  "q-graph": {"type": "choice", "title": "확인 문제 · 빛의 세기", "guide": "다른 조건이 알맞을 때, 빛의 세기를 점점 세게 하면 광합성량은 어떻게 될까요?", "choices": ["① 처음부터 끝까지 일정하다", "② 끝없이 계속 늘어난다", "③ 늘다가 어느 정도 이상이면 일정하다", "④ 늘다가 어느 정도 이상이면 0이 된다"], "a": 2},
  "q-same": {"type": "choice", "title": "확인 문제 · 실험 설계", "guide": "「온도가 높아지면 광합성량이 달라질 것이다」를 확인하는 실험에서 다르게 해야 할 조건은?", "choices": ["① 빛의 세기", "② 이산화 탄소의 농도", "③ 잎의 종류와 양", "④ 온도"], "a": 3},
  "q-cloud": {"type": "choice", "title": "확인 문제 · 생활 속 광합성", "guide": "흐리거나 비 오는 날이 많으면 농작물 생산량이 줄어드는 까닭으로 가장 알맞은 것은?", "choices": ["① 빛이 약해 광합성량이 줄어서", "② 흙 속의 양분이 모두 없어져서", "③ 공기 중 이산화 탄소가 사라져서", "④ 재료인 빛이 잎에 쌓이지 않아서"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 빛이 셀수록 광합성량이 늘다가 일정해져요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 더울수록 좋은 줄 알았는데 너무 뜨거우면 줄었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 온실은 이 조건들을 어떻게 맞출까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
