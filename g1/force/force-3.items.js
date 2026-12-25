// 3차시 「중력」에서 학생 기기로 보내는 활동과 정답 (build_lessons.py가 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225r10';

export const LESSON_ID = 'force-3';
export const LESSON_TITLE = '힘의 작용 3차시 · 중력';

const OX = [{"t": "지구 반대편에서 사과를 놓으면 사과는 위로 떨어진다.", "a": false}, {"t": "질량은 장소가 바뀌어도 변하지 않는다.", "a": true}, {"t": "무게의 단위는 kg이다.", "a": false}, {"t": "달에서는 지구에서보다 높이 뛰어오를 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-moon": {"type": "predict", "title": "예상하기 · 달에 가면?", "guide": "지구에서 달로 가면 어떻게 될지 카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "같은 역기를 달에서 들면", "options": ["더 쉽다", "더 어렵다", "같다"], "a": ["더 쉽다"]}, {"k": "B", "t": "같은 힘으로 제자리 높이뛰기를 하면", "options": ["더 높이", "더 낮게", "같다"], "a": ["더 높이"]}, {"k": "C", "t": "역기의 질량은", "options": ["그대로", "줄어든다", "늘어난다"], "a": ["그대로"]}]},
  "sim-moon": {"type": "sim-moon", "title": "실험 · 지구와 달에서의 무게", "guide": "질량을 바꿔 가며 지구와 달에서의 무게를 비교하세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"text": "달에서 무게가 약 9.8 N이 되는 질량을 찾아요"}, "ok": (v) => v.mass === 6},
  "q-moon": {"type": "choice", "title": "확인 문제 · 질량과 무게", "guide": "지구에서 질량이 6 kg인 물체를 달에 가져가면?", "choices": ["① 질량 1 kg, 무게 9.8 N", "② 질량 6 kg, 무게 약 9.8 N", "③ 질량 6 kg, 무게 58.8 N", "④ 질량 1 kg, 무게 58.8 N"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 힘은 크기뿐 아니라 방향도 있어야 정확히 나타낼 수 있다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 우주에서도 마찰력이 있을까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
