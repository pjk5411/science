// 양자역학 12차시 「재면 어떻게 될까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험·게임)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-12';
export const LESSON_TITLE = '양자역학 12차시 · 재면 어떻게 될까?';
export const ITEMS = {
  'q-mid': { type: 'choice', title: '확인 문제 · 가운데 판', guide: '세로 판과 가로 판 사이에 45° 판을 끼우면 빛이 지나가요. 왜일까요?', choices: ['① 판이 광자를 재면서 상태를 판 방향으로 바꾸기 때문이다.', '② 판이 빛을 더 밝게 만들기 때문이다.', '③ 광자가 판을 피해서 돌아가기 때문이다.', '④ 두 판 사이가 가까워져서 빛이 새기 때문이다.'], a: 0 },
  'q-split': { type: 'choice', title: '확인 문제 · 판 나누기', guide: '세로를 가로로 바꾸는 90°를 판 6장으로 나누면 한 장일 때와 비교해 어떨까요?', choices: ['① 한 장일 때처럼 거의 지나가지 못한다.', '② 한 장일 때보다 훨씬 많이 지나간다.', '③ 모두 지나가서 100%가 된다.', '④ 판이 많을수록 더 적게 지나간다.'], a: 1 },
  'q-trace': { type: 'choice', title: '확인 문제 · 무늬가 사라지는 이유', guide: '알갱이가 길 흔적을 남기면 간섭무늬가 흐려져요. 왜일까요?', choices: ['① 사람이 보고 있어서 광자가 마음을 바꾸기 때문이다.', '② 길을 알아낼 흔적이 남아 두 길이 더해지지 못한다.', '③ 광자가 모두 사라지기 때문이다.', '④ 스크린이 고장 나기 때문이다.'], a: 1 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
