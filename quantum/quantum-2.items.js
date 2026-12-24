// 양자역학 2차시 「높은 진동수는 왜 에너지를 덜 받을까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-2';
export const LESSON_TITLE = '양자역학 2차시 · 높은 진동수는 왜 에너지를 덜 받을까?';
export const ITEMS = {
  'q-old': { type: 'choice', title: '확인 문제 · 1900년의 측정', guide: '1900년 새 측정에서 어긋난 것은?', choices: ['① 빈의 식이 낮은 진동수에서 어긋났다.', '② 빈의 식이 높은 진동수에서 어긋났다.', '③ 레일리–진스의 식이 낮은 진동수에서 어긋났다.'], a: 0 },
  'q-step': { type: 'choice', title: '확인 문제 · 계단과 평균', guide: '계단 한 칸이 k_BT보다 아주 클 때 평균 에너지는?', choices: ['① 아주 크다', '② 거의 0에 가깝다', '③ k_BT와 같다'], a: 1 },
  'q-red': { type: 'choice', title: '확인 문제 · 광전효과', guide: '빨간빛을 세게 비춰도 전자가 안 나오는 까닭은?', choices: ['① 덩어리 하나의 에너지가 모자라서', '② 빛이 너무 밝아서', '③ 금속이 뜨거워서'], a: 0 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
