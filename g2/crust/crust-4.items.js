// 지권의 변화 4차시 「퇴적암」에서 학생 기기로 보내는 활동과 정답 (g2/crust/tools/build_crust.py 가 g2/crust/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261222r1';

export const LESSON_ID = 'crust-4';
export const LESSON_TITLE = '지권의 변화 4차시 · 퇴적암';

const OX = [{"t": "강물이 실어 온 진흙은 자갈보다 먼 바다까지 갈 수 있다.", "a": true}, {"t": "쌓인 알갱이는 뜨거운 열에 녹았다가 굳어야 암석이 된다.", "a": false}, {"t": "퇴적암은 모두 알갱이의 크기로만 나눈다.", "a": false}, {"t": "암석 속에서 옛날 생물의 흔적이 발견되기도 한다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-crust4': {"type": "predict", "title": "예상하기 · 알갱이가 쌓이면 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "강물이 실어 온 알갱이 중 가장 먼 바다까지 가는 것은?", "options": ["자갈", "모래", "진흙"], "a": ["진흙"]}, {"k": "B", "t": "쌓인 알갱이가 바위가 되려면?", "options": ["열에 녹기", "눌리고 서로 붙기", "마르기만 하기"], "a": ["눌리고 서로 붙기"]}, {"k": "C", "t": "모든 퇴적암은 알갱이 크기로 나눌까?", "options": ["그렇다", "아니다"], "a": ["아니다"]}, {"k": "D", "t": "발자국 같은 흔적이 남는 암석은?", "options": ["마그마가 식은 암석", "알갱이가 쌓인 암석"], "a": ["알갱이가 쌓인 암석"]}]},
  "sim-flow": {"type": "sim-cr-flow", "title": "실험 · 강물이 바다로", "guide": "섞인 퇴적물 바가지를 강물 위로 끌어 부어요. 아래 손잡이로 강물 빠르기를 바꿔 여러 번 해 봐요.", "target": {"text": "강물 빠르기를 두 가지 이상 바꿔 부어 보기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-make": {"type": "sim-cr-make", "title": "실험 · 퇴적암 만들기", "guide": "퇴적물을 층층이 붓고, 손잡이를 끌어 위에 더 쌓아 누른 뒤, 광물 성분이 녹은 물을 부어 꺼내 봐요.", "target": {"text": "층이 두 개 이상인 단단한 암석 만들기"}, "ok": v => !!(v && v.n >= 1)},
  "sim-kind": {"type": "sim-cr-kind", "title": "실험 · 퇴적암 나누기", "guide": "돋보기와 묽은 염산으로 살펴본 뒤, 암석을 알맞은 상자에 끌어 넣어요.", "target": {"text": "암석 다섯 개를 모두 알맞은 상자에 넣기"}, "ok": v => !!(v && v.n >= 5)},
  "q-order": {"type": "choice", "title": "확인 문제 · 만들어지는 순서", "guide": "퇴적암이 만들어지는 순서로 옳은 것은?", "choices": ["① 다져짐 → 쌓임 → 광물 성분이 붙임", "② 쌓임 → 다져짐 → 광물 성분이 붙임", "③ 열에 녹음 → 식어서 굳음", "④ 쌓임 → 열에 녹음 → 식어서 굳음"], "a": 1},
  "q-size": {"type": "choice", "title": "확인 문제 · 알갱이 크기", "guide": "알갱이의 크기가 큰 것부터 차례로 늘어놓은 것은?", "choices": ["① 이암 – 사암 – 역암", "② 사암 – 역암 – 이암", "③ 역암 – 사암 – 이암", "④ 역암 – 이암 – 사암"], "a": 2},
  "q-lime": {"type": "choice", "title": "확인 문제 · 석회암", "guide": "석회암에 대한 설명으로 옳은 것은?", "choices": ["① 마그마가 식어 굳어 만들어진다", "② 알갱이가 가장 커서 역암보다 아래 있다", "③ 석회질 물질이 굳어, 묽은 염산에 거품이 난다", "④ 알갱이 크기로만 다른 암석과 구별한다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 쌓이고 눌리고 붙으면 퇴적암이 된다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 석회암은 알갱이 크기가 아니라 물질로 나눈다는 것이 새로웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 퇴적암이 땅속 깊이 묻히면 어떻게 될까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
