// 양자역학 2차시 「에너지를 덩어리로 주고받는다면?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-2';
export const LESSON_TITLE = '양자역학 2차시 · 에너지를 덩어리로 주고받는다면?';
export const ITEMS = {
  'q-chunk': { type: 'choice', title: '확인 문제 · 덩어리와 평균', guide: '같은 온도에서 에너지 덩어리가 클수록 평균 에너지는?', choices: ['① 커진다', '② 같다', '③ 작아진다'], a: 2 },
  'q-high': { type: 'choice', title: '확인 문제 · 높은 진동수', guide: '높은 진동수의 빛 에너지가 작아지는 까닭은?', choices: ['① 방식의 수가 적어서', '② 덩어리가 커서 에너지를 갖기 어려워서', '③ 온도가 낮아서'], a: 1 },
  'q-red': { type: 'choice', title: '확인 문제 · 광전효과', guide: '빨간빛을 세게 비춰도 전자가 안 나오는 까닭은?', choices: ['① 광자 하나의 에너지가 모자라서', '② 광자의 수가 적어서', '③ 비춘 시간이 짧아서'], a: 0 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
