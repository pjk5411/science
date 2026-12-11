// 태양계 6차시 「공전과 별자리 변화」에서 학생 기기로 보내는 활동과 정답 (solar/tools/build_solar.py 가 solar/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r6';

export const LESSON_ID = 'solar-6';
export const LESSON_TITLE = '태양계 6차시 · 지구의 공전과 별자리의 변화';

const OX = [{"t": "지구는 태양 둘레를 1년에 한 바퀴 공전한다.", "a": true}, {"t": "태양은 별자리 사이를 하루에 약 15°씩 이동하는 것처럼 보인다.", "a": false}, {"t": "한밤중 남쪽 하늘에는 태양이 있는 방향의 별자리가 보인다.", "a": false}, {"t": "계절마다 밤하늘에 보이는 별자리가 다른 것은 지구가 공전하기 때문이다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 계절마다 별자리가 바뀌는 까닭은?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "태양은 별자리 사이를 하루에 약", "options": ["1°씩", "15°씩", "30°씩"], "a": ["1°씩"]}, {"k": "B", "t": "한밤중 남쪽 하늘에 보이는 별자리는", "options": ["태양 쪽 별자리", "태양 반대쪽 별자리", "늘 같은 별자리"], "a": ["태양 반대쪽 별자리"]}, {"k": "C", "t": "같은 시각에 본 별자리는 날마다", "options": ["조금씩 서쪽으로", "조금씩 동쪽으로", "그대로"], "a": ["조금씩 서쪽으로"]}]},
  "q-zod": {"type": "choice", "title": "확인 문제 · 한밤중에 보이는 별자리", "guide": "지구가 그림의 위치에 있을 때 한밤중 남쪽 하늘의 별자리는?", "choices": ["① 궁수자리", "② 처녀자리", "③ 쌍둥이자리", "④ 물고기자리"], "a": 2},
  "q-month": {"type": "choice", "title": "확인 문제 · 태양의 연주 운동", "guide": "오늘 태양은 물고기자리 쪽. 3개월 뒤 태양은 어느 별자리 쪽에 있을까?", "choices": ["① 양자리", "② 쌍둥이자리", "③ 염소자리", "④ 사자자리"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 여름밤에 오리온자리가 안 보이는 것은 태양 쪽에 있기 때문이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 같은 시각의 별자리는 한 달에 약 30° 서쪽으로 옮겨 간다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 내 생일에 태양은 어느 별자리에 있을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
