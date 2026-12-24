// 양자역학 11차시 「중첩」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험·게임)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-11';
export const LESSON_TITLE = '양자역학 11차시 · 중첩';
export const ITEMS = {
  'q-one': { type: 'choice', title: '확인 문제 · 광자 하나', guide: '45°로 흔들리는 광자 하나를 세로 판에 보내면 어떻게 될까요?', choices: ['① 반쪽만 통과한다.', '② 통째로 통과하거나 통째로 막힌다. 둘 중 하나다.', '③ 언제나 통과한다.', '④ 언제나 막힌다.'], a: 1 },
  'q-tell': { type: 'choice', title: '확인 문제 · 두 상자 구별하기', guide: '45° 광자만 든 상자와, 세로·가로 광자를 반반 섞은 상자가 있어요. 판을 몇 °로 두면 두 상자를 구별할 수 있을까요?', choices: ['① 0° (세로 판)', '② 45°', '③ 90° (가로 판)', '④ 어떤 각도로도 구별할 수 없다.'], a: 1 },
  'q-after': { type: 'choice', title: '확인 문제 · 재고 난 뒤', guide: '45° 광자를 세로 판에 보냈어요. 세로 판을 지나간 광자들을 다시 45° 판에 보내면 어떻게 될까요?', choices: ['① 원래 45° 광자였으니 모두 통과한다.', '② 약 절반이 통과한다.', '③ 하나도 통과하지 못한다.'], a: 1 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
