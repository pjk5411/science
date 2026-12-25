// 동물과 에너지 1차시 「음식물 속 영양소」에서 학생 기기로 보내는 활동과 정답 (g2/animal/tools/build_animal.py 가 g2/animal/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'animal-1';
export const LESSON_TITLE = '동물과 에너지 1차시 · 음식물 속 영양소';

const OX = [{"t": "영양소는 모두 우리 몸에서 에너지원으로 쓰인다.", "a": false}, {"t": "한 가지 음식물에는 영양소가 한 가지씩만 들어 있다.", "a": false}, {"t": "단백질은 우리 몸을 구성하는 데에도 쓰인다.", "a": true}, {"t": "물은 에너지를 내지 않으므로 영양소가 아니다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-animal1': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "둘 다 뿌연 쌀 음료수와 두유. 들어 있는 영양소는?", "options": ["거의 같다", "서로 다르다"], "a": ["서로 다르다"]}, {"k": "B", "t": "음식물 한 가지에 들어 있는 영양소는?", "options": ["늘 한 가지다", "여러 가지일 수 있다"], "a": ["여러 가지일 수 있다"]}, {"k": "C", "t": "실험에서 증류수에도 검출 용액을 떨어뜨리는 까닭은?", "options": ["색을 비교해 보려고", "증류수의 영양소를 찾으려고"], "a": ["색을 비교해 보려고"]}]},
  "sim-plate": {"type": "sim-an-plate", "title": "탐구 · 영양소 검출하기", "guide": "보안경과 장갑을 끼고, 검출 용액 병을 끌어 홈에 떨어뜨려요.", "target": {"text": "여섯 칸 넘게 확인하기"}, "ok": v => !!(v && v.n >= 6)},
  "sim-sugar": {"type": "sim-an-sugar", "title": "탐구 · 당 검출하기", "guide": "베네딕트 용액을 넣은 시험관을 뜨거운 물에 끌어 담가요.", "target": {"text": "네 시험관 모두 확인하기"}, "ok": v => !!(v && v.n >= 4)},
  "q-detect": {"type": "choice", "title": "확인 문제 · 검출 결과 읽기", "guide": "단백질 검출 용액을 넣었더니 증류수 칸은 그대로이고, 어떤 음료 칸만 색이 달라졌어요. 알 수 있는 것은?", "choices": ["① 이 음료에는 단백질이 들어 있다", "② 이 음료에는 단백질만 들어 있다", "③ 증류수에도 단백질이 들어 있다", "④ 이 음료에는 녹말이 들어 있다"], "a": 0},
  "q-control": {"type": "choice", "title": "확인 문제 · 증류수의 역할", "guide": "영양소 검출 실험에서 증류수에도 검출 용액을 떨어뜨리는 까닭은?", "choices": ["① 검출 용액을 묽게 만들려고", "② 반응이 빨리 일어나게 하려고", "③ 색이 달라졌는지 비교할 기준으로 삼으려고", "④ 증류수에 든 영양소를 찾으려고"], "a": 2},
  "q-energy": {"type": "choice", "title": "확인 문제 · 에너지를 내는 영양소", "guide": "우리 몸에서 에너지원으로 쓰이는 영양소끼리 바르게 짝 지은 것은?", "choices": ["① 물, 바이타민, 무기염류", "② 탄수화물, 단백질, 지방", "③ 지방, 무기염류, 물", "④ 탄수화물, 바이타민, 물"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 검출 용액의 색이 달라지는지 보면 영양소가 있는지 알 수 있어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 음식 하나에 영양소가 하나씩인 줄 알았는데 여러 가지였어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 밥 속 녹말은 몸속에서 어떻게 될까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
