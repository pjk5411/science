// 생물의 구성과 다양성 2차시 「세포의 구조와 기능」에서 학생 기기로 보내는 활동과 정답 (g1/life/tools/build_life.py 가 g1/life/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261222e2';

export const LESSON_ID = 'life-2';
export const LESSON_TITLE = '생물의 구성과 다양성 2차시 · 세포의 구조와 기능';

const OX = [{"t": "동물 세포에는 세포벽이 있다.", "a": false}, {"t": "모든 식물 세포에는 엽록체가 있다.", "a": false}, {"t": "식물 세포에도 마이토콘드리아가 있다.", "a": true}, {"t": "세포의 모양은 하는 일과 관련이 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-life2': {"type": "predict", "title": "예상하기 · 세포 속을 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "식물 세포에는 모두 초록색 알갱이가 있을까?", "options": ["모두 있다", "없는 것도 있다"], "a": ["없는 것도 있다"]}, {"k": "B", "t": "식물 세포에도 마이토콘드리아가 있을까?", "options": ["있다", "없다"], "a": ["있다"]}, {"k": "C", "t": "같은 힘으로 누르면 모양이 더 많이 변하는 세포는?", "options": ["입안 세포", "잎의 세포", "똑같다"], "a": ["입안 세포"]}, {"k": "D", "t": "먼 곳까지 신호를 보내기에 알맞은 모양은?", "options": ["동그란 모양", "네모난 모양", "길게 뻗은 모양"], "a": ["길게 뻗은 모양"]}]},
  "sim-explore": {"type": "sim-lf-explore", "title": "실험 · 세포 모형 탐험", "guide": "돋보기를 끌어 두 세포 위에 잠시 대 봐요. 찾은 구조가 표에 쌓여요.", "target": {"text": "두 세포의 구조 10칸 모두 찾기"}, "ok": v => !!(v && v.n >= 10)},
  "sim-press": {"type": "sim-lf-press", "title": "실험 · 눌러 보기", "guide": "노란 손잡이를 아래로 끌어 두 세포를 같은 힘으로 눌러요. 손을 떼고 기록을 봐요.", "target": {"text": "손잡이를 끝까지 끌어 비교하기"}, "ok": v => !!(v && v.n >= 1)},
  "sim-job": {"type": "sim-lf-job", "title": "실험 · 모양과 일", "guide": "아래 세포를 끌어 세 가지 일에 넣어 봐요. 세 일에 알맞은 세포를 모두 찾아요.", "target": {"text": "세 가지 일에 알맞은 세포 찾기"}, "ok": v => !!(v && v.n >= 3)},
  "q-common": {"type": "choice", "title": "확인 문제 · 두 세포의 공통 구조", "guide": "잎의 세포와 입안 상피세포에 모두 있는 것끼리 묶은 것은?", "choices": ["① 핵, 엽록체", "② 세포막, 세포벽", "③ 핵, 세포막, 마이토콘드리아", "④ 엽록체, 마이토콘드리아"], "a": 2},
  "q-mito": {"type": "choice", "title": "확인 문제 · 마이토콘드리아", "guide": "마이토콘드리아에서 일어나는 일로 옳은 것은?", "choices": ["① 빛에너지로 양분을 만든다", "② 양분을 분해해 생명활동에 쓸 에너지를 얻는다", "③ 유전정보를 담고 생명활동을 조절한다", "④ 세포를 둘러싸고 물질의 출입을 조절한다"], "a": 1},
  "q-shape": {"type": "choice", "title": "확인 문제 · 모양과 일", "guide": "신경세포가 여러 갈래로 길게 뻗은 모양인 것은 어떤 일에 알맞은가?", "choices": ["① 좁은 혈관을 지나가며 산소 운반", "② 몸의 표면을 빈틈없이 덮기", "③ 자극을 받아들이고 먼 곳까지 신호 전달", "④ 빛을 받아 양분 만들기"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 동물 세포와 식물 세포는 같은 점과 다른 점이 있다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 식물 세포에는 마이토콘드리아가 없는 줄 알았는데 있다는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 세포가 많이 모이면 무엇이 될까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
