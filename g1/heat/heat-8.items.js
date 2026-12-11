// 열 8차시 「단원 정리」에서 학생 기기로 보내는 활동과 정답 (heat/tools/build_heat.py 가 heat/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r6';

export const LESSON_ID = 'heat-8';
export const LESSON_TITLE = '열 8차시 · 단원 정리와 열 사용 설명서';

const OX = [{"t": "온도는 물체를 이루는 입자의 운동이 활발한 정도를 나타낸다.", "a": true}, {"t": "열평형이 되면 두 물체의 온도는 같아진다.", "a": true}, {"t": "비열이 작은 물질일수록 같은 열을 받았을 때 온도가 적게 변한다.", "a": false}, {"t": "바이메탈은 가열하면 열팽창 정도가 큰 금속 쪽으로 휜다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 기억나요?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "추운 날 철봉이 나무 의자보다 차갑게 느껴지는 까닭은", "options": ["열이 손에서 철봉으로 빨리 전도돼서", "철봉의 온도가 더 낮아서"], "a": ["열이 손에서 철봉으로 빨리 전도돼서"]}, {"k": "B", "t": "방을 데울 때 난방기를 다는 곳은", "options": ["아래쪽", "위쪽"], "a": ["아래쪽"]}, {"k": "C", "t": "뚝배기에 담은 찌개가 오래 따뜻한 까닭은", "options": ["뚝배기의 비열이 커서", "뚝배기가 열팽창을 해서"], "a": ["뚝배기의 비열이 커서"]}]},
  "q-bar": {"type": "choice", "title": "확인 문제 · 철봉을 잡았을 때", "guide": "추운 날 철봉을 손으로 잡았을 때 일어나는 일로 옳은 것은?", "choices": ["① 열이 철봉에서 손으로 이동한다.", "② 손을 이루는 입자의 운동이 점점 활발해진다.", "③ 철봉을 이루는 입자의 운동이 점점 활발해진다.", "④ 손과 철봉 사이에서는 열이 이동하지 않는다."], "a": 2},
  "q-ondol": {"type": "choice", "title": "확인 문제 · 온돌", "guide": "온돌방이 따뜻해지는 과정에 대한 설명으로 옳지 않은 것은?", "choices": ["① 아궁이 불의 열이 구들장을 전도로 데운다.", "② 방바닥 근처의 데워진 공기가 올라가며 대류가 일어난다.", "③ 따뜻한 방바닥에서 복사로 열이 나와 몸이 따뜻해진다.", "④ 구들장은 열을 받아도 크기가 전혀 변하지 않는다."], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 열은 전도·대류·복사로 이동하고 이를 막는 것이 단열이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 철봉이 원래 더 차가운 줄 알았는데 열이 빨리 빠져나가는 거였다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 열을 전기로 바꿀 수도 있을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
