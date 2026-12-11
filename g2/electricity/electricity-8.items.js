// 전기 8차시 「코일 주위의 자기장」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'electricity-8';
export const LESSON_TITLE = '전기와 자기 8차시 · 전류가 흐르는 코일 주위의 자기장';

const OX = [{"t": "전류가 흐르는 코일 주위에는 자기장이 생긴다.", "a": true}, {"t": "코일은 감아 놓은 모양에 따라 N극이 되는 끝이 정해져 있어서 바뀌지 않는다.", "a": false}, {"t": "전류의 방향을 바꾸면 코일에 끌려오던 쇠 클립이 밀려난다.", "a": false}, {"t": "코일에 흐르는 전류가 셀수록 코일 주위의 자기장이 세다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-coil': {"type": "predict", "title": "예상하기 · 어떻게 될까? 먼저 예상해요", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "전류가 흐르는 코일 둘레에 철 가루를 뿌리면 어떤 무늬가 될까?", "options": ["둥근 고리 무늬", "막대자석 둘레와 비슷", "무늬가 없다"], "a": ["막대자석 둘레와 비슷"]}, {"k": "B", "t": "전원의 (+), (−)를 바꾸어 연결하면 코일 옆 나침반 바늘은?", "options": ["그대로이다", "돌지 않게 된다", "반대쪽으로 돌아간다"], "a": ["반대쪽으로 돌아간다"]}, {"k": "C", "t": "코일에 끌려오던 쇠 클립은 (+), (−)를 바꾸어 연결하면?", "options": ["여전히 끌려온다", "밀려난다", "꼼짝하지 않는다"], "a": ["여전히 끌려온다"]}]},
  "sim-filing": {"type": "sim-filing", "title": "탐구 · 철 가루 무늬 비교", "guide": "철 가루 통을 끌어 두 판에 뿌리고, 코일의 스위치도 닫아 봐요. 두 무늬를 본 뒤 「제출」을 눌러요.", "target": {"text": "막대자석과 전류가 흐르는 코일에 모두 뿌려요"}, "ok": v => !!(v && v.n >= 2)},
  "sim-coil": {"type": "sim-coil", "title": "탐구 · 코일 주위의 자기장", "guide": "스위치를 닫고, 전선을 바꿔 꽂고, 전류를 조절해요. 클립도 관찰한 뒤 「제출」을 눌러요.", "target": {"text": "전류 방향 바꾸기 · 세기 바꾸기 · 클립 관찰을 해요"}, "ok": v => !!(v && v.n >= 3)},
  "q-dir": {"type": "choice", "title": "확인 문제 · 자기장의 방향", "guide": "자기장 안에 나침반을 놓았을 때, 그 곳의 자기장 방향은?", "choices": ["① 바늘의 S극이 가리키는 방향", "② 바늘의 N극이 가리키는 방향", "③ 코일에 전류가 흐르는 방향"], "a": 1},
  "q-pole": {"type": "choice", "title": "확인 문제 · 코일의 N극 찾기", "guide": "코일에 그림처럼 전류가 흐른다. N극이 되는 끝은?", "choices": ["① (가) 왼쪽 끝", "② (나) 오른쪽 끝", "③ (가)와 (나) 모두", "④ 어느 쪽도 아니다"], "a": 0},
  "q-strong": {"type": "choice", "title": "확인 문제 · 자기장의 세기", "guide": "전류가 흐르는 코일 주위의 자기장을 더 세게 만드는 방법은?", "choices": ["① 전류의 방향을 바꾼다.", "② 스위치를 연다.", "③ 코일에 더 센 전류를 흘린다."], "a": 2},
  "q-shape": {"type": "choice", "title": "확인 문제 · 막대자석과 코일", "guide": "전류가 흐르는 코일에는 있고, 막대자석에는 없는 특징은?", "choices": ["① 주위에 자기장이 생긴다.", "② 양 끝이 극이 된다.", "③ 쇠 클립을 끌어당긴다.", "④ 전류로 극을 바꾸거나 없앨 수 있다."], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 전류가 흐르는 코일 주위에는 막대자석과 비슷한 자기장이 생긴다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 코일의 N극은 정해져 있는 줄 알았는데 전류 방향을 바꾸면 반대가 된다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 코일을 자석 옆에 두면 코일도 힘을 받아 움직일까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
