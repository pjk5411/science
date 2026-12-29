// 생물의 구성과 다양성 5차시 「생물 분류와 종」에서 학생 기기로 보내는 활동과 정답 (g1/life/tools/build_life.py 가 g1/life/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z5';

export const LESSON_ID = 'life-5';
export const LESSON_TITLE = '생물 분류와 종';

const OX = [{"t": "사는 곳이 같은 생물은 모두 가까운 무리예요.", "a": false}, {"t": "생김새가 많이 닮았으면 언제나 같은 종이에요.", "a": false}, {"t": "크기가 달라도 같은 종일 수 있어요.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-kind': {"type": "predict", "title": "예상하기 · 어느 쪽이라고 생각하나요?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "고래는 무엇과 더 가까운 무리일까요?", "options": ["상어", "개"], "a": ["개"]}, {"k": "B", "t": "말과 당나귀 사이에서 태어난 노새가 있어요. 말과 당나귀는?", "options": ["같은 종", "다른 종"], "a": ["다른 종"]}, {"k": "C", "t": "진돗개와 풍산개는?", "options": ["같은 종", "다른 종"], "a": ["같은 종"]}]},
  "sim-lf-sort": {"type": "sim-lf-sort", "title": "두 가지 기준으로 나누기", "guide": "생물 카드를 끌어 두 상자에 넣어요. 위의 단추로 기준을 바꿔 다시 해 보세요.", "target": {"text": "두 기준 모두 해 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-lf-mate": {"type": "sim-lf-mate", "title": "자손이 또 새끼를 낳을까?", "guide": "동물을 끌어 짝에게 데려가고, 태어난 자손을 파란 칸으로 옮겨요. 세 짝을 모두 확인해요.", "target": {"text": "세 짝 모두 확인"}, "ok": v => !!(v && v.n >= 3)},
  "sim-lf-ladder": {"type": "sim-lf-ladder", "title": "분류 단계 사다리", "guide": "노란 손잡이를 끌어 종에서 계까지 올라가며 같은 무리에 드는 생물을 살펴봐요.", "target": {"text": "종부터 계까지"}, "ok": v => !!(v && v.n >= 6)},
  "q-sort": {"type": "choice", "title": "확인 문제 · 분류 기준", "guide": "생물을 분류할 때, <b>생물 고유의 특징</b>을 기준으로 삼은 것은?", "choices": ["① 집에서 키울 수 있는가", "② 먹을 수 있는가", "③ 광합성을 하는가", "④ 사람이 좋아하는가"], "a": 2},
  "q-spec": {"type": "choice", "title": "확인 문제 · 종의 뜻", "guide": "동물 <b>가</b>와 <b>나</b>가 같은 종인지 알 수 있는 가장 알맞은 것은?", "choices": ["① 둘의 생김새가 닮았다", "② 둘이 같은 곳에 산다", "③ 둘이 같은 먹이를 먹는다", "④ 둘 사이의 자손이 다시 새끼를 낳을 수 있다"], "a": 3},
  "q-step": {"type": "choice", "title": "확인 문제 · 분류 단계", "guide": "<b>개</b>는 여우와 같은 <b>개과</b>이고, 범고래와는 <b>포유동물강</b>까지만 같아요. 옳은 설명은?", "choices": ["① 개는 범고래와 더 가까운 무리예요", "② 개는 여우와 더 가까운 무리예요", "③ 여우와 범고래는 같은 과예요", "④ 세 동물은 모두 같은 종이에요"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 닮았다고 다 같은 종은 아니에요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 고래는 상어보다 개와 더 가까워요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 생물을 가장 크게 나누면 몇 무리일까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
