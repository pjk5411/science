// 양자역학 7차시 「다음 점은 어디에 찍힐까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-7';
export const LESSON_TITLE = '양자역학 7차시 · 다음 점은 어디에 찍힐까?';
export const ITEMS = {
  'q-bright': { type: 'choice', title: '확인 문제 · 밝은 곳', guide: '줄무늬의 밝은 곳은 무엇을 뜻할까?', choices: ['① 광자 하나가 더 밝은 곳', '② 점이 찍힐 확률이 큰 곳', '③ 광자가 커지는 곳'], a: 1 },
  'q-amp': { type: 'choice', title: '확인 문제 · 진폭과 확률', guide: '진폭 1과 1이 반 칸 어긋나면 확률은?', choices: ['① 4', '② 2', '③ 0'], a: 2 },
  'q-next': { type: 'choice', title: '확인 문제 · 다음 광자', guide: '다음 광자 하나를 두고 옳은 말은?', choices: ['① 확률은 알 수 있지만 자리는 정할 수 없다', '② 계산하면 자리를 정확히 정할 수 있다', '③ 어느 자리든 똑같이 찍힌다'], a: 0 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
