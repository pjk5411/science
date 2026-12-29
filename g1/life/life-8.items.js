// 생물의 구성과 다양성 8차시 「보전 방법」에서 학생 기기로 보내는 활동과 정답 (g1/life/tools/build_life.py 가 g1/life/src/lesson8.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231p8';

export const LESSON_ID = 'life-8';
export const LESSON_TITLE = '생물다양성 보전 방법과 단원 정리';

const OX = [{"t": "밖에서 들어온 생물은 생태계에 아무 영향이 없어요.", "a": false}, {"t": "생물다양성 보전은 나라만 하면 돼요.", "a": false}, {"t": "살 곳이 사라지면 생물의 수가 줄 수 있어요.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-save': {"type": "predict", "title": "예상하기 · 어느 쪽이라고 생각하나요?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "도로를 낼 때 동물을 도우려면?", "options": ["길 위아래로 건널 곳을 만든다", "동물이 알아서 피하게 둔다"], "a": ["길 위아래로 건널 곳을 만든다"]}, {"k": "B", "t": "키우던 외래종 물고기를 더 못 키우게 되면?", "options": ["강에 놓아준다", "놓아주지 않는다"], "a": ["놓아주지 않는다"]}, {"k": "C", "t": "철새를 지키는 일은?", "options": ["한 나라만 하면 된다", "여러 나라가 함께해야 한다"], "a": ["여러 나라가 함께해야 한다"]}]},
  "sim-lf-save": {"type": "sim-lf-save", "title": "알맞은 노력 놓기", "guide": "노력 카드를 알맞은 곳에 끌어 놓고 달라지는 모습을 봐요.", "target": {"text": "네 곳 모두"}, "ok": v => !!(v && v.n >= 4)},
  "sim-lf-level": {"type": "sim-lf-level", "title": "누가 할 수 있을까", "guide": "실천 카드를 개인, 사회·국가, 국제 칸으로 끌어요.", "target": {"text": "아홉 장 모두"}, "ok": v => !!(v && v.n >= 9)},
  "q-cause": {"type": "choice", "title": "확인 문제 · 원인", "guide": "사람이 들여온 <b>가시박</b>이 나무와 풀을 덮어 햇빛을 가렸어요. 생물다양성이 줄어드는 원인은?", "choices": ["① 서식지 파괴", "② 과도한 포획", "③ 외래종 유입", "④ 기후 변화"], "a": 2},
  "q-fix": {"type": "choice", "title": "확인 문제 · 노력", "guide": "도로 때문에 <b>서식지가 둘로 나뉘었을 때</b> 가장 알맞은 노력은?", "choices": ["① 생태통로를 만든다", "② 동물을 모두 잡아 가둔다", "③ 외래종을 풀어 준다", "④ 밤에 불을 더 밝힌다"], "a": 0},
  "q-lv": {"type": "choice", "title": "확인 문제 · 실천", "guide": "다음 중 <b>개인이</b> 바로 실천할 수 있는 것은?", "choices": ["① 국립공원 지정", "② 국제 협약 체결", "③ 야생 생물을 캐 오지 않기", "④ 보호법 만들기"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 원인을 알면 방법이 보여요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 외래종은 함부로 놓아주지 않을래요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 우리 학교에는 어떤 생물이 살까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
