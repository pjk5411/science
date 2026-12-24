// 양자역학 13차시 「얽힘」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험·게임)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-13';
export const LESSON_TITLE = '양자역학 13차시 · 얽힘';
export const ITEMS = {
  'q-same': { type: 'choice', title: '확인 문제 · 같은 각도로 재면', guide: '두 판을 같은 각도로 맞추고 얽힌 광자 쌍을 보내면 두 결과는 어떨까요?', choices: ["① 두 결과가 늘 같다.", "② 두 결과가 늘 반대다.", "③ 두 결과가 제각각이다.", "④ 둘 다 늘 통과한다."], a: 0 },
  'q-nosig': { type: 'choice', title: '확인 문제 · B 쪽에서 보면', guide: 'A 판을 어떻게 돌려도 B 쪽에서 보이는 것은 무엇일까요?', choices: ["① 늘 반반이라 A 쪽 일을 알 수 없다.", "② A 판 각도에 따라 통과 수가 달라진다.", "③ 늘 모두 통과한다.", "④ 늘 모두 막힌다."], a: 0 },
  'q-hid': { type: 'choice', title: '확인 문제 · 몰래 각도 모형', guide: '쌍마다 몰래 정한 각도 하나를 가진 모형은 두 판의 각도를 벌리면 어떨까요?', choices: ["① 실제 광자 쌍과 다른 값이 나온다.", "② 실제와 늘 같은 값이 나온다.", "③ 아무 값도 나오지 않는다.", "④ 늘 반반이 나온다."], a: 0 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
