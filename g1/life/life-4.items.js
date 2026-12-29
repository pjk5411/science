// 생물의 구성과 다양성 4차시 「변이와 생물다양성」에서 학생 기기로 보내는 활동과 정답 (g1/life/tools/build_life.py 가 g1/life/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z5';

export const LESSON_ID = 'life-4';
export const LESSON_TITLE = '생물의 구성과 다양성 4차시 · 변이와 생물다양성';

const OX = [{"t": "같은 종류의 생물은 생김새가 모두 똑같다.", "a": false}, {"t": "토끼는 살아남으려고 자기 털색을 스스로 바꾼다.", "a": false}, {"t": "서식지가 나뉜 채 오랜 시간이 지나면 다른 종류가 될 수 있다.", "a": true}, {"t": "품종이 여러 가지면 병이 돌아도 살아남는 것이 있을 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-life4': {"type": "predict", "title": "예상하기 · 어떻게 될지 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "토끼 한 마리가 흙 색에 맞춰 자기 털색을 바꿀 수 있을까?", "options": ["바꾼다", "못 바꾼다"], "a": ["못 바꾼다"]}, {"k": "B", "t": "살아남은 토끼의 털색은 자손에게 전해질까?", "options": ["전해진다", "안 전해진다"], "a": ["전해진다"]}, {"k": "C", "t": "서식지가 나뉘고 아주 오랜 시간이 지난 두 무리는?", "options": ["똑같이 남는다", "달라질 수 있다"], "a": ["달라질 수 있다"]}, {"k": "D", "t": "병이 돌 때 모두 잃기 쉬운 밭은?", "options": ["한 품종만 심은 밭", "여러 품종을 심은 밭"], "a": ["한 품종만 심은 밭"]}]},
  "sim-lf-clam": {"type": "sim-lf-clam", "title": "실험 · 바지락 살펴보기", "guide": "돋보기를 끌어 바지락 위에 잠시 대 봐요. 색·무늬가 어떻게 다른지 기록돼요.", "target": {"text": "바지락 4마리 이상 살펴보기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-lf-rabbit": {"type": "sim-lf-rabbit", "title": "실험 · 토끼 서식지 나누기", "guide": "강을 끌어 가운데에 놓고 시간 손잡이를 끌어요.", "target": {"text": "서식지를 나누고 마지막 세대까지 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-lf-banana": {"type": "sim-lf-banana", "title": "실험 · 병이 도는 바나나 밭", "guide": "병을 끌어 두 밭에 하나씩 놓고 남은 그루를 비교해요.", "target": {"text": "두 밭 모두에 병 놓기"}, "ok": v => !!(v && v.n >= 2)},
  "q-var": {"type": "choice", "title": "확인 문제 · 변이의 예", "guide": "변이의 예로 알맞은 것은?", "choices": ["① 개와 고양이의 생김새 차이", "② 같은 바지락끼리의 껍데기 무늬 차이", "③ 소나무와 버섯의 차이", "④ 물고기와 새의 차이"], "a": 1},
  "q-how": {"type": "choice", "title": "확인 문제 · 다양해지는 과정", "guide": "검은 흙 땅에서 어두운 토끼가 많아진 까닭으로 옳은 것은?", "choices": ["① 토끼가 살아남으려고 털색을 바꿔서", "② 흙이 묻어 털이 어두워져서", "③ 눈에 덜 띄는 토끼가 더 살아남아 자손을 남겨서", "④ 밝은 토끼가 모두 다른 곳으로 가서"], "a": 2},
  "q-div": {"type": "choice", "title": "확인 문제 · 생물다양성", "guide": "식물을 20그루씩 조사했다. 생물다양성(종류의 다양함)이 더 높은 곳은?", "choices": ["① 한 종류만 20그루", "② 네 종류가 17·1·1·1그루", "③ 네 종류가 5·5·5·5그루", "④ 두 종류가 10·10그루"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 같은 종류라도 생김새가 조금씩 다른 것을 변이라고 한다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 토끼가 색을 바꾸는 줄 알았는데 살아남는 비율이 달라지는 것이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 생물다양성이 줄어들면 어떤 일이 생길까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
