// 열 7차시 「열팽창」에서 학생 기기로 보내는 활동과 정답 (heat/tools/build_heat.py 가 heat/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r8';

export const LESSON_ID = 'heat-7';
export const LESSON_TITLE = '열 7차시 · 열팽창';

const OX = [{"t": "물체를 가열하면 입자 사이의 거리가 멀어져 부피가 커진다.", "a": true}, {"t": "열을 받으면 입자 하나하나의 크기가 커져서 물체가 팽창한다.", "a": false}, {"t": "같은 열을 받아도 물질마다 팽창하는 정도가 다르다.", "a": true}, {"t": "액체는 열을 받아도 팽창하지 않는다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 가열하면 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "물체를 가열하면 입자 사이의 거리는", "options": ["멀어진다", "가까워진다", "그대로다"], "a": ["멀어진다"]}, {"k": "B", "t": "알루미늄박에 종이를 붙인 테이프를 가열하면", "options": ["종이 쪽으로 휜다", "알루미늄 쪽으로 휜다", "휘지 않는다"], "a": ["종이 쪽으로 휜다"]}, {"k": "C", "t": "금속 뚜껑이 꽉 끼어 안 열리는 유리병은", "options": ["뚜껑을 뜨거운 물에 담근다", "찬물에 담근다", "냉동실에 넣는다"], "a": ["뚜껑을 뜨거운 물에 담근다"]}]},
  "q-bimetal": {"type": "choice", "title": "확인 문제 · 바이메탈이 휘는 방향", "guide": "위 구리, 아래 철로 만든 바이메탈을 가열하면? (구리가 철보다 더 많이 팽창해요.)", "choices": ["① 철 쪽(아래)으로 휜다", "② 구리 쪽(위)으로 휜다", "③ 휘지 않는다", "④ 길이가 짧아진다"], "a": 0},
  "q-not": {"type": "choice", "title": "확인 문제 · 열팽창과 관련 없는 것", "guide": "열팽창과 관련된 예로 적절하지 않은 것은?", "choices": ["① 온도 조절 장치의 바이메탈", "② 기찻길 철로 사이의 틈", "③ 다리의 이음매", "④ 따뜻한 물을 넣은 온수 매트"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 열을 받으면 입자 사이가 멀어져 물체가 팽창한다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 입자가 커져서 팽창한다고 생각했는데, 입자 사이가 멀어지는 거였다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 물은 왜 4 ℃에서 부피가 가장 작을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
