// 전기 7차시 「소비 전력」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'electricity-7';
export const LESSON_TITLE = '전기와 자기 7차시 · 전기 에너지의 전환과 소비 전력';

const OX = [{"t": "전기 기구는 전기 에너지를 빛, 열, 운동, 소리 같은 다른 에너지로 바꾸어 사용한다.", "a": true}, {"t": "소비 전력은 전기 기구가 1초 동안 사용하는 전기 에너지의 양이다.", "a": true}, {"t": "소비 전력이 큰 기구는 사용 시간과 상관없이 항상 전기 에너지를 더 많이 쓴다.", "a": false}, {"t": "가정의 전기요금은 사용량이 많아지면 1 kWh의 값이 더 비싸질 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-pow': {"type": "predict", "title": "예상하기 · 어느 쪽일까? 먼저 예상해요", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "같은 양의 물을 1500 W 주전자와 1600 W 주전자에 넣고 동시에 켰더니 동시에 끓었다. 에너지 효율이 더 높은 것은?", "options": ["1500 W", "1600 W", "같다"], "a": ["1500 W"]}, {"k": "B", "t": "한 달 동안 선풍기(50 W)는 하루 8시간, 드라이어(1500 W)는 하루 10분 쓴다. 전기를 더 많이 쓰는 것은?", "options": ["선풍기", "드라이어", "같다"], "a": ["선풍기"]}, {"k": "C", "t": "한 달 전기 사용량이 200 kWh에서 400 kWh로 2배가 되면 전기요금은?", "options": ["딱 2배", "2배보다 많다", "2배보다 적다"], "a": ["2배보다 많다"]}]},
  "sim-plug": {"type": "sim-plug", "title": "탐구 · 플러그를 꽂으면", "guide": "기구를 고르고 플러그를 끌어 콘센트에 꽂아요. 네 가지를 모두 해 본 뒤 「제출」을 눌러요.", "target": {"text": "네 가지 기구를 모두 꽂아 봐요"}, "ok": v => !!(v && v.n >= 4)},
  "sim-clock": {"type": "sim-clock", "title": "탐구 · 시계를 돌려 보기", "guide": "시계 바늘을 끌어 돌려 켜 둔 시간을 바꿔요. 세 번 넘게 해 본 뒤 「제출」을 눌러요.", "target": {"text": "서로 다른 시간으로 세 번 비교해요"}, "ok": v => !!(v && v.n >= 3)},
  "sim-fee": {"type": "sim-fee", "title": "탐구 · 전기요금 계산기", "guide": "손잡이를 끌어 한 달 사용량을 바꾸며 고지서를 살펴봐요. 세 번 넘게 해 본 뒤 「제출」을 눌러요.", "target": {"text": "사용량을 세 번 넘게 바꿔 비교해요"}, "ok": v => !!(v && v.n >= 3)},
  "q-conv": {"type": "choice", "title": "확인 문제 · 에너지 전환", "guide": "전기 에너지를 주로 운동 에너지로 전환해 사용하는 기구는?", "choices": ["① 전기밥솥", "② 세탁기", "③ 텔레비전 화면", "④ 전기다리미"], "a": 1},
  "q-watt": {"type": "choice", "title": "확인 문제 · 소비 전력의 뜻", "guide": "헤어드라이어에 「소비 전력 1000 W」라고 적혀 있다. 그 뜻으로 옳은 것은?", "choices": ["① 1초 동안 1000 J의 전기 에너지를 사용한다.", "② 한 번 켤 때마다 1000 J의 전기 에너지를 사용한다.", "③ 1시간 동안 1000 J의 전기 에너지를 사용한다.", "④ 드라이어에 흐르는 전류가 1000 A이다."], "a": 0},
  "q-kwh": {"type": "choice", "title": "확인 문제 · 한 달 사용량", "guide": "소비 전력 1000 W인 전자레인지를 하루 30분씩 30일 동안 사용했다. 사용한 전기 에너지는?", "choices": ["① 1.5 kWh", "② 15 kWh", "③ 30 kWh", "④ 900 kWh"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 소비 전력은 1초 동안 쓰는 전기 에너지이고, 사용량은 소비 전력 × 시간이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 소비 전력이 작으면 무조건 요금이 적은 줄 알았는데 오래 켜면 많이 나온다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 우리 집 가전은 한 달에 몇 kWh를 쓸까? 에너지 소비 효율 등급은 무엇일까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
