// 태양계 4차시 「태양 활동과 지구」에서 학생 기기로 보내는 활동과 정답 (solar/tools/build_solar.py 가 solar/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'solar-4';
export const LESSON_TITLE = '태양계 4차시 · 태양의 활동이 지구에 미치는 영향';

const OX = [{"t": "태양 활동이 활발해지면 흑점 수가 많아진다.", "a": true}, {"t": "태양풍은 태양에서 방출되는 입자의 흐름이다.", "a": true}, {"t": "태양 활동이 활발해지면 오로라를 보기 더 어려워진다.", "a": false}, {"t": "태양에서 폭발이 일어나면 그 영향이 모두 8분 만에 지구에 도착한다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 태양 활동이 활발해지면?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "태양 활동이 활발해지면 흑점 수는", "options": ["많아진다", "적어진다", "변하지 않는다"], "a": ["많아진다"]}, {"k": "B", "t": "태양 폭발 뒤 지구에 가장 먼저 도착하는 것은", "options": ["빛", "고에너지 입자", "코로나 물질"], "a": ["빛"]}, {"k": "C", "t": "오로라가 자주 보이는 곳은", "options": ["적도 지방", "고위도 지방", "어디나 같다"], "a": ["고위도 지방"]}]},
  "q-active": {"type": "choice", "title": "확인 문제 · 태양 활동이 활발할 때", "guide": "태양 활동이 활발한 시기에 태양에서 나타나는 현상으로 옳지 않은 것은?", "choices": ["① 흑점 수가 많아진다.", "② 코로나의 크기가 커진다.", "③ 태양풍이 약해진다.", "④ 홍염과 플레어가 자주 발생한다."], "a": 2},
  "q-cycle": {"type": "choice", "title": "확인 문제 · 흑점 수 그래프", "guide": "흑점 수 그래프에서 태양 활동이 더 활발했던 시기와 그때 지구의 일은?", "choices": ["① (가), 오로라가 더 자주 생긴다.", "② (가), 북극 항로 비행이 더 안전하다.", "③ (나), 오로라가 더 자주 생긴다.", "④ (나), 무선 통신이 더 안정적이다."], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 흑점이 많을수록 태양 활동이 활발하다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 태양에서 폭발이 일어나도 입자가 오는 데 시간이 걸려서 대비할 수 있다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 우리나라에서도 오로라를 볼 수 있을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
