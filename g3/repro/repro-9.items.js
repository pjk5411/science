// 생식과 유전 9차시 「멘델의 유전 원리 (1)」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson9.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'repro-9';
export const LESSON_TITLE = '생식과 유전 9차시 · 멘델의 유전 원리 (1)';

const OX = [{"t": "대립형질이 다른 두 순종을 교배했을 때 자손 1대에 나타나는 형질은 더 좋은 형질이다.", "a": false}, {"t": "겉으로 보이는 특징이 같은 완두는 지닌 유전자 구성도 반드시 같다.", "a": false}, {"t": "생식세포가 만들어질 때 상동염색체는 서로 다른 생식세포로 나뉘어 들어간다.", "a": true}, {"t": "수정으로 생기는 자손의 특징은 몇 개만 세어도 늘 같은 비율로 나온다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro9': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "자손 1대 완두는 씨 색을 결정하는 서로 다른 유전자를 하나씩 지녀요. 생식세포 1개에는?", "options": ["둘 다 들어간다", "하나만 들어간다", "섞인 것이 들어간다"], "a": ["하나만 들어간다"]}, {"k": "B", "t": "자손 1대를 자가수분해 얻은 씨를 아주 많이 세면, 노란색 : 초록색은 약?", "options": ["1 : 1", "2 : 1", "3 : 1"], "a": ["3 : 1"]}, {"k": "C", "t": "그 씨를 5개만 세어도 늘 그 비율대로 나올까?", "options": ["늘 그 비율이다", "다를 수 있다"], "a": ["다를 수 있다"]}]},
  "sim-split": {"type": "sim-rp-split", "title": "탐구 · 생식세포에 담기", "guide": "상동염색체를 하나씩 끌어 생식세포 ㉠, ㉡에 담아요. 세 완두를 모두 해요.", "target": {"text": "세 완두의 생식세포 만들기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-square": {"type": "sim-rp-square", "title": "탐구 · 생식세포가 만나면", "guide": "자손의 유전자형 카드를 끌어 빈칸을 채워요. 두 가지 교배를 모두 해요.", "target": {"text": "두 교배표 완성하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-chip": {"type": "sim-rp-chip", "title": "탐구 · 놀이용 칩 던지기", "guide": "칩을 5회 던진 뒤 학급 결과를 모아 비교해요. 결과는 나온 그대로 비교해요.", "target": {"text": "5회 던지고 학급 결과 모으기"}, "ok": v => !!(v && v.n >= 2)},
  "q-geno": {"type": "choice", "title": "확인 문제 · 유전자형", "guide": "씨가 노란색인 완두의 유전자형으로 알맞은 것은? (Y: 노란색, y: 초록색)", "choices": ["① YY만", "② Yy만", "③ YY 또는 Yy", "④ yy"], "a": 2},
  "q-gam": {"type": "choice", "title": "확인 문제 · 생식세포", "guide": "유전자형이 Yy인 완두가 만드는 생식세포로 옳은 것은?", "choices": ["① Yy를 지닌 것 한 가지", "② Y를 지닌 것 한 가지", "③ Y를 지닌 것과 y를 지닌 것이 거의 같은 수", "④ Y를 지닌 것이 y를 지닌 것의 3배"], "a": 2},
  "q-cross": {"type": "choice", "title": "확인 문제 · 교배", "guide": "보라색 꽃 완두 두 그루를 교배했더니 흰색 꽃 자손도 나왔어요. 부모의 유전자형은? (P: 보라색, p: 흰색)", "choices": ["① PP × PP", "② PP × Pp", "③ Pp × Pp", "④ pp × pp"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) Yy 완두는 Y와 y를 지닌 생식세포를 만든다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 우성이 더 좋다는 뜻이 아니라는 것이 새로웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 두 가지 특징이 함께 유전되면 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
