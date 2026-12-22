// 생물의 구성과 다양성 3차시 「생물의 구성 단계」에서 학생 기기로 보내는 활동과 정답 (g1/life/tools/build_life.py 가 g1/life/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261222e2';

export const LESSON_ID = 'life-3';
export const LESSON_TITLE = '생물의 구성과 다양성 3차시 · 생물의 구성 단계';

const OX = [{"t": "같은 조직이 많이 모이면 기관이 된다.", "a": false}, {"t": "식물의 잎과 뿌리도 기관이다.", "a": true}, {"t": "위는 여러 가지 조직으로 이루어져 있다.", "a": true}, {"t": "식물도 동물처럼 기관계가 있다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-life3': {"type": "predict", "title": "예상하기 · 세포가 모이는 규칙을 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "근육조직만 아주 많이 모으면 위가 될까?", "options": ["된다", "안 된다"], "a": ["안 된다"]}, {"k": "B", "t": "위 하나에는 조직이 몇 가지 있을까?", "options": ["한 가지", "여러 가지"], "a": ["여러 가지"]}, {"k": "C", "t": "식물의 잎도 심장처럼 기관일까?", "options": ["기관이다", "기관이 아니다"], "a": ["기관이다"]}, {"k": "D", "t": "줄기 속의 물길은 어디까지 이어질까?", "options": ["줄기에만 있다", "잎과 뿌리까지"], "a": ["잎과 뿌리까지"]}]},
  "sim-zoom": {"type": "sim-lf-zoom", "title": "실험 · 세포에서 몸까지 줌 여행", "guide": "노란 손잡이를 위로 끌어 점점 멀어져 봐요. 동물과 식물을 모두 여행해요.", "target": {"text": "동물 5단계와 식물 5단계 모두 찾기"}, "ok": v => !!(v && v.n >= 10)},
  "sim-build": {"type": "sim-lf-build", "title": "실험 · 위 만들기", "guide": "조직 조각을 위에 끌어 넣고 음식을 넣어 봐요. 한 조직만 넣은 위와 여러 조직을 넣은 위를 비교해요.", "target": {"text": "한 조직만 여러 개 넣은 위와, 네 칸이 모두 ○인 위 만들기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-stem": {"type": "sim-lf-stem", "title": "실험 · 식물의 단면 모형", "guide": "조직계를 알맞은 자리에 붙이고, 노란 고리를 잎·줄기·뿌리로 옮겨 봐요.", "target": {"text": "세 조직계를 붙이고 잎·줄기·뿌리 비교하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-order": {"type": "choice", "title": "확인 문제 · 동물의 구성 단계", "guide": "동물의 구성 단계를 작은 것부터 순서대로 나열한 것은?", "choices": ["① 세포 → 기관 → 조직 → 기관계 → 개체", "② 세포 → 조직 → 기관 → 기관계 → 개체", "③ 세포 → 조직 → 조직계 → 기관 → 개체", "④ 조직 → 세포 → 기관계 → 기관 → 개체"], "a": 1},
  "q-organ": {"type": "choice", "title": "확인 문제 · 기관", "guide": "사람의 위에 대한 설명으로 옳은 것은?", "choices": ["① 근육조직만 많이 모여 있다", "② 비슷한 세포만 모인 조직이다", "③ 여러 조직이 모인 기관이다", "④ 여러 기관이 모인 기관계이다"], "a": 2},
  "q-diff": {"type": "choice", "title": "확인 문제 · 동물과 식물 비교", "guide": "동물과 식물의 구성 단계를 비교한 설명으로 옳은 것은?", "choices": ["① 식물에는 기관이 없다", "② 동물에는 조직이 없다", "③ 기관계는 식물의 구성 단계에만 있다", "④ 조직계는 식물의 구성 단계에만 있다"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 기관은 여러 가지 조직이 모여서 이루어진다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 같은 세포가 많이 모이면 심장이 되는 줄 알았는데 여러 조직이 필요했어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 단세포생물에도 조직이 있을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
