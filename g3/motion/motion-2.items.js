// 운동과 에너지 2차시 「속력이 변하는 물체의 운동」에서 학생 기기로 보내는 활동과 정답 (g3/motion/tools/build_motion.py 가 g3/motion/src/lesson2.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'motion-2';
export const LESSON_TITLE = '운동과 에너지 2차시 · 속력이 변하는 물체의 운동';

const OX = [{"t": "마찰이 없는 빗면을 내려가는 수레의 시간–속력 그래프는 비스듬히 올라가는 직선이다.", "a": true}, {"t": "시간–속력 그래프의 선이 아래로 내려가면 물체가 뒤로 가는 것이다.", "a": false}, {"t": "빗면을 올라가는 수레에는 올라가는 방향으로 알짜힘이 작용한다.", "a": false}, {"t": "속력이 일정하게 변하면 1초마다 속력이 같은 크기만큼 변한다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-mv2': {"type": "predict", "title": "예상하기 · 빗면에서는 어떻게 움직일까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "빗면에 수레를 가만히 놓으면 내려가는 동안 속력은?", "options": ["점점 빨라진다", "일정하다"], "a": ["점점 빨라진다"]}, {"k": "B", "t": "이 수레가 1초마다 이동한 거리는?", "options": ["점점 길어진다", "모두 같다"], "a": ["점점 길어진다"]}, {"k": "C", "t": "수레를 밀어 올렸다. 손을 뗀 뒤 올라가는 동안 알짜힘의 방향은?", "options": ["빗면 아래쪽", "올라가는 쪽"], "a": ["빗면 아래쪽"]}]},
  "sim-mv-ramp": {"type": "sim-mv-ramp", "title": "탐구 · 빗면을 내려가는 수레", "guide": "시간 손잡이를 1초에 맞추고, 노란 선을 수레 앞쪽 끝에 맞춘 뒤 [기록하기]를 눌러요.", "target": {"text": "위치 4번 기록하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-mv-plot2": {"type": "sim-mv-plot2", "title": "탐구 · 속력 그래프 만들기", "guide": "표를 보고 노란 점을 끌어 구간 속력을 나타낸 뒤 [확인하기]를 눌러요.", "target": {"text": "두 수레의 그래프 맞히기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-mv-force": {"type": "sim-mv-force", "title": "탐구 · 힘과 속력", "guide": "아래 손잡이로 알짜힘을 정하고 [출발]을 눌러요. 방향을 바꿔 다시 해 봐요.", "target": {"text": "서로 다른 두 가지 결과 보기"}, "ok": v => !!(v && v.n >= 2)},
  "q-up": {"type": "choice", "title": "확인 문제 · 속력 그래프 해석", "guide": "직선 위를 움직이는 물체의 시간–속력 그래프이다. 옳은 것은?", "choices": ["① 속력이 일정하다", "② 1초마다 2 m/s씩 빨라진다", "③ 1초마다 8 m/s씩 빨라진다", "④ 4초 동안 8 m를 갔다"], "a": 1},
  "q-two": {"type": "choice", "title": "확인 문제 · 기울기 비교하기", "guide": "속력이 더 빠르게 줄어드는 구간은? (가)는 0~2초, (나)는 2~4초이다.", "choices": ["① (가): 속력이 더 크니까", "② (나): 기울기가 더 가파르니까", "③ 두 구간이 똑같다", "④ 줄어드는 구간은 없다"], "a": 1},
  "q-force": {"type": "choice", "title": "확인 문제 · 힘의 방향과 운동 방향", "guide": "마찰이 없는 빗면에서 수레를 밀어 올렸다. 손을 뗀 뒤 올라가는 동안, 알짜힘의 방향과 속력은?", "choices": ["① 빗면 위쪽 · 느려진다", "② 빗면 아래쪽 · 느려진다", "③ 빗면 아래쪽 · 빨라진다", "④ 알짜힘 0 · 일정하다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 빗면에서는 속력이 1초마다 같은 크기씩 변해요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 올라갈 때는 올라가는 쪽으로 힘이 있는 줄 알았는데 아래쪽이었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 공기 저항이 크면 그래프는 어떤 모양일까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
