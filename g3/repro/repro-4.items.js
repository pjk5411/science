// 생식과 유전 4차시 「체세포분열 관찰」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson4.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'repro-4';
export const LESSON_TITLE = '생식과 유전 4차시 · 체세포분열 관찰';

const OX = [{"t": "양파 뿌리 끝을 현미경으로 보면 거의 모든 세포가 분열하는 모습이다.", "a": false}, {"t": "현미경 표본 속 세포에서도 분열이 계속 진행된다.", "a": false}, {"t": "아세트산 카민 용액은 핵과 염색체를 붉게 염색한다.", "a": true}, {"t": "세포가 여러 겹으로 겹치면 염색체를 관찰하기 어렵다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro4': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "잘라 낸 뿌리를 묽은 염산에 담가 데우는 까닭은?", "options": ["색깔을 입히려고", "연하게 만들려고"], "a": ["연하게 만들려고"]}, {"k": "B", "t": "표본에서 가장 많이 보이는 세포는?", "options": ["분열 중인 세포", "분열 전의 세포"], "a": ["분열 전의 세포"]}, {"k": "C", "t": "표본의 세포 하나를 10분 동안 계속 보면?", "options": ["다음 단계로 바뀐다", "모습이 그대로이다"], "a": ["모습이 그대로이다"]}]},
  "sim-prep": {"type": "sim-rp-prep", "title": "탐구 · 현미경 표본 만들기", "guide": "보안경과 장갑을 착용하고, 필요한 것을 차례대로 그림에 끌어요.", "target": {"text": "표본 완성하기"}, "ok": v => !!(v && v.n >= 10)},
  "sim-skip": {"type": "sim-rp-skip", "title": "탐구 · 한 과정을 빼면", "guide": "단추를 눌러 현미경으로 본 모습을 비교해요.", "target": {"text": "네 가지 넘게 비교하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-scope": {"type": "sim-rp-scope", "title": "탐구 · 체세포분열 관찰하기", "guide": "세포를 눌러 크게 보고 어느 단계인지 골라요.", "target": {"text": "다섯 가지 모습 모두 찾기"}, "ok": v => !!(v && v.n >= 5)},
  "sim-order": {"type": "sim-rp-order", "title": "탐구 · 분열 순서대로 놓기", "guide": "사진 네 장을 순서대로 놓고 [확인하기]를 눌러요.", "target": {"text": "순서 맞히기"}, "ok": v => !!(v && v.n >= 1)},
  "q-why": {"type": "choice", "title": "확인 문제 · 용액의 까닭", "guide": "잘라 낸 양파 뿌리를 에탄올과 아세트산을 섞은 용액에 담그는 까닭은?", "choices": ["① 세포의 활동을 멈추게 해 모습을 유지하려고", "② 핵과 염색체를 붉게 염색하려고", "③ 세포의 분열을 더 빠르게 하려고", "④ 세포를 한 겹으로 납작하게 펴려고"], "a": 0},
  "q-step": {"type": "choice", "title": "확인 문제 · 표본 만드는 순서", "guide": "양파 뿌리로 현미경 표본을 만드는 순서로 옳은 것은?", "choices": ["① 해리 → 고정 → 염색 → 분리 → 압착", "② 고정 → 염색 → 압착 → 해리 → 분리", "③ 고정 → 해리 → 염색 → 분리 → 압착", "④ 염색 → 고정 → 분리 → 압착 → 해리"], "a": 2},
  "q-most": {"type": "choice", "title": "확인 문제 · 가장 많은 세포", "guide": "관찰한 시야에서 분열 전의 세포가 가장 많이 보였어요. 그 까닭으로 옳은 것은?", "choices": ["① 표본을 만드는 동안 분열이 모두 거꾸로 되돌아가서", "② 분열하는 시간보다 분열하지 않는 시간이 훨씬 길어서", "③ 아세트산 카민이 분열 중인 세포를 녹여서", "④ 뿌리 끝에서는 분열이 일어나지 않아서"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 표본을 만드는 과정마다 까닭이 있다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 분열 중인 세포보다 분열 전의 세포가 훨씬 많다는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 다른 식물에서도 같은 모습이 보일까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
