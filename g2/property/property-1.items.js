// 물질의 특성 1차시 「물질의 특성과 밀도」에서 학생 기기로 보내는 활동과 정답 (g2/property/tools/build_property.py 가 g2/property/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261220p1';

export const LESSON_ID = 'property-1';
export const LESSON_TITLE = '물질의 특성 1차시 · 물질의 특성과 밀도';

const OX = [{"t": "물의 양이 많을수록 물이 끓는 온도가 높다.", "a": false}, {"t": "질량과 부피는 물질의 특성이다.", "a": false}, {"t": "같은 온도와 압력에서 같은 물질의 밀도는 양과 관계없이 같다.", "a": true}, {"t": "무거운 물체는 항상 물에 가라앉는다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-prop1': {"type": "predict", "title": "예상하기 · 양이 달라지면 무엇이 달라질까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "물의 양이 두 배가 되면 물이 끓는 온도는?", "options": ["높아진다", "같다", "낮아진다"], "a": ["같다"]}, {"k": "B", "t": "물의 양이 두 배가 되면 끓기 시작할 때까지 걸리는 시간은?", "options": ["길어진다", "같다", "짧아진다"], "a": ["길어진다"]}, {"k": "C", "t": "철 조각을 반으로 자르면 한 조각의 1 cm³당 질량은?", "options": ["반이 된다", "그대로이다", "두 배가 된다"], "a": ["그대로이다"]}, {"k": "D", "t": "큰 통나무와 작은 쇠못을 물에 넣으면 가라앉는 것은?", "options": ["큰 통나무", "둘 다", "작은 쇠못"], "a": ["작은 쇠못"]}]},
  "sim-water": {"type": "sim-pr-water", "title": "실험 · 물의 양에 따른 성질", "guide": "노란 손잡이로 물의 양을 정하고, 플라스크를 끌어 전자저울·눈금실린더·가열 장치에 놓아요. 물의 양을 바꿔 다시 재고 기록을 비교해요.", "target": {"text": "양이 다른 물 두 가지 이상을 질량·부피·끓는 온도까지 재기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-iron": {"type": "sim-pr-iron", "title": "실험 · 단위 부피당 질량", "guide": "조각을 끌어 전자저울과 물이 든 눈금실린더에 넣어요. 질량과 부피를 모두 재면 1 cm³당 질량이 표와 그래프에 나와요.", "target": {"text": "철 조각 두 개와 알루미늄 조각 하나 이상 모두 재기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-float": {"type": "sim-pr-float", "title": "실험 · 뜨고 가라앉기", "guide": "물체를 끌어 물에 넣어 봐요. 식용유 병도 끌어 부어 봐요. 기록에 나온 질량·부피와 결과를 비교해요.", "target": {"text": "물체 네 가지 이상 넣어 보기"}, "ok": v => !!(v && v.n >= 4)},
  "q-prop": {"type": "choice", "title": "확인 문제 · 물질의 특성 고르기", "guide": "다음 중 물질의 특성끼리 짝 지은 것은?", "choices": ["① 질량, 부피", "② 끓는 온도, 밀도", "③ 질량, 밀도", "④ 부피, 끓는 온도"], "a": 1},
  "q-cut": {"type": "choice", "title": "확인 문제 · 반으로 자른 철", "guide": "질량이 79 g, 부피가 10 cm³인 철 덩어리를 똑같이 반으로 잘랐다. 한 조각의 밀도는?", "choices": ["① 3.95 g/cm³", "② 7.9 g/cm³", "③ 15.8 g/cm³", "④ 알 수 없다"], "a": 1},
  "q-float": {"type": "choice", "title": "확인 문제 · 물에 가라앉는 것", "guide": "물의 밀도는 1.0 g/cm³이다. 다음 물질로 된 물체를 물에 넣었을 때 가라앉는 것은? (물과 섞이지 않는다)", "choices": ["① 나무 (0.5 g/cm³)", "② 식용유 (0.92 g/cm³)", "③ 스타이로폼 (0.03 g/cm³)", "④ 알루미늄 (2.7 g/cm³)"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 끓는 온도와 밀도는 물질의 양이 달라도 일정한 물질의 특성이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 무거우면 가라앉는다고 생각했는데 밀도를 비교해야 한다는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 물에 녹는 양도 물질마다 다를까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
