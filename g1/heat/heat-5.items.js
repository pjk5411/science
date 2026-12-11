// 열 5차시 「단열」에서 학생 기기로 보내는 활동과 정답 (heat/tools/build_heat.py 가 heat/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'heat-5';
export const LESSON_TITLE = '열 5차시 · 열의 이동 정리와 단열';

const OX = [{"t": "열은 전도·대류·복사 중 한 가지 방식으로만 이동한다.", "a": false}, {"t": "보온병의 두 벽 사이를 진공으로 만들면 전도와 대류를 막을 수 있다.", "a": true}, {"t": "오리털 패딩이 따뜻한 것은 깃털 사이에 갇힌 공기가 열을 잘 전도하지 않기 때문이다.", "a": true}, {"t": "우주 공간은 진공이라서 열이 전혀 이동하지 않는다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 보온병의 비밀을 예상해요", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "보온병의 두 벽 사이를 진공으로 만든 까닭은", "options": ["전도와 대류를 막으려고", "복사를 막으려고", "무게를 줄이려고"], "a": ["전도와 대류를 막으려고"]}, {"k": "B", "t": "보온병 안쪽 벽을 거울처럼 반짝이게 만든 까닭은", "options": ["복사를 되돌려 보내려고", "전도를 막으려고", "보기 좋으라고"], "a": ["복사를 되돌려 보내려고"]}, {"k": "C", "t": "우주 공간에서 우주인에게 열이 오가는 주된 방식은", "options": ["복사", "대류", "전도"], "a": ["복사"]}]},
  "q-thermos": {"type": "choice", "title": "확인 문제 · 보온병의 구조", "guide": "보온병 A 진공층, B 은색 면, C 마개가 주로 막는 열의 이동 방식을 옳게 짝 지은 것은?", "choices": ["① A 전도·대류 · B 복사 · C 대류", "② A 복사 · B 전도 · C 대류", "③ A 대류 · B 전도·대류 · C 복사", "④ A 복사 · B 대류 · C 전도"], "a": 0},
  "q-down": {"type": "choice", "title": "확인 문제 · 오리털 패딩", "guide": "오리털 패딩이 따뜻한 까닭으로 가장 알맞은 것은?", "choices": ["① 깃털이 스스로 열을 만들어 내서", "② 깃털 사이에 갇힌 공기가 열을 잘 전도하지 않아서", "③ 패딩이 햇빛을 흡수해 열을 저장해서", "④ 깃털이 차가운 기운이 들어오는 것을 막아서"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 보온병은 진공으로 전도·대류를, 은색 면으로 복사를 막는다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음엔 우주에서는 열이 안 움직인다고 생각했는데, 복사로 오간다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 진공 보온병도 결국 식는 까닭은 무엇일까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
