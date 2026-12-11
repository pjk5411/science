// 태양계 7차시 「달의 위상」에서 학생 기기로 보내는 활동과 정답 (solar/tools/build_solar.py 가 solar/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'solar-7';
export const LESSON_TITLE = '태양계 7차시 · 달의 위상 변화';

const OX = [{"t": "달은 스스로 빛을 내지 못하고 햇빛을 반사해서 밝게 보인다.", "a": true}, {"t": "달의 모양이 바뀌는 것은 지구의 그림자가 달을 가리기 때문이다.", "a": false}, {"t": "보름달은 음력 15일 무렵에 볼 수 있다.", "a": true}, {"t": "상현달은 새벽에 동쪽 하늘에서 볼 수 있다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 달의 모양은 어떻게 바뀔까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "달이 밝게 보이는 까닭은", "options": ["햇빛을 반사해서", "스스로 빛을 내서", "지구 빛을 받아서"], "a": ["햇빛을 반사해서"]}, {"k": "B", "t": "보름달일 때 달의 위치는", "options": ["지구를 사이에 두고 태양 반대쪽", "태양과 지구 사이", "태양 바로 옆"], "a": ["지구를 사이에 두고 태양 반대쪽"]}, {"k": "C", "t": "보름달 뒤 달은 어느 쪽부터 줄어들까?", "options": ["오른쪽", "왼쪽", "위쪽"], "a": ["오른쪽"]}]},
  "q-pos": {"type": "choice", "title": "확인 문제 · 상현달의 위치", "guide": "북극 위에서 본 달의 위치 A~H 중 상현달일 때는?", "choices": ["① A", "② C", "③ E", "④ G"], "a": 1},
  "q-time": {"type": "choice", "title": "확인 문제 · 새벽 남쪽 하늘의 달", "guide": "음력 22~23일, 해 뜰 무렵 남쪽 하늘의 달은?", "choices": ["① 하현달, 왼쪽 반이 밝다", "② 상현달, 오른쪽 반이 밝다", "③ 하현달, 오른쪽 반이 밝다", "④ 그믐달, 왼쪽이 가늘게 밝다"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 달은 햇빛을 반사하고, 공전하면서 보이는 모양이 바뀐다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 보름달은 음력 15일 무렵, 저녁에 동쪽에서 떠오른다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 낮에도 달을 볼 수 있을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
