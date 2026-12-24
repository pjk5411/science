// 생식과 유전 6차시 「체세포분열과 생식세포 형성 과정 비교」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231f1';

export const LESSON_ID = 'repro-6';
export const LESSON_TITLE = '생식과 유전 6차시 · 체세포분열과 생식세포 형성 과정 비교';

const OX = [{"t": "체세포분열과 생식세포 형성 과정은 모두 분열 전에 DNA가 복제된다.", "a": true}, {"t": "체세포분열에서도 크기와 모양이 같은 염색체가 짝을 지어 2가 염색체를 만든다.", "a": false}, {"t": "생식세포 형성 과정에서 염색분체가 분리되면 염색체 수가 다시 절반이 된다.", "a": false}, {"t": "생식기관에서도 체세포분열이 일어날 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro6': {"type": "predict", "title": "예상하기 · 어느 쪽일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "두 분열에 모두 있는 것은?", "options": ["DNA 복제", "상동염색체의 짝짓기"], "a": ["DNA 복제"]}, {"k": "B", "t": "딸세포의 염색체 수가 모세포와 같은 분열은?", "options": ["체세포분열", "감수분열"], "a": ["체세포분열"]}, {"k": "C", "t": "생식기관인 정소에서 일어날 수 있는 분열은?", "options": ["감수분열만", "두 분열 모두"], "a": ["두 분열 모두"]}]},
  "sim-side": {"type": "sim-rp-side", "title": "탐구 · 두 분열 나란히 진행하기", "guide": "노란 손잡이를 끌어 두 세포의 모습을 비교하고 [지금 모습 적기]를 눌러요.", "target": {"text": "다섯 가지 모습 넘게 적기"}, "ok": v => !!(v && v.n >= 5)},
  "sim-cmp": {"type": "sim-rp-cmp", "title": "탐구 · 비교 카드 나누기", "guide": "카드를 체세포분열, 두 분열 모두, 감수분열 칸으로 끌어요.", "target": {"text": "특징 카드 10장 나누기"}, "ok": v => !!(v && v.n >= 10)},
  "q-same": {"type": "choice", "title": "확인 문제 · 공통점", "guide": "체세포분열과 생식세포 형성 과정의 공통점으로 옳은 것은?", "choices": ["① 분열 전에 DNA가 복제된다", "② 2가 염색체가 나타난다", "③ 딸세포가 4개 생긴다", "④ 염색체 수가 절반이 된다"], "a": 0},
  "q-num": {"type": "choice", "title": "확인 문제 · 딸세포 비교", "guide": "염색체가 8개인 모세포 1개가 각 분열을 마쳤어요. 옳게 짝 지은 것은?", "choices": ["① 체세포분열: 4개인 딸세포 2개", "② 감수분열: 8개인 딸세포 4개", "③ 체세포분열: 8개인 딸세포 2개", "④ 감수분열: 4개인 딸세포 2개"], "a": 2},
  "q-half": {"type": "choice", "title": "확인 문제 · 절반이 되는 까닭", "guide": "생식세포 형성 과정에서 염색체 수가 절반이 되는 까닭은?", "choices": ["① 염색분체가 분리되기 때문에", "② DNA가 복제되지 않기 때문에", "③ 세포질이 나누어지기 때문에", "④ 상동염색체가 분리되어 서로 다른 세포로 들어가기 때문에"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 두 분열 모두 DNA 복제는 한 번이라는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 상동염색체가 짝을 짓는지가 다르다는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 정자와 난자가 합쳐진 뒤에는 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
