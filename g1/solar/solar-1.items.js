// 태양계 1차시 「태양계 구성 천체」에서 학생 기기로 보내는 활동과 정답 (solar/tools/build_solar.py 가 solar/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'solar-1';
export const LESSON_TITLE = '태양계 1차시 · 태양계 구성 천체';

const OX = [{"t": "태양계를 이루는 천체는 모두 스스로 빛을 낸다.", "a": false}, {"t": "달은 지구 주위를 공전하는 위성이다.", "a": true}, {"t": "명왕성은 태양계의 아홉 번째 행성이다.", "a": false}, {"t": "혜성의 꼬리는 항상 혜성이 움직이는 방향의 뒤쪽으로 생긴다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 태양계 천체, 얼마나 알고 있나요?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "태양계에서 스스로 빛을 내는 천체는", "options": ["태양뿐이다", "태양과 행성", "태양과 혜성"], "a": ["태양뿐이다"]}, {"k": "B", "t": "달이 공전하는 중심 천체는", "options": ["지구", "태양", "목성"], "a": ["지구"]}, {"k": "C", "t": "태양을 축구공(지름 22 cm)만큼 줄이면 지구까지의 거리는", "options": ["약 2 m", "약 24 m", "약 240 m"], "a": ["약 24 m"]}]},
  "q-sat": {"type": "choice", "title": "확인 문제 · 행성 주위를 도는 천체", "guide": "행성 주위를 공전하는 천체끼리 짝 지은 것은?", "choices": ["① 명왕성, 세레스", "② 달, 이오", "③ 명왕성, 달", "④ 세레스, 핼리 혜성"], "a": 1},
  "q-comet": {"type": "choice", "title": "확인 문제 · 혜성 꼬리의 방향", "guide": "혜성이 태양 가까이에서 움직일 때, 꼬리가 생기는 방향은?", "choices": ["① ㄱ (태양 쪽)", "② ㄴ (태양 반대쪽)", "③ ㄷ (움직이는 방향의 뒤쪽)", "④ ㄹ (움직이는 방향의 앞쪽)"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 태양계에서 스스로 빛을 내는 천체는 태양뿐이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 명왕성이 행성인 줄 알았는데 왜소 행성이었다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 혜성의 꼬리는 왜 태양 반대쪽으로 생길까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
