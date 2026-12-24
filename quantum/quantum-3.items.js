// 양자역학 3차시 「원자는 왜 정해진 색만 낼까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-3';
export const LESSON_TITLE = '양자역학 3차시 · 원자는 왜 정해진 색만 낼까?';
export const ITEMS = {
  'q-line': { type: 'choice', title: '확인 문제 · 기체의 빛', guide: '묽은 기체의 빛을 프리즘으로 쪼개면?', choices: ['① 이어진 무지개', '② 몇 개의 밝은 선', '③ 아무것도 안 보인다'], a: 1 },
  'q-gap': { type: 'choice', title: '확인 문제 · 칸 차이', guide: '에너지 칸의 차이가 클수록 나오는 빛은?', choices: ['① 진동수가 높다', '② 진동수가 낮다', '③ 차이와 상관없다'], a: 0 },
  'q-dark': { type: 'choice', title: '확인 문제 · 검은 선', guide: '태양빛의 검은 선이 생기는 까닭은?', choices: ['① 그 진동수의 빛이 원소에 흡수돼서', '② 그 색이 태양에 원래 없어서', '③ 프리즘에 흠집이 나서'], a: 0 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
