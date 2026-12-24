// 양자역학 16차시 「양자 암호」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험·게임)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-16';
export const LESSON_TITLE = '양자역학 16차시 · 양자 암호';
export const ITEMS = {
  'q-same': { type: 'choice', title: '확인 문제 · 같은 기준인데 다르게', guide: 'A와 B가 같은 기준으로 보내고 받았는데 B의 결과가 A의 비트와 달랐어요. 알맞은 설명은?', choices: ['① 도청자가 광자를 재서 상태를 바꿨을 수 있다.', '② 광자가 빛보다 빠르게 신호를 보냈다.', '③ 반드시 도청자 때문이다.', '④ A가 몰래 마음을 바꿨다.'], a: 0 },
  'q-rate': { type: 'choice', title: '확인 문제 · 달라지는 비율', guide: '도청자가 기준을 아무거나 골라 재고 다시 보내요. 같은 기준으로 받은 결과 중 얼마가 달라질까요?', choices: ['① 0%', '② 약 25%', '③ 약 50%', '④ 약 75%'], a: 1 },
  'q-ent': { type: 'choice', title: '확인 문제 · 얽힌 쌍으로 확인', guide: '얽힌 쌍으로 14차시의 점수를 재는데 도청자가 한 광자를 재고 다시 보내면 점수는 어떻게 될까요?', choices: ['① 85%로 그대로다.', '② 75% 아래로 내려갈 수 있다.', '③ 100%가 된다.', '④ 도청자가 점수를 알려 준다.'], a: 1 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
