// 양자역학 4차시 「빛은 물결일까, 알갱이일까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-4';
export const LESSON_TITLE = '양자역학 4차시 · 빛은 물결일까, 알갱이일까?';
export const ITEMS = {
  'q-photon': { type: 'choice', title: '확인 문제 · 한 개씩 보냈는데', guide: '광자를 한 개씩만 보냈는데 줄무늬가 생겼어요. 옳은 설명은?', choices: ['① 광자가 둘로 쪼개져 두 틈을 지났기 때문이다.', '② 광자끼리 부딪혀서 무늬가 생겼기 때문이다.', '③ 한 점씩 찍힌 점이 쌓이면 잘 찍히는 곳에 많이 모여 줄무늬가 되기 때문이다.', '④ 틈이 광자를 줄 세워 보내기 때문이다.'], a: 2 },
  'q-slit': { type: 'choice', title: '확인 문제 · 틈을 닫으면', guide: '틈 하나를 닫았더니 줄무늬가 사라졌어요. 무엇을 알 수 있나요?', choices: ['① 점이 찍히는 자리는 두 틈이 모두 열려 있는지에 따라 달라진다.', '② 빛은 틈 하나로는 지나갈 수 없다.', '③ 광자의 수가 반으로 줄었다.', '④ 닫은 틈에 광자가 모두 쌓였다.'], a: 0 },
  'q-marble': { type: 'choice', title: '확인 문제 · 구슬과 빛', guide: '구슬 실험과 빛 실험의 가장 큰 차이는?', choices: ['① 구슬은 틈 뒤 두 곳에 쌓이고, 빛은 한 점씩 찍혀도 쌓이면 줄무늬가 된다.', '② 구슬은 한 점씩 찍히고 빛은 한꺼번에 도착한다.', '③ 구슬은 틈을 지나지 못하고 빛만 지나간다.', '④ 구슬은 줄무늬를 만들고 빛은 두 줄이 된다.'], a: 0 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
