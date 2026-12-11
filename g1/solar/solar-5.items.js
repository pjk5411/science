// 태양계 5차시 「자전과 일주 운동」에서 학생 기기로 보내는 활동과 정답 (solar/tools/build_solar.py 가 solar/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r6';

export const LESSON_ID = 'solar-5';
export const LESSON_TITLE = '태양계 5차시 · 지구의 자전과 천체의 일주 운동';

const OX = [{"t": "태양이 동쪽에서 떠서 서쪽으로 지는 것은 지구가 자전하기 때문이다.", "a": true}, {"t": "지구는 동쪽에서 서쪽으로 자전한다.", "a": false}, {"t": "북쪽 하늘의 별들은 북극성을 중심으로 시계 반대 방향으로 돈다.", "a": true}, {"t": "별은 1시간에 약 30°씩 움직인다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 밤하늘의 별은 어떻게 움직여 보일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "남쪽 하늘의 별은", "options": ["동쪽에서 서쪽으로", "서쪽에서 동쪽으로", "움직이지 않는다"], "a": ["동쪽에서 서쪽으로"]}, {"k": "B", "t": "북쪽 하늘의 별이 도는 중심은", "options": ["북극성", "북두칠성", "달"], "a": ["북극성"]}, {"k": "C", "t": "별이 1시간 동안 움직이는 각도는", "options": ["약 1°", "약 15°", "약 90°"], "a": ["약 15°"]}]},
  "q-north": {"type": "choice", "title": "확인 문제 · 북쪽 하늘 별의 일주 운동", "guide": "북쪽 하늘 별의 자취에서 촬영한 시간과 별이 움직인 방향은?", "choices": ["① 2시간, 시계 방향", "② 3시간, 시계 반대 방향", "③ 3시간, 시계 방향", "④ 4시간, 시계 반대 방향"], "a": 1},
  "q-dir": {"type": "choice", "title": "확인 문제 · 방향별 일주 운동", "guide": "별의 자취가 오른쪽 아래로 비스듬히 내려가요. 어느 방향 하늘일까?", "choices": ["① 동쪽", "② 서쪽", "③ 남쪽", "④ 북쪽"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 별이 도는 것이 아니라 지구가 돌기 때문에 별이 움직여 보인다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 3시간 동안 별은 45° 움직인다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 남반구에서는 별이 어떻게 움직여 보일까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
