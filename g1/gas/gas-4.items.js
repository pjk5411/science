// 4차시 「생활 속 압력과 부피」에서 학생 기기로 보내는 활동과 정답 (tools/build_gas.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'gas-4';
export const LESSON_TITLE = '기체의 성질 4차시 · 생활 속 압력과 부피';

const OX = [{"t": "과자 봉지를 높은 산 위로 가져가면 부풀어 오른다.", "a": true}, {"t": "공기 침대에 누우면 침대 속 기체의 부피가 늘어난다.", "a": false}, {"t": "잠수부가 내뿜은 공기 방울은 위로 올라갈수록 작아진다.", "a": false}, {"t": "찌그러진 탁구공이 뜨거운 물에서 펴지는 것은 보일 법칙의 예이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-wrap": {"type": "predict", "title": "예상하기 · 눌린 뽁뽁이", "guide": "뽁뽁이에 물건이 부딪혀 눌렸을 때를 생각해 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "뽁뽁이 속 기체의 부피는", "options": ["늘어난다", "줄어든다", "같다"], "a": ["줄어든다"]}, {"k": "B", "t": "뽁뽁이 속 기체의 압력은", "options": ["커진다", "작아진다", "같다"], "a": ["커진다"]}]},
  "sim-bubble": {"type": "sim-bubble", "title": "실험 · 바닷속 공기 방울", "guide": "공기 방울이 출발하는 깊이를 바꿔 가며 수면에서 공기 방울의 크기를 비교하세요.", "target": {"text": "수면에 도착한 공기 방울의 부피가 처음의 2배 이상이 되게 해요"}, "ok": (v) => v.d >= 10},
  "predict-sort": {"type": "predict", "title": "분류하기 · 보일 법칙일까?", "guide": "압력이 변해서 기체의 부피가 달라지는 현상이면 「보일 법칙」, 아니면 「아니다」를 고르세요.", "cards": [{"k": "A", "t": "높은 산에서 과자 봉지가 부푼다", "options": ["보일 법칙", "아니다"], "a": ["보일 법칙"]}, {"k": "B", "t": "찌그러진 탁구공이 뜨거운 물에서 펴진다", "options": ["보일 법칙", "아니다"], "a": ["아니다"]}, {"k": "C", "t": "공기 침대에 누우면 침대가 눌린다", "options": ["보일 법칙", "아니다"], "a": ["보일 법칙"]}, {"k": "D", "t": "여름에 자전거 타이어가 팽팽해진다", "options": ["보일 법칙", "아니다"], "a": ["아니다"]}]},
  "q-life": {"type": "choice", "title": "확인 문제 · 생활 속 보일 법칙", "guide": "기체의 압력과 부피 관계를 확인할 수 있는 현상이 아닌 것은?", "choices": ["① 고무공에 사람이 앉으면 공이 찌그러진다.", "② 비행기 안에서 과자 봉지가 부푼다.", "③ 공기 방울이 수면으로 올라갈수록 커진다.", "④ 찌그러진 탁구공을 뜨거운 물에 넣으면 펴진다."], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 기체 입자가 벽에 충돌해서 압력이 생긴다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 풍선을 냉동실에 넣으면 어떻게 될까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
