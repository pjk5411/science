// 열 4차시 「대류와 복사」에서 학생 기기로 보내는 활동과 정답 (heat/tools/build_heat.py 가 heat/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'heat-4';
export const LESSON_TITLE = '열 4차시 · 대류와 복사';

const OX = [{"t": "냄비 속 물을 아래에서 가열하면 데워진 물은 위로 올라간다.", "a": true}, {"t": "대류는 주로 고체에서 일어난다.", "a": false}, {"t": "복사는 물질이 없는 우주 공간에서도 열을 전달할 수 있다.", "a": true}, {"t": "방 전체를 데우려면 난방기를 방의 위쪽에 다는 것이 좋다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 물과 공기, 그리고 빈 공간에서는?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "냄비의 아래쪽을 가열하면 데워진 물은", "options": ["위로 올라간다", "아래로 내려간다", "제자리에 있다"], "a": ["위로 올라간다"]}, {"k": "B", "t": "방 전체를 데우려면 난방기를 다는 곳은", "options": ["방의 아래쪽", "방의 위쪽", "어디든 같다"], "a": ["방의 아래쪽"]}, {"k": "C", "t": "난로 앞에 친구가 서서 가리면 뒤에 선 나는", "options": ["덜 따뜻하다", "똑같이 따뜻하다", "더 따뜻하다"], "a": ["덜 따뜻하다"]}]},
  "q-match": {"type": "choice", "title": "확인 문제 · 열의 이동 방식 짝 짓기", "guide": "(가) 난로 가까이 있으면 따뜻하다. (나) 뜨거운 국에 담근 숟가락 손잡이가 따뜻해진다. (다) 냄비 아래만 가열해도 물 전체가 뜨거워진다. 옳게 짝 지은 것은?", "choices": ["① 복사 · 전도 · 대류", "② 전도 · 대류 · 복사", "③ 대류 · 복사 · 전도", "④ 복사 · 대류 · 전도"], "a": 0},
  "q-block": {"type": "choice", "title": "확인 문제 · 가로막힌 모닥불", "guide": "모닥불과 나 사이를 친구가 가로막으면 따뜻함이 잘 느껴지지 않는 까닭은?", "choices": ["① 친구가 모닥불의 열을 전도로 빼앗아서", "② 모닥불의 열은 복사로 곧게 오는데 친구가 가로막아서", "③ 친구 때문에 공기의 대류가 멈춰서", "④ 친구의 몸에서 차가운 기운이 나와서"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 대류는 액체나 기체가 직접 움직이면서 열을 나른다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 난방기를 위에 달아도 된다고 생각했는데, 아래에 달아야 공기가 돈다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 복사는 왜 진공에서도 전달될까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
