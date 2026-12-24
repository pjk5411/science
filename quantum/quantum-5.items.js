// 양자역학 5차시 「전자도 물결일까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-5';
export const LESSON_TITLE = '양자역학 5차시 · 전자도 물결일까?';
export const ITEMS = {
  'q-pile': { type: 'choice', title: '확인 문제 · 하나씩 쏘았는데', guide: '전자를 하나씩 쏘았는데 모이니 줄무늬가 생겼어요. 옳은 설명은?', choices: ['① 전자가 둘로 쪼개져 두 틈을 지났기 때문이다.', '② 전자끼리 밀어내서 무늬가 생겼기 때문이다.', '③ 잘 찍히는 곳이 따로 있어, 쌓이면 줄무늬가 되기 때문이다.', '④ 두 틈의 크기가 서로 다르기 때문이다.'], a: 2 },
  'q-ask': { type: 'choice', title: '확인 문제 · 드브로이의 물음', guide: '드브로이가 던진 물음은 무엇일까요?', choices: ['① 알갱이라고 알던 전자도 물결 성질이 있지 않을까?', '② 빛은 왜 알갱이 성질이 없을까?', '③ 전자는 왜 (−)전기를 띨까?', '④ 물결은 왜 틈을 지나면 퍼질까?'], a: 0 },
  'q-split': { type: 'choice', title: '확인 문제 · 쪼개진다는 말', guide: '「전자가 쪼개져 두 틈을 지난다」는 왜 틀린 말일까요?', choices: ['① 전자는 틈을 지나지 못하기 때문이다.', '② 언제나 온전한 전자 하나가 한 점으로 찍히기 때문이다.', '③ 전자는 두 틈 중 왼쪽만 지나기 때문이다.', '④ 전자는 빛으로 바뀌어 지나가기 때문이다.'], a: 1 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
