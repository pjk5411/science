// 양자역학 5장 「벨 부등식」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험·게임)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-5';
export const LESSON_TITLE = '양자역학 5장 · 벨 부등식';
export const ITEMS = {};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
