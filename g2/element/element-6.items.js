// 물질의 구성 6차시 「닮은 원소 찾기」에서 학생 기기로 보내는 활동과 정답 (g2/element/tools/build_element.py 가 g2/element/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223w1';

export const LESSON_ID = 'element-6';
export const LESSON_TITLE = '물질의 구성 6차시 · 닮은 원소 찾기';

const OX = [{"t": "원소는 저마다 달라서 서로 성질이 비슷한 원소는 없다.", "a": false}, {"t": "리튬, 나트륨, 칼륨은 모두 물과 반응해 수소 기체를 만든다.", "a": true}, {"t": "헬륨과 네온은 다른 물질과 활발하게 반응한다.", "a": false}, {"t": "주기율표의 자리를 보면 원소의 성질을 어느 정도 예상할 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-element6': {"type": "predict", "title": "예상하기 · 어떤 원소끼리 닮았을까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "나트륨 조각을 물에 넣으면?", "options": ["가라앉기만 한다", "떠서 기체가 생긴다", "그대로 떠 있다"], "a": ["떠서 기체가 생긴다"]}, {"k": "B", "t": "리튬(3번)과 성질이 가장 비슷할 것 같은 원소는?", "options": ["헬륨(2번)", "베릴륨(4번)", "나트륨(11번)"], "a": ["나트륨(11번)"]}, {"k": "C", "t": "비행선에 헬륨을 채우는 까닭은?", "options": ["가볍고 잘 타서", "가볍고 거의 반응하지 않아서", "색이 예뻐서"], "a": ["가볍고 거의 반응하지 않아서"]}]},
  "sim-kin": {"type": "sim-el-kin", "title": "탐구 · 닮은 원소 모으기", "guide": "원소 카드를 성질이 비슷한 것끼리 두 무리로 모아요.", "target": {"text": "6장을 나누고 새 원소 2개 이상 예상하기"}, "ok": v => !!(v && v.n >= 8)},
  "sim-water": {"type": "sim-el-water", "title": "관찰 · 금속 영상 보기", "guide": "금속 카드를 화면에 끌어 놓고 영상을 끝까지 봐요. 직접 실험하지 않아요.", "target": {"text": "리튬·나트륨·칼륨 영상 모두 보기"}, "ok": v => !!(v && v.n >= 3)},
  "q-water": {"type": "choice", "title": "확인 문제 · 물과의 반응", "guide": "리튬·나트륨·칼륨을 물에 넣었을 때 공통으로 생기는 기체는?", "choices": ["① 산소", "② 수소", "③ 헬륨", "④ 이산화 탄소"], "a": 1},
  "q-pos": {"type": "choice", "title": "확인 문제 · 자리로 예상", "guide": "처음 보는 원소 X가 주기율표의 18족에 있어요. X의 성질로 가장 알맞은 것은?", "choices": ["① 물과 활발하게 반응한다", "② 칼로 잘리는 무른 금속이다", "③ 다른 물질과 거의 반응하지 않는다", "④ 산소와 잘 반응해 녹슨다"], "a": 2},
  "q-pair": {"type": "choice", "title": "확인 문제 · 닮은 짝", "guide": "성질이 가장 비슷한 두 원소를 고르면?", "choices": ["① 나트륨(1족) · 염소(17족)", "② 네온(18족) · 아르곤(18족)", "③ 수소(1족) · 헬륨(18족)", "④ 리튬(1족) · 베릴륨(2족)"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 같은 족 원소는 성질이 비슷해요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 원자 번호가 가깝다고 닮은 것은 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 원소들은 어떤 알갱이로 모여 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
