// 전기 1차시 「마찰 전기」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231s1';

export const LESSON_ID = 'electricity-1';
export const LESSON_TITLE = '전기와 자기 1차시 · 마찰 전기';

const OX = [{"t": "서로 다른 두 물체를 마찰하면 물체가 전기를 띨 수 있다.", "a": true}, {"t": "물체를 마찰할 때는 원자핵이 한 물체에서 다른 물체로 이동한다.", "a": false}, {"t": "같은 종류의 전기를 띤 두 물체 사이에는 밀어내는 전기력이 작용한다.", "a": true}, {"t": "털가죽으로 문지른 빨대는 털가죽과 서로 끌어당긴다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-straw': {"type": "predict", "title": "예상하기 · 빨대는 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "털가죽으로 문지른 빨간색 빨대에 털가죽을 가까이 가져가면", "options": ["끌려온다", "밀려난다", "그대로 있다"], "a": ["끌려온다"]}, {"k": "B", "t": "털가죽으로 문지른 파란색 빨대를 빨간색 빨대에 가까이 가져가면", "options": ["끌려온다", "밀려난다", "그대로 있다"], "a": ["밀려난다"]}]},
  "sim-friction": {"type": "sim-ee-straw", "title": "실험 · 마찰 전기 관찰하기", "guide": "빨대를 털가죽으로 문질러 대전시킨 뒤, 털가죽과 파란 빨대를 가까이 대어 보세요. 두 경우를 모두 관찰하고 「제출」을 눌러요.", "target": {"text": "털가죽과 파란 빨대를 가까이 대어 인력과 척력을 모두 관찰해요"}, "ok": v => !!(v && v.rubbed && Array.isArray(v.saw) && v.saw.length === 2)},
  "q-charge": {"type": "choice", "title": "확인 문제 · 전자 이동", "guide": "문지른 뒤 빨대는 (−), 털가죽은 (+)전기를 띠었다. 이때 일어난 일은?", "choices": ["① 원자핵이 빨대로 이동한다.", "② 전자가 털가죽에서 빨대로 이동한다.", "③ 전자가 빨대에서 털가죽으로 이동한다.", "④ 전자와 원자핵이 함께 이동한다."], "a": 1},
  "q-dust": {"type": "choice", "title": "확인 문제 · 빗자루에 붙는 먼지", "guide": "겨울철 교실 바닥을 쓸 때 먼지가 빗자루에 달라붙는 까닭은?", "choices": ["① 마찰로 대전되어 서로 끌어당긴다.", "② 먼지가 가벼워서 떠오른다.", "③ 빗자루가 먼지를 밀어낸다.", "④ 먼지와 빗자루가 같은 전기다."], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 마찰하면 전자가 한 물체에서 다른 물체로 이동한다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 마찰하면 전기가 새로 생긴다고 생각했는데, 지금은 전자가 이동한 것이라는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 정전기 유도는 마찰 없이도 될까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
