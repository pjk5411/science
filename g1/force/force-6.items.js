// 6차시 「부력」에서 학생 기기로 보내는 활동과 정답 (build_lessons.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225r10';

export const LESSON_ID = 'force-6';
export const LESSON_TITLE = '힘의 작용 6차시 · 부력';

const OX = [{"t": "물에 가라앉는 물체는 부력을 받지 않는다.", "a": false}, {"t": "부력은 위쪽으로 작용한다.", "a": true}, {"t": "물에 잠긴 부피가 클수록 부력이 크다.", "a": true}, {"t": "완전히 잠긴 물체를 더 깊이 넣으면 부력이 계속 커진다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-drop": {"type": "predict", "title": "예상하기 · 부력을 받는 것은?", "guide": "물에 넣은 나무와 돌이 부력을 받는지 카드마다 골라 보세요.", "options": ["받는다", "안 받는다"], "short": {"받는다": "받는다", "안 받는다": "안 받는다"}, "cards": [{"k": "A", "t": "물에 떠 있는 나무 도막", "a": ["받는다"]}, {"k": "B", "t": "물 바닥에 가라앉은 돌", "a": ["받는다"]}]},
  "sim-buoy": {"type": "sim-buoy", "title": "실험 · 물속에서 부력 측정하기", "guide": "추를 물에 담그는 정도를 바꿔 보며 저울 눈금을 읽으세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"w": 5.1, "full": 0.6, "text": "부력이 0.30 N이 되도록 추를 담가요"}, "ok": (v) => v.p === 50},
  "q-b1": {"type": "choice", "title": "확인 문제 · (나)의 측정값", "guide": "(가) 잠기기 전 5 N, (다) 완전히 잠겼을 때 2 N일 때, (나) 절반만 잠겼을 때 측정값은?", "choices": ["① 2.5 N", "② 3 N", "③ 3.5 N", "④ 4 N", "⑤ 4.5 N"], "a": 2},
  "q-b2": {"type": "choice", "title": "확인 문제 · 추 2개", "guide": "무게 5 N인 추를 완전히 잠기게 했더니 3 N이었다. 같은 추 2개를 모두 잠기게 하면 측정값은?", "choices": ["① 3 N", "② 4 N", "③ 6 N", "④ 8 N"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 힘은 크기뿐 아니라 방향도 있어야 정확히 나타낼 수 있다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 우주에서도 마찰력이 있을까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
