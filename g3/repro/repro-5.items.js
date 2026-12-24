// 생식과 유전 5차시 「생식세포 형성 과정」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231e1';

export const LESSON_ID = 'repro-5';
export const LESSON_TITLE = '생식과 유전 5차시 · 생식세포 형성 과정';

const OX = [{"t": "사람의 정자와 난자에 들어 있는 염색체 수는 체세포와 같다.", "a": false}, {"t": "생식세포가 만들어질 때 세포는 연속해서 두 번 나누어진다.", "a": true}, {"t": "생식세포가 만들어지는 동안 DNA는 두 번 복제된다.", "a": false}, {"t": "생식세포의 염색체 수가 줄어들기 때문에 세대를 거듭해도 염색체 수가 유지된다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro5': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "염색체가 46개인 사람의 정자에 들어 있는 염색체는?", "options": ["23개", "46개", "92개"], "a": ["23개"]}, {"k": "B", "t": "생식세포가 만들어질 때 세포는 몇 번 나누어질까?", "options": ["한 번", "두 번"], "a": ["두 번"]}, {"k": "C", "t": "세포 1개가 생식세포를 만드는 분열을 마치면 세포는 몇 개?", "options": ["2개", "4개"], "a": ["4개"]}]},
  "sim-gen": {"type": "sim-rp-gen", "title": "탐구 · 생식세포에 담는 염색체 수", "guide": "두 가지 단추를 골라 생식세포를 합치고, [다음 세대]도 눌러 봐요.", "target": {"text": "두 가지 모두 2번째 자손까지 만들기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-meio": {"type": "sim-rp-meio", "title": "탐구 · 세포 1개를 두 번 나누기", "guide": "단추를 누르고 염색체를 끌어 세포 4개가 될 때까지 진행해요.", "target": {"text": "세포 4개가 될 때까지 진행하기"}, "ok": v => !!(v && v.n >= 8)},
  "q-first": {"type": "choice", "title": "확인 문제 · 첫 번째 분열", "guide": "생식세포 형성 과정의 감수 1분열에서 일어나는 일로 옳은 것은?", "choices": ["① 상동염색체가 짝을 이루었다가 분리된다", "② 염색분체가 분리된다", "③ DNA가 한 번 더 복제된다", "④ 염색체 수가 그대로인 딸세포 2개가 생긴다"], "a": 0},
  "q-num": {"type": "choice", "title": "확인 문제 · 생식세포 수", "guide": "염색체가 46개인 사람에게서 정자를 만드는 모세포 1개가 감수분열을 마쳤어요. 옳은 것은?", "choices": ["① 46개인 딸세포 2개", "② 46개인 딸세포 4개", "③ 23개인 딸세포 2개", "④ 23개인 딸세포 4개"], "a": 3},
  "q-dna": {"type": "choice", "title": "확인 문제 · 복제와 분열", "guide": "생식세포 형성 과정에서 DNA 복제와 분열의 횟수를 옳게 짝 지은 것은?", "choices": ["① 복제 1번, 분열 1번", "② 복제 1번, 분열 2번", "③ 복제 2번, 분열 2번", "④ 복제 2번, 분열 1번"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 생식세포는 염색체 수가 절반이라는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 분열은 두 번인데 DNA 복제는 한 번이라는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 체세포분열과는 무엇이 다를까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
