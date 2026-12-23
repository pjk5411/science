// 빛과 파동 1차시 「빛이 가는 길」에서 학생 기기로 보내는 활동과 정답 (g2/light/tools/build_light.py 가 g2/light/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223t1';

export const LESSON_ID = 'light-1';
export const LESSON_TITLE = '빛과 파동 1차시 · 빛이 가는 길';

const OX = [{"t": "빛이 전혀 들어오지 않는 방에서도 오래 있으면 물체가 보인다.", "a": false}, {"t": "거울에 비춘 빛은 비춘 각도와 상관없이 늘 같은 방향으로 나온다.", "a": false}, {"t": "빛은 공기에서 물로 비스듬히 들어가도 곧게 나아간다.", "a": false}, {"t": "달은 스스로 빛을 내는 물체이다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-light1': {"type": "predict", "title": "예상하기 · 빛은 어느 쪽으로 갈까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "거울에 수직인 선에서 30° 기울여 빛을 비추면, 나오는 빛은 수직인 선에서 몇 도?", "options": ["20°", "30°", "60°"], "a": ["30°"]}, {"k": "B", "t": "공기에서 물로 빛을 비스듬히 비추면?", "options": ["곧게 그대로 간다", "물 표면에서 꺾여 들어간다", "물에 닿으면 사라진다"], "a": ["물 표면에서 꺾여 들어간다"]}, {"k": "C", "t": "물에 비추는 빛을 더 많이 기울이면, 물속의 빛은?", "options": ["더 많이 기울어진다", "늘 같은 방향이다"], "a": ["더 많이 기울어진다"]}]},
  "sim-mirror": {"type": "sim-lt-mirror", "title": "실험 · 거울에 빛 비추기", "guide": "광원 장치를 끌어 거울 가운데에 빛을 비춰요. 각도를 바꿔 여러 번 해 봐요.", "target": {"text": "서로 다른 각도 세 번 이상 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-water": {"type": "sim-lt-water", "title": "실험 · 물에 빛 비추기", "guide": "빈 접시에 먼저 비춰 보고, 물을 부은 뒤 각도를 바꿔 여러 번 비춰요.", "target": {"text": "물을 붓고 서로 다른 각도 세 번 이상 기록하기"}, "ok": v => !!(v && v.n >= 3)},
  "q-angle": {"type": "choice", "title": "확인 문제 · 거울에서 나온 빛", "guide": "빛이 <b>거울 면</b>과 50°를 이루며 거울에 닿았다. 반사각은?", "choices": ["① 40°", "② 50°", "③ 80°", "④ 100°"], "a": 0},
  "q-water": {"type": "choice", "title": "확인 문제 · 물에 들어가는 빛", "guide": "공기에서 물로 빛을 비출 때에 대한 설명으로 옳은 것은?", "choices": ["① 입사각이 커지면 굴절각도 커져요", "② 입사각이 커지면 굴절각은 작아져요", "③ 어떤 각도로 비춰도 반드시 꺾여요", "④ 굴절각은 늘 입사각과 같아요"], "a": 0},
  "q-dark": {"type": "choice", "title": "확인 문제 · 빛이 없는 방", "guide": "빛이 전혀 들어오지 않고 광원도 없는 방에 책이 있다. 그 방에서 한 시간을 기다리면?", "choices": ["① 눈이 익숙해져 책이 또렷이 보여요", "② 책은 여전히 보이지 않아요", "③ 흰 책이라면 보여요"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 거울에서는 들어간 각과 나온 각이 같았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 각은 거울 면이 아니라 수직인 선에서 잰다는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 물에서 왜 빛이 꺾이는지 궁금해요."}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
