// 물질의 구성 1차시 「물질을 이루는 성분」에서 학생 기기로 보내는 활동과 정답 (g2/element/tools/build_element.py 가 g2/element/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z3';

export const LESSON_ID = 'element-1';
export const LESSON_TITLE = '물질의 구성 1차시 · 물질을 이루는 성분';

const OX = [{"t": "물은 더 간단한 물질로 나눌 수 없다.", "a": false}, {"t": "물은 수소 기체와 산소 기체가 그냥 섞여 있는 것이다.", "a": false}, {"t": "구리는 더 이상 다른 물질로 나눌 수 없다.", "a": true}, {"t": "이산화 탄소는 두 가지 성분이 결합해 만들어진 물질이다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-element1': {"type": "predict", "title": "예상하기 · 물에 전류를 흘리면?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "물에 전류를 흘리면 두 전극에서 무엇이 생길까?", "options": ["수증기만 생긴다", "서로 다른 기체가 생긴다", "아무것도 생기지 않는다"], "a": ["서로 다른 기체가 생긴다"]}, {"k": "B", "t": "두 전극에 모이는 기체의 부피는 어떨까?", "options": ["똑같다", "한쪽이 더 많다"], "a": ["한쪽이 더 많다"]}, {"k": "C", "t": "그 기체를 계속 나누면 또 다른 물질이 나올까?", "options": ["계속 나온다", "더는 나오지 않는다"], "a": ["더는 나오지 않는다"]}]},
  "sim-split": {"type": "sim-el-split", "title": "실험 · 물에 전류 흘리기", "guide": "전원을 켜 기체를 모은 뒤, 성냥불과 향불을 꼭지 위로 끌어 확인해요.", "target": {"text": "두 극의 기체가 무엇인지 알아낼 증거 찾기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-sort": {"type": "sim-el-sort", "title": "활동 · 원소와 화합물 나누기", "guide": "입자 모형 카드를 끌어 원소 상자와 화합물 상자에 넣어요.", "target": {"text": "카드 8장을 모두 알맞게 나누기"}, "ok": v => !!(v && v.n >= 8)},
  "q-elem": {"type": "choice", "title": "확인 문제 · 더 나눌 수 없는 물질", "guide": "다음 가운데 원소인 것은?", "choices": ["① 물", "② 이산화 탄소", "③ 산소 기체", "④ 메테인"], "a": 2},
  "q-model": {"type": "choice", "title": "확인 문제 · 입자 모형 읽기", "guide": "모형에서 색과 글자가 같으면 같은 종류의 원자이다. 화합물을 나타낸 것은?", "choices": ["① (가)", "② (나)", "③ (다)", "④ (라)"], "a": 1},
  "q-water": {"type": "choice", "title": "확인 문제 · 물 분해 결과", "guide": "물에 전류를 흘렸더니 (−)극에는 수소 기체, (+)극에는 산소 기체가 모였다. 알 수 있는 것은?", "choices": ["① 물은 원소이다", "② 물은 수소와 산소로 이루어진 화합물이다", "③ 전류가 수소와 산소를 만들어 물에 넣었다", "④ 물속에는 두 기체가 그냥 섞여 있었다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 물은 수소와 산소로 이루어진 화합물이에요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 원자가 2개 붙어 있어도 종류가 하나면 원소였어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 원소는 모두 몇 가지일까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
