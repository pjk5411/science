// 양자역학 1차시 「뜨거운 쇠는 왜 색이 변할까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-1';
export const LESSON_TITLE = '양자역학 1차시 · 뜨거운 쇠는 왜 색이 변할까?';
export const ITEMS = {
  'q-mode': { type: 'choice', title: '확인 문제 · 정상파', guide: '양 끝을 고정한 줄의 정상파는?', choices: ['① 아무 모양이나 모두 정상파이다.', '② 양 끝이 움직이지 않는, 번호 붙은 모양들이다.', '③ 한 가지 모양뿐이다.'], a: 1 },
  'q-radius': { type: 'choice', title: '확인 문제 · 모드 세기', guide: '팽팽한 막: 큰 반지름을 2배로 하면 모드는 대략?', choices: ['① 2배', '② 4배', '③ 8배'], a: 1 },
  'q-avg': { type: 'choice', title: '확인 문제 · 열평형', guide: '열평형에서 「평균 에너지가 같다」의 뜻은?', choices: ['① 모든 입자의 에너지가 같다.', '② 무거운 입자의 에너지가 더 크다.', '③ 평균은 같고 입자마다는 다르다.'], a: 2 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
