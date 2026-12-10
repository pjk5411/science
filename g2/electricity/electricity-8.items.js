// 전기 8차시 「코일 주위의 자기장」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261210x';

export const LESSON_ID = 'electricity-8';
export const LESSON_TITLE = '전기와 자기 8차시 · 전류가 흐르는 코일 주위의 자기장';

const OX = [{"t": "코일에 전류가 흐르면 코일 주위에 자기장이 생긴다.", "a": true}, {"t": "전류가 흐르지 않는 코일 주위에도 자기장이 생긴다.", "a": false}, {"t": "코일에 흐르는 전류의 방향을 바꾸면 코일 주위의 자기장 방향도 반대로 바뀐다.", "a": true}, {"t": "코일에 흐르는 전류의 세기가 셀수록 코일 주위의 자기장의 세기는 커진다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-coil': {"type": "predict", "title": "예상하기 · 어떻게 될까? 먼저 예상해요", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "스위치를 닫아 코일에 전류를 흘리면 나침반 바늘은 어떻게 될까?", "options": ["움직인다", "움직이지 않는다", "사라진다"], "a": ["움직인다"]}, {"k": "B", "t": "전류의 방향을 반대로 바꾸면 나침반 바늘의 N극이 가리키는 방향은?", "options": ["반대로 바뀐다", "그대로이다", "바늘이 멈춘다"], "a": ["반대로 바뀐다"]}, {"k": "C", "t": "전류의 세기를 더 세게 하면 클립이 끌려오는 정도는?", "options": ["더 커진다", "더 작아진다", "똑같다"], "a": ["더 커진다"]}]},
  "sim-coil": {"type": "sim-coil", "title": "탐구 · 전류가 흐르는 코일 주위의 자기장", "guide": "스위치를 닫고, (+)/(-) 전선을 바꿔 꽂고, 노브를 돌리고, 나침반을 끌어 여러 위치에 놓아 본 뒤 「제출」을 눌러요.", "target": {"text": "전류 방향 바꾸기, 전류 세기 3단계 비교, 나침반 3곳 이상 옮기기를 모두 해요"}, "ok": v => !!(v && v.dir && v.lv >= 3 && v.pos >= 3)},
  "q-field": {"type": "choice", "title": "확인 문제 · 코일 주위에 생기는 것", "guide": "코일에 전류가 흐르면 코일 주위에 무엇이 생기는가?", "choices": ["① 자기장", "② 전기장", "③ 빛"], "a": 0},
  "q-pole": {"type": "choice", "title": "확인 문제 · 전류 방향과 코일의 극", "guide": "전류 방향을 바꾸면 코일의 N극은?", "choices": ["① 반대쪽으로 바뀐다", "② 그대로이다"], "a": 0},
  "q-shape": {"type": "choice", "title": "확인 문제 · 자기장의 모양", "guide": "코일 주위의 자기장 모양은 무엇과 비슷한가?", "choices": ["① 막대자석", "② 직선 도선", "③ 전구"], "a": 0},
  "q-strong": {"type": "choice", "title": "확인 문제 · 전류 세기와 자기장 세기", "guide": "전류 세기를 세게 하면 코일 주위의 자기장의 세기는?", "choices": ["① 커진다", "② 작아진다", "③ 변하지 않는다"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 코일에 전류가 흐르면 주위에 막대자석과 비슷한 자기장이 생긴다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 코일의 극은 코일에 붙어 있는 줄 알았는데 전류 방향으로 정해진다는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 코일 두 개를 마주 보게 하면 어떻게 될까? 전동기는 이 힘으로 어떻게 돌까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
