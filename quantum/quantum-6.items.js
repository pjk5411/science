// 양자역학 6차시 「어느 틈으로 갔을까?」에서 학생 기기로 보내는 활동과 정답 · jaeverse 과학 박재국
// 조작 장면(실험)은 live-tv.js 가 저절로 「직접 해 보기」로 보내요. 여기에는 문제만 적어요.
import { makeGrade, makeScore } from '../items-core.js?v=20261203a';

export const LESSON_ID = 'quantum-6';
export const LESSON_TITLE = '양자역학 6차시 · 어느 틈으로 갔을까?';
export const ITEMS = {
  'q-blur': { type: 'choice', title: '확인 문제 · 검출기를 켰더니', guide: '어느 틈인지 알려 주는 검출기를 켰더니 줄무늬가 흐려졌어요. 까닭은?', choices: ['① 사람이 지켜보는 것을 알갱이가 알아서.', '② 어느 틈인지 알아낼 수 있는 흔적이 남아서.', '③ 검출기가 알갱이를 모두 막아서.', '④ 알갱이를 너무 적게 보내서.'], a: 1 },
  'q-nosee': { type: 'choice', title: '확인 문제 · 아무도 안 봐도', guide: '검출기를 켜 놓고 아무도 안 보면 어떻게 될까요?', choices: ['① 줄무늬가 다시 또렷해진다.', '② 화면에 아무것도 안 찍힌다.', '③ 흔적이 남았으므로 지켜볼 때와 결과가 같다.', '④ 나중에 누가 보는 순간에 바뀐다.'], a: 2 },
  'q-mind': { type: 'choice', title: '확인 문제 · 틀린 말 찾기', guide: '「사람이 보면 알갱이가 알아서 바뀐다」는 왜 틀렸을까요?', choices: ['① 알갱이는 절대로 안 바뀌니까.', '② 사람 눈은 너무 느리니까.', '③ 사람이 안 봐도 흔적만 남으면 결과가 같으니까.', '④ 줄무늬는 원래 안 생기니까.'], a: 2 },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
