// 전기 3차시 「전류와 전압」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'electricity-3';
export const LESSON_TITLE = '전기와 자기 3차시 · 전류와 전압';

const OX = [{"t": "스위치가 열려 있으면 전선 속 전자는 한쪽 방향으로 이동하지 않고 불규칙하게 움직인다.", "a": true}, {"t": "전류는 전하의 흐름이다.", "a": true}, {"t": "전류의 방향은 전자가 이동하는 방향과 같다.", "a": false}, {"t": "전압은 전류를 흐르게 하는 능력이다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-circuit': {"type": "predict", "title": "예상하기 · 스위치를 닫으면 전자는 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "스위치가 열려 있을 때 전선 속 전자는", "options": ["불규칙하게 움직인다", "한 방향으로 흐른다", "모두 멈춰 있다"], "a": ["불규칙하게 움직인다"]}, {"k": "B", "t": "스위치를 닫았을 때 전선 속 전자는", "options": ["불규칙하게 움직인다", "일정한 방향으로 이동한다", "전구에서 모두 멈춘다"], "a": ["일정한 방향으로 이동한다"]}, {"k": "C", "t": "전자가 이동하는 방향은", "options": ["전지의 (+)극 쪽", "전지의 (−)극 쪽", "정해져 있지 않다"], "a": ["전지의 (+)극 쪽"]}]},
  "sim-circuit": {"type": "sim-circuit", "title": "실험 · 스위치를 닫고 전지 방향 바꿔 보기", "guide": "스위치를 닫기 전과 닫은 후, 전지의 방향을 바꾼 후 전자의 움직임을 살펴보고 「제출」을 눌러요.", "target": {"text": "스위치를 닫기 전과 닫은 후, 전지의 방향을 바꾼 후 전자의 움직임을 비교해요"}, "ok": v => !!(v && v.saw && v.saw.open && v.saw.closed && v.saw.flipped)},
  "q-flow": {"type": "choice", "title": "확인 문제 · 전류의 방향", "guide": "그림의 전기 회로에서 전자는 전지의 (−)극에서 나와 (+)극 쪽으로 이동한다. 전류의 방향은?", "choices": ["① 전자의 이동 방향과 같다.", "② 전자의 이동 방향과 반대이다.", "③ 전류는 방향이 없다.", "④ 전지 안에서만 흐른다."], "a": 1},
  "q-volt": {"type": "choice", "title": "확인 문제 · 전압", "guide": "전기 회로에서 전류를 흐르게 하는 능력을 무엇이라고 하는가?", "choices": ["① 전압", "② 전류", "③ 전하", "④ 전자"], "a": 0},
  "q-model": {"type": "choice", "title": "확인 문제 · 물의 흐름 비유", "guide": "전기 회로를 물의 흐름에 비유할 때, 전지에 해당하는 것은?", "choices": ["① 수도관", "② 펌프", "③ 물레방아", "④ 물의 흐름"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 전류는 전하의 흐름이고, 전류의 방향은 전자의 이동 방향과 반대이다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 전자가 전구에서 다 써지는 줄 알았는데, 전자가 회로를 따라 계속 이동한다는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 전지의 전압이 커지면 전류는 어떻게 될까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
