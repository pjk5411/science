// 양자역학 14차시 「벨 부등식」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험·게임)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-14';
export const LESSON_TITLE = '양자역학 14차시 · 벨 부등식';
export const ITEMS = {
  'q-max': { type: 'choice', title: '확인 문제 · 답안지의 한계', guide: '세 약속을 지키는 답안지(섞기 포함)로 네 조건을 맞힌 평균은 최대 몇 %일까요?', choices: ["① 75%", "② 85%", "③ 100%", "④ 50%"], a: 0 },
  'q-quant': { type: 'choice', title: '확인 문제 · 얽힌 쌍의 값', guide: '얽힌 광자 쌍으로 같은 네 조건을 재면 평균은 약 몇 %일까요?', choices: ["① 약 85%", "② 약 75%", "③ 약 50%", "④ 약 100%"], a: 0 },
  'q-broken': { type: 'choice', title: '확인 문제 · 넘었다는 뜻', guide: '얽힌 쌍이 답안지의 한계 75%를 넘었어요. 이것은 무슨 뜻일까요?', choices: ["① 세 가정을 함께 지키는 모형은 안 된다.", "② 얽힌 광자가 빠른 신호를 보낸다.", "③ 모든 숨은 변수 이론이 틀렸다.", "④ 컴퓨터 모의실험이 틀렸다."], a: 0 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
