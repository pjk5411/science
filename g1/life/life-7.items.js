// 생물의 구성과 다양성 7차시 「다양성 보전의 필요성」에서 학생 기기로 보내는 활동과 정답 (g1/life/tools/build_life.py 가 g1/life/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z5';

export const LESSON_ID = 'life-7';
export const LESSON_TITLE = '생물다양성보전의 필요성';

const OX = [{"t": "생물 한 종류가 사라져도 다른 생물에게는 영향이 없어요.", "a": false}, {"t": "생물 사이의 관계는 먹고 먹히는 것뿐이에요.", "a": false}, {"t": "사람도 여러 생물에게서 도움을 받아요.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-web': {"type": "predict", "title": "예상하기 · 어느 쪽이라고 생각하나요?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "개구리가 사라지면 더 크게 흔들리는 곳은?", "options": ["생물 종류가 적은 곳", "생물 종류가 많은 곳"], "a": ["생물 종류가 적은 곳"]}, {"k": "B", "t": "벌이 사라지면 과일 수확은?", "options": ["줄어들 수 있다", "그대로이다"], "a": ["줄어들 수 있다"]}, {"k": "C", "t": "사람은 생물이 없어도 약을 모두 만들 수 있을까?", "options": ["생물에서 얻는 재료도 많다", "생물과 상관없다"], "a": ["생물에서 얻는 재료도 많다"]}]},
  "sim-lf-web": {"type": "sim-lf-web", "title": "그물에서 하나 빼기", "guide": "생물 하나를 끌어 「빼기」 칸에 놓아요. 종류가 적은 곳과 많은 곳을 모두 해 봐요.", "target": {"text": "두 곳 모두"}, "ok": v => !!(v && v.n >= 2)},
  "sim-lf-gift": {"type": "sim-lf-gift", "title": "생물이 주는 도움", "guide": "생물 카드를 알맞은 도움 칸으로 끌어요.", "target": {"text": "여섯 가지 모두"}, "ok": v => !!(v && v.n >= 6)},
  "q-web": {"type": "choice", "title": "확인 문제 · 생태 그물", "guide": "<b>개구리</b>가 사라졌을 때 생태계가 더 안정적으로 유지되는 곳은?", "choices": ["① 풀-메뚜기-개구리-뱀-매만 사는 곳", "② 뱀에게 여러 가지 먹이가 있는 곳", "③ 생물이 한 종류뿐인 곳", "④ 먹이 관계가 한 줄인 곳"], "a": 1},
  "q-bal": {"type": "choice", "title": "확인 문제 · 생태계평형", "guide": "<b>생태계평형</b>의 뜻으로 옳은 것은?", "choices": ["① 생물의 수가 끝없이 늘어나는 상태", "② 모든 생물의 수가 똑같은 상태", "③ 생물의 종류와 수가 크게 변하지 않고 안정된 상태", "④ 생물이 전혀 움직이지 않는 상태"], "a": 2},
  "q-need": {"type": "choice", "title": "확인 문제 · 필요성", "guide": "생물다양성을 보전해야 하는 까닭으로 옳지 <b>않은</b> 것은?", "choices": ["① 사람에게 먹을거리와 약의 재료를 준다", "② 생태계평형을 유지하는 데 도움이 된다", "③ 맑은 공기와 물, 휴식을 준다", "④ 사람에게 필요한 몇 종류만 남으면 충분하다"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 한 생물이 사라지면 다른 생물도 흔들려요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 벌은 열매를 맺게 도와줘요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 사라지는 생물은 어떻게 지킬까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
