// 태양계 8차시 「일식과 월식」에서 학생 기기로 보내는 활동과 정답 (solar/tools/build_solar.py 가 solar/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'solar-8';
export const LESSON_TITLE = '태양계 8차시 · 일식과 월식';

const OX = [{"t": "일식은 달이 태양을 가리는 현상이다.", "a": true}, {"t": "월식은 달이 지구를 가리는 현상이다.", "a": false}, {"t": "일식은 달의 위상이 망일 때 일어난다.", "a": false}, {"t": "개기 월식 때 달은 붉게 보인다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict': {"type": "predict", "title": "예상하기 · 일식과 월식, 언제 일어날까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "일식이 일어날 때 달의 위상은", "options": ["삭", "상현", "망"], "a": ["삭"]}, {"k": "B", "t": "월식이 일어날 때의 배열은", "options": ["태양-달-지구", "태양-지구-달", "달-태양-지구"], "a": ["태양-지구-달"]}, {"k": "C", "t": "더 넓은 지역에서 볼 수 있는 것은", "options": ["일식", "월식", "똑같다"], "a": ["월식"]}]},
  "q-ecl": {"type": "choice", "title": "확인 문제 · 일식이 일어나는 위치", "guide": "일식이 일어날 수 있는 달의 위치와 그때의 위상은?", "choices": ["① A, 삭", "② A, 망", "③ B, 삭", "④ B, 망"], "a": 0},
  "q-red": {"type": "choice", "title": "확인 문제 · 붉은 달", "guide": "개기 월식 때 달이 붉게 보이는 까닭은?", "choices": ["① 달이 스스로 붉은빛을 내기 때문이다.", "② 지구 대기를 지나며 꺾인 붉은빛이 달에 닿기 때문이다.", "③ 월식 때 태양이 붉어지기 때문이다.", "④ 달 표면의 화산이 폭발하기 때문이다."], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 일식은 삭, 월식은 망일 때 일어난다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 개기 월식 때 달은 지구 대기를 지난 붉은빛 때문에 붉게 보인다."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 왜 삭마다 일식이 일어나지는 않을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
