// 물질의 구성 5차시 「원소를 배치한 표」에서 학생 기기로 보내는 활동과 정답 (g2/element/tools/build_element.py 가 g2/element/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261223v2';

export const LESSON_ID = 'element-5';
export const LESSON_TITLE = '물질의 구성 5차시 · 원소를 배치한 표';

const OX = [{"t": "원소를 늘어놓은 표는 원소 이름의 가나다 순서로 되어 있다.", "a": false}, {"t": "원자 번호는 원자의 양성자 수에 따라 붙인 번호이다.", "a": true}, {"t": "원소를 늘어놓은 표의 가로줄을 족이라고 한다.", "a": false}, {"t": "표의 같은 세로줄에 있는 원소는 성질이 비슷한 경우가 많다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-element5': {"type": "predict", "title": "예상하기 · 원소를 어떻게 늘어놓을까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "원소를 늘어놓는 순서의 기준은?", "options": ["이름의 가나다", "양성자 수", "발견한 차례"], "a": ["양성자 수"]}, {"k": "B", "t": "표의 같은 세로줄에는 어떤 원소가 모일까?", "options": ["성질이 비슷한 원소", "이름이 비슷한 원소", "색이 같은 원소"], "a": ["성질이 비슷한 원소"]}, {"k": "C", "t": "10번 네온이 가로줄 끝이라면 11번은?", "options": ["네온의 오른쪽", "다음 가로줄의 맨 앞"], "a": ["다음 가로줄의 맨 앞"]}]},
  "sim-place": {"type": "sim-el-place", "title": "실험 · 원소 카드 놓기", "guide": "원소 카드를 끌어 빈 표의 알맞은 칸에 놓아요.", "target": {"text": "카드 12장 이상 놓기"}, "ok": v => !!(v && v.n >= 12)},
  "sim-find": {"type": "sim-el-find", "title": "활동 · 원소의 자리 찾기", "guide": "노란 핀을 끌어 임무에 맞는 원소 칸에 놓아요.", "target": {"text": "임무 4개 이상 해내기"}, "ok": v => !!(v && v.n >= 4)},
  "q-base": {"type": "choice", "title": "확인 문제 · 배치 기준", "guide": "원소를 표에 배치하는 순서의 기준은?", "choices": ["① 원자의 색", "② 원자의 양성자 수", "③ 원소 기호의 알파벳", "④ 원소를 발견한 해"], "a": 1},
  "q-addr": {"type": "choice", "title": "확인 문제 · 자리 찾기", "guide": "1·2번은 1주기, 3~10번은 2주기, 11~18번은 3주기예요. 원자 번호 16인 황(S)의 자리는?", "choices": ["① 2주기 16족", "② 3주기 6족", "③ 3주기 16족", "④ 16주기 3족"], "a": 2},
  "q-group": {"type": "choice", "title": "확인 문제 · 같은 족", "guide": "플루오린(F, 2주기 17족)과 성질이 가장 비슷할 것으로 예상되는 원소는?", "choices": ["① 산소 (2주기 16족)", "② 네온 (2주기 18족)", "③ 염소 (3주기 17족)", "④ 나트륨 (3주기 1족)"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 원소는 양성자 수 차례로 놓아요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 같은 세로줄 원소는 성질이 비슷해요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 같은 족은 정말 비슷하게 반응할까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
