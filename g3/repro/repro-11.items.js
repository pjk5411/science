// 생식과 유전 11차시 「사람의 유전 연구 방법」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson11.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231k1';

export const LESSON_ID = 'repro-11';
export const LESSON_TITLE = '생식과 유전 11차시 · 사람의 유전 연구 방법';

const OX = [{"t": "사람은 완두처럼 원하는 대로 교배 실험을 할 수 있다.", "a": false}, {"t": "키처럼 연속적으로 나타나는 형질은 유전과 관계가 없다.", "a": false}, {"t": "유전자 구성이 거의 같은 두 사람도 형질이 다를 수 있다.", "a": true}, {"t": "사람의 모든 형질은 한 쌍의 유전자만으로 정해진다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro11': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "100년 동안 지나는 세대 수는 완두와 사람 가운데 어느 쪽이 많을까?", "options": ["완두", "사람", "비슷하다"], "a": ["완두"]}, {"k": "B", "t": "많은 사람의 키를 재어 그래프로 나타내면?", "options": ["두 무리로 뚜렷이 나뉜다", "연속적으로 이어진다"], "a": ["연속적으로 이어진다"]}, {"k": "C", "t": "수정란 1개에서 생긴 쌍둥이는 모든 형질이 똑같을까?", "options": ["늘 똑같다", "다를 수 있다"], "a": ["다를 수 있다"]}]},
  "sim-years": {"type": "sim-rp-years", "title": "탐구 · 완두와 사람", "guide": "노란 손잡이를 끌어 햇수를 정하고 [기록하기]를 눌러요. 햇수를 바꿔 두 번 적어요.", "target": {"text": "두 번 넘게 기록하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-survey": {"type": "sim-rp-survey", "title": "탐구 · 여러 사람 조사", "guide": "형질을 고르고 조사 단추를 눌러요. 귀지 상태와 키를 모두 100명 넘게 조사해요.", "target": {"text": "두 형질 조사하기"}, "ok": v => !!(v && v.n >= 2)},
  "sim-family": {"type": "sim-rp-family", "title": "탐구 · 가족 관계를 기호로", "guide": "설명을 읽고 아래 기호를 빈자리에 끌어다 놓은 뒤 [확인하기]를 눌러요.", "target": {"text": "6명 모두 맞게 놓기"}, "ok": v => !!(v && v.n >= 6)},
  "sim-twin": {"type": "sim-rp-twin", "title": "탐구 · 쌍둥이 조사", "guide": "[25쌍씩 더 조사]를 눌러요. 형질 (가)와 (나)를 모두 100쌍까지 조사해요.", "target": {"text": "두 형질 조사하기"}, "ok": v => !!(v && v.n >= 2)},
  "q-hard": {"type": "choice", "title": "확인 문제 · 어려운 까닭", "guide": "사람의 유전을 완두처럼 연구하기 어려운 까닭이 <b>아닌</b> 것은?", "choices": ["① 한 세대가 길다", "② 한 부부의 자손 수가 적다", "③ 원하는 대로 교배할 수 없다", "④ 형질이 자손에게 전달되지 않는다"], "a": 3},
  "q-twin": {"type": "choice", "title": "확인 문제 · 쌍둥이 연구", "guide": "어떤 형질의 일치율이 일란성쌍둥이는 0.9, 이란성쌍둥이는 0.4였다. 옳은 해석은? (가상의 자료)", "choices": ["① 환경의 영향은 전혀 없다", "② 유전의 영향을 많이 받는다", "③ 이 형질은 유전되지 않는다", "④ 환경의 영향만 받는다"], "a": 1},
  "q-ped": {"type": "choice", "title": "확인 문제 · 가계도", "guide": "가계도를 그리는 방법으로 옳은 것은?", "choices": ["① 남자는 원, 여자는 사각형으로 나타낸다", "② 부부는 세로선으로 잇는다", "③ 자손은 부부를 이은 선에서 아래로 연결한다", "④ 형질이 달라도 같은 색으로 나타낸다"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 사람은 교배 실험을 할 수 없어 여러 방법으로 유전을 연구한다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 유전자 구성이 거의 같아도 형질이 다를 수 있다는 것이 새로웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 가계도를 보면 유전자형을 어떻게 알 수 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
