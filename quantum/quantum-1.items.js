// 양자역학 1차시 「뜨거운 쇠는 왜 색이 변할까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-1';
export const LESSON_TITLE = '양자역학 1차시 · 뜨거운 쇠는 왜 색이 변할까?';
export const ITEMS = {
  'q-mode': { type: 'choice', title: '확인 문제 · 정상파', guide: '양 끝을 고정한 줄의 정상파는?', choices: ['① 아무 모양', '② 번호를 붙일 수 있는 정해진 모양', '③ 한 가지 모양'], a: 1 },
  'q-count': { type: 'choice', title: '확인 문제 · 방식의 수', guide: '상자 속 빛, 높은 칸일수록 방식의 수는?', choices: ['① 적어진다', '② 같다', '③ 훨씬 많아진다'], a: 2 },
  'q-avg': { type: 'choice', title: '확인 문제 · 평균 에너지', guide: '「평균 에너지가 같다」의 뜻은?', choices: ['① 늘 모두 똑같다', '② 높은 진동수가 더 크다', '③ 순간은 달라도 평균은 같다'], a: 2 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
