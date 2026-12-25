// 동물과 에너지 10차시 「온몸이 함께 일하는 까닭」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson10.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'animal-10';
export const LESSON_TITLE = '동물과 에너지 10차시 · 온몸이 함께 일하는 까닭';

const OX = [{"t": "음식에서 에너지를 얻는 일은 폐에서만 일어난다.", "a": false}, {"t": "잠을 자는 동안에도 몸의 세포는 에너지를 얻는다.", "a": true}, {"t": "작은창자에서 흡수한 영양소는 혈액을 타고 세포로 간다.", "a": true}, {"t": "대변은 콩팥이 걸러 낸 노폐물이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal10': {"type": "predict", "title": "예상하기 · 먼저 예상해 볼까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "영양소에서 에너지를 꺼내 쓰는 곳은?", "options": ["폐", "온몸의 세포"], "a": ["온몸의 세포"]}, {"k": "B", "t": "그때 영양소와 함께 필요한 기체는?", "options": ["산소", "이산화 탄소"], "a": ["산소"]}, {"k": "C", "t": "달릴 때 맥박이 빨라지면 좋은 점은?", "options": ["물질을 더 빨리 나른다", "혈액이 새로 생긴다"], "a": ["물질을 더 빨리 나른다"]}]},
  "sim-an-run": {"type": "sim-an-run", "title": "해 보기 · 활동 뒤의 몸", "guide": "활동 카드를 사람에게 끌어 놓고 세 값을 재 보세요.", "target": {"text": "세 가지 활동 모두 재기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-an-cell": {"type": "sim-an-cell", "title": "탐구 · 세포 속에 넣기", "guide": "영양소와 산소를 세포 속으로 끌어 넣어 보세요.", "target": {"text": "하나씩만, 그리고 둘 다 넣기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-an-deliver": {"type": "sim-an-deliver", "title": "탐구 · 몸속 배달", "guide": "물질을 골라 지나는 곳으로 차례로 끌어 나르세요.", "target": {"text": "여섯 가지 모두 도착"}, "ok": v => !!(v && v.n >= 6)},
  "q-cell": {"type": "choice", "title": "확인 문제 · 세포에서 일어나는 일", "guide": "세포호흡에 대한 설명으로 옳은 것은?", "choices": ["① 폐에서 공기를 들이쉬고 내쉬는 일이다", "② 영양소가 산소와 반응해 분해되며 에너지가 나온다", "③ 움직일 때만 일어나고 잘 때는 멈춘다", "④ 산소가 영양소로 바뀌어 몸에 쌓인다"], "a": 1},
  "q-path": {"type": "choice", "title": "확인 문제 · 이산화 탄소의 길", "guide": "다리 근육 세포에서 생긴 이산화 탄소가 몸 밖으로 나가는 차례는?", "choices": ["① 세포 → 순환계 → 폐 → 날숨", "② 세포 → 소화계 → 큰창자 → 대변", "③ 세포 → 순환계 → 콩팥 → 날숨", "④ 세포 → 폐 → 순환계 → 날숨"], "a": 0},
  "q-team": {"type": "choice", "title": "확인 문제 · 함께 일하기", "guide": "콩팥이 제 일을 거의 못 하게 되면 몸에 가장 문제가 되는 것은?", "choices": ["① 산소를 받아들이지 못한다", "② 요소 같은 노폐물이 혈액에 쌓인다", "③ 녹말을 분해하지 못한다", "④ 혈액을 온몸으로 보내지 못한다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 숨쉬기와 세포호흡이 다르다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 에너지는 배 속에서 생기는 줄 알았는데 온몸의 세포에서 얻어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 운동선수는 왜 쉴 때 맥박이 느릴까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
