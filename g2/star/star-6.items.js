// 별과 우주 6차시 「성운과 성단」에서 학생 기기로 보내는 활동과 정답 (g2/star/tools/build_star.py 가 g2/star/src/lesson6.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261225d2';

export const LESSON_ID = 'star-6';
export const LESSON_TITLE = '별과 우주 6차시 · 성운과 성단';

const OX = [{"t": "별과 별 사이 공간에는 아무것도 없다.", "a": false}, {"t": "검게 보이는 성운은 별이 없는 빈 구멍이다.", "a": false}, {"t": "성단은 수많은 별이 무리를 이룬 것이다.", "a": true}, {"t": "밝게 보이는 성운은 모두 스스로 빛을 낸다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-star6': {"type": "predict", "title": "예상하기 · 밝은 곳, 어두운 곳, 별 무리", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "밤하늘의 검은 얼룩은?", "options": ["별이 없는 빈 곳", "빛을 가리는 물질이 있는 곳"], "a": ["빛을 가리는 물질이 있는 곳"]}, {"k": "B", "t": "곁의 별이 사라지면 밝던 구름은?", "options": ["그대로 밝다", "어두워진다"], "a": ["어두워진다"]}, {"k": "C", "t": "별이 무리 지은 모습은?", "options": ["모두 비슷하다", "엉성한 것도, 빽빽한 것도 있다"], "a": ["엉성한 것도, 빽빽한 것도 있다"]}]},
  "sim-neb": {"type": "sim-sr-neb", "title": "탐구 · 별을 옮겨 구름 비추기", "guide": "별을 끌어 옮기고 [관측하기]를 눌러요.", "target": {"text": "보이는 모습 세 가지"}, "ok": v => !!(v && v.n >= 3)},
  "sim-cluster": {"type": "sim-sr-cluster", "title": "탐구 · 별 무리 살펴보기", "guide": "노란 원을 별 무리에 끌고 [살펴보기]를 눌러요.", "target": {"text": "두 종류를 넣어 세 곳 넘게"}, "ok": v => !!(v && v.n >= 3)},
  "q-emit": {"type": "choice", "title": "확인 문제 · 빛나는 성운", "guide": "성간 물질이 뜨거운 별의 빛을 받아 스스로 빛을 내는 천체는?", "choices": ["① 방출 성운", "② 반사 성운", "③ 암흑 성운", "④ 산개 성단"], "a": 0},
  "q-dark": {"type": "choice", "title": "확인 문제 · 검게 보이는 곳", "guide": "은하수 사진의 한 곳이 검게 보여 별이 거의 안 보인다. 까닭으로 옳은 것은?", "choices": ["① 그곳에는 별이 하나도 없어서", "② 그곳의 별이 모두 꺼져서", "③ 성간 물질이 뒤에서 오는 별빛을 가로막아서", "④ 구상 성단이 빽빽하게 모여 있어서"], "a": 2},
  "q-clu": {"type": "choice", "title": "확인 문제 · 별 무리", "guide": "구상 성단에 대한 설명으로 옳은 것은?", "choices": ["① 수십~수만 개의 별이 엉성하게 모여 있다", "② 수만~수십만 개의 별이 공 모양으로 빽빽하게 모여 있다", "③ 기체와 티끌이 모여 구름처럼 보인다", "④ 주로 우리은하의 나선팔에 있다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 검게 보이는 성운은 뒤의 별빛을 가린 거예요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 성운이 모두 스스로 빛나는 줄 알았는데 아니었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 성운에서 새 별이 생길까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
