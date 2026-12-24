// 양자역학 15차시 「실제 실험」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험·게임)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-15';
export const LESSON_TITLE = '양자역학 15차시 · 실제 실험';
export const ITEMS = {
  'q-sim': { type: 'choice', title: '확인 문제 · 컴퓨터와 자연', guide: '14차시의 85%는 식으로 계산한 모의 값이에요. 자연이 정말 그런 값을 내는지는 어떻게 알 수 있을까요?', choices: ["① 실제로 재 봐야 안다.", "② 컴퓨터를 더 오래 돌리면 안다.", "③ 식이 맞아 보이면 재지 않아도 안다.", "④ 많은 사람이 믿으면 안다."], a: 0 },
  'q-miss': { type: 'choice', title: '확인 문제 · 놓친 광자', guide: '검출기가 광자를 많이 놓치고 잡힌 쌍만 세면, 왜 결론을 내기 어려울까요?', choices: ["① 놓칠 쪽을 고르는 답안지가 얽힘만큼 맞힐 수 있다.", "② 놓친 광자가 신호를 보낸다.", "③ 얽힘이 약해진다.", "④ 광자가 모두 사라진다."], a: 0 },
  'q-both': { type: 'choice', title: '확인 문제 · 둘 다 막은 실험', guide: '허점 두 개를 모두 막은 실험에서도 답안지의 한계가 깨졌어요. 이것이 말하는 것은 무엇일까요?', choices: ["① 한계가 깨진 것은 사실이고, 이유는 열린 문제이다.", "② 얽힌 광자가 신호를 보낸다는 것이 확인됐다.", "③ 모든 숨은 변수 이론이 틀렸다고 확인됐다.", "④ 아직 아무것도 알 수 없다."], a: 0 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
