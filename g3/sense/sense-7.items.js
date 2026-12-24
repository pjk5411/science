// 자극과 반응 7차시 「자극을 전달하는 신경계 (2)」에서 학생 기기로 보내는 활동과 정답 (g3/sense/tools/build_sense.py 가 g3/sense/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261227a1';

export const LESSON_ID = 'sense-7';
export const LESSON_TITLE = '자극과 반응 7차시 · 자극을 전달하는 신경계 (2)';

const OX = [{"t": "척수는 등뼈(척추)와 같은 것이다.", "a": false}, {"t": "뇌와 척수는 자극을 받아들여 판단하고 신호를 보낸다.", "a": true}, {"t": "온몸에 퍼져 있는 신경은 뇌나 척수와 이어져 있지 않다.", "a": false}, {"t": "뇌는 부분에 따라 맡은 일이 다르다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-sense7': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "손에 닿은 것을 느끼고 알아차리는 곳은?", "options": ["손의 피부", "뇌"], "a": ["뇌"]}, {"k": "B", "t": "발에서 뇌로 가는 길이 척수에서 끊긴다면, 발바닥의 간지러움을 느낄 수 있을까?", "options": ["느낄 수 있다", "느끼기 어렵다"], "a": ["느끼기 어렵다"]}, {"k": "C", "t": "몸의 균형을 잡는 일과 심장박동을 조절하는 일은?", "options": ["뇌의 같은 부분이 한다", "뇌의 서로 다른 부분이 한다"], "a": ["뇌의 서로 다른 부분이 한다"]}]},
  "sim-nerve": {"type": "sim-se-nerve", "title": "탐구 · 신호의 길", "guide": "자극을 고르고 길을 막아 보며 반응을 비교해요.", "target": {"text": "서로 다른 네 가지 해 보기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-brain": {"type": "sim-se-brain", "title": "탐구 · 중추신경계 짝 맞추기", "guide": "반응 카드를 알맞은 곳에 끌어 놓아요.", "target": {"text": "카드 6장 놓기"}, "ok": v => !!(v && v.n >= 6)},
  "q-sys": {"type": "choice", "title": "확인 문제 · 신경계의 구성", "guide": "신경계에 대한 설명으로 옳은 것은?", "choices": ["① 중추신경계는 뇌와 척수로 이루어져 있다.", "② 말초신경계는 뇌에만 있다.", "③ 감각신경은 신호를 근육으로 보낸다.", "④ 운동신경은 감각기관의 자극을 뇌로 전달한다."], "a": 0},
  "q-pair": {"type": "choice", "title": "확인 문제 · 뇌와 척수의 기능", "guide": "중추신경계의 부분과 하는 일을 옳게 짝 지은 것은?", "choices": ["① 대뇌: 심장박동 조절", "② 사이뇌: 체온 조절", "③ 중간뇌: 몸의 자세와 균형 유지", "④ 숨골: 기억과 판단 같은 정신 활동"], "a": 1},
  "q-case": {"type": "choice", "title": "확인 문제 · 일상의 반응", "guide": "외발로 서서 균형을 잡을 때 가장 관련 깊은 곳은?", "choices": ["① 소뇌", "② 중간뇌", "③ 숨골", "④ 사이뇌"], "a": 0},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 중추신경계는 뇌와 척수이고, 말초신경계는 온몸에 퍼진 신경이에요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 척수와 척추가 다르다는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 뜨거운 것에 닿으면 왜 손이 먼저 떼어질까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
