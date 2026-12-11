// 전기 5차시 「옴의 법칙」에서 학생 기기로 보내는 활동과 정답 (g2/electricity/tools/build_electricity.py 가 g2/electricity/src/lesson5.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261211r7';

export const LESSON_ID = 'electricity-5';
export const LESSON_TITLE = '전기와 자기 5차시 · 옴의 법칙과 도체·부도체·반도체';

const OX = [{"t": "저항이 일정할 때 전압이 2배가 되면 전류의 세기도 2배가 된다.", "a": true}, {"t": "도선에 걸리는 전압을 높이면 도선의 저항도 커진다.", "a": false}, {"t": "도선에 흐르는 전류가 커지면 그 도선의 저항은 작아진다.", "a": false}, {"t": "고무는 전류가 거의 흐르지 못하는 부도체이다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-ohm2': {"type": "predict", "title": "예상하기 · 전압과 저항을 바꾸면 전류는 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "저항이 그대로일 때 전압이 2배가 되면 전류의 세기는", "options": ["그대로이다", "2배가 된다", "4배가 된다"], "a": ["2배가 된다"]}, {"k": "B", "t": "전압이 그대로일 때 저항이 2배가 되면 전류의 세기는", "options": ["2배가 된다", "그대로이다", "절반이 된다"], "a": ["절반이 된다"]}, {"k": "C", "t": "전압을 높이면 저항기 자체의 저항은", "options": ["커진다", "작아진다", "변하지 않는다"], "a": ["변하지 않는다"]}]},
  "sim-ohm": {"type": "sim-ohm", "title": "탐구 · 전압과 저항을 바꾸며 전류 측정하기", "guide": "5 Ω, 10 Ω, 20 Ω 저항기를 하나씩 끼우고 전압을 조금씩 높이며 전류를 기록한 뒤 「제출」을 눌러요.", "target": {"text": "세 저항기에서 전압을 높여 가며 전류를 기록해요"}, "ok": v => !!(v && v.saw && v.saw[5] && v.saw[10] && v.saw[20])},
  "sim-mat": {"type": "sim-mat", "title": "탐구 · 물질에 따라 전류가 달라질까?", "guide": "여러 물질을 회로에 끼워 전류를 비교해요. 도체, 반도체, 부도체를 모두 해 보고 「제출」을 눌러요.", "target": {"text": "도체, 반도체, 부도체를 포함해 4가지 이상 끼워 전류를 비교해요"}, "ok": v => !!(v && v.groups && v.groups.length >= 3 && v.n >= 4)},
  "q-ratio": {"type": "choice", "title": "확인 문제 · 옴의 법칙 계산", "guide": "저항이 5 Ω인 전열선에 10 V의 전압을 걸면 흐르는 전류의 세기는?", "choices": ["① 0.5 A", "② 2 A", "③ 5 A", "④ 50 A"], "a": 1},
  "q-speaker": {"type": "choice", "title": "확인 문제 · 스피커 볼륨", "guide": "전압이 일정한 오디오에서 볼륨 조절기(가변 저항)로 스피커의 소리를 키우려면 저항을 어떻게 해야 할까?", "choices": ["① 저항을 크게 한다.", "② 저항을 작게 한다.", "③ 저항은 소리와 관계없다.", "④ 저항을 크게 하고 전압을 낮춘다."], "a": 1},
  "q-graph5": {"type": "choice", "title": "확인 문제 · 그래프에서 저항 구하기", "guide": "그림은 어떤 도체에 걸리는 전압과 전류의 관계를 나타낸 그래프이다. 이 도체의 저항은?", "choices": ["① 0.2 Ω", "② 5 Ω", "③ 12 Ω", "④ 20 Ω"], "a": 1},
  "q-conductor": {"type": "choice", "title": "확인 문제 · 도체와 부도체", "guide": "다음 중 부도체인 것은?", "choices": ["① 철 클립", "② 연필심", "③ 지우개", "④ 구리선"], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 전류의 세기는 전압에 비례하고 저항에 반비례한다. I = V ÷ R"}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 저항은 전압이나 전류에 따라 달라지는 줄 알았는데 물질과 모양으로 정해진다는 걸 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 저항을 두 개 이상 연결하면 전류는 어떻게 될까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
