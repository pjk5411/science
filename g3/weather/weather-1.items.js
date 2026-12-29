// 날씨와 기후 변화 1차시 「대기권」에서 학생 기기로 보내는 활동과 정답 (g3/weather/tools/build_weather.py 가 g3/weather/src/lesson1.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261229wx1';

export const LESSON_ID = 'weather-1';
export const LESSON_TITLE = '날씨와 기후 변화 1차시 · 네 개의 권역으로 이루어진 대기권';

const OX = [{"t": "대기권은 높이에 따른 기온 변화를 기준으로 네 개의 권역으로 나눈다.", "a": true}, {"t": "높이 올라갈수록 기온은 끝까지 계속 낮아진다.", "a": false}, {"t": "구름이 생기고 비나 눈이 내리는 기상 현상은 주로 성층권에서 나타난다.", "a": false}, {"t": "열권은 기온이 높지만 공기가 매우 희박하다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-air': {"type": "predict", "title": "예상하기 · 하늘 끝까지 올라가면 기온은?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "높이 올라갈수록 기온은 끝까지 계속 낮아진다", "options": ["그렇다", "아니다"], "a": ["아니다"]}, {"k": "B", "t": "높이 올라갈수록 기온이 다시 높아지는 구간이 있다", "options": ["있다", "없다"], "a": ["있다"]}, {"k": "C", "t": "대기권의 가장 바깥쪽은 기온이 매우 낮다", "options": ["그렇다", "아니다"], "a": ["아니다"]}]},
  "sim-probe": {"type": "sim-wx-probe", "title": "실험 · 하늘 끝까지 기온 재기", "guide": "풍선을 끌어 올려 기온을 재고, 풍선이 터지면 관측 로켓을 끌어 올려요. 그래프에서 꺾이는 곳 3곳을 눌러요.", "target": {"text": "120 km까지 재고 꺾이는 곳 3곳 표시하기"}, "ok": v => !!(v && v.n >= 4)},
  "sim-layer": {"type": "sim-wx-layer", "title": "활동 · 현상 카드 놓기", "guide": "현상 카드를 끌어 알맞은 층에 놓아요.", "target": {"text": "카드 9장을 모두 알맞은 층에 놓기"}, "ok": v => !!(v && v.n >= 9)},
  "q-basis": {"type": "choice", "title": "확인 문제 · 권역을 나누는 기준", "guide": "대기권을 대류권, 성층권, 중간권, 열권으로 나누는 기준은?", "choices": ["① 높이에 따른 공기의 양", "② 높이에 따른 기온 변화", "③ 높이에 따른 구름의 양", "④ 지표에서 10 km마다 똑같이"], "a": 1},
  "q-plane": {"type": "choice", "title": "확인 문제 · 여객기가 나는 높이", "guide": "여객기는 보통 높이 약 9~12 km에서 난다. 이 높이에 대한 설명으로 옳은 것은?", "choices": ["① 열권 한가운데이다.", "② 중간권 한가운데이다.", "③ 대류권과 성층권의 경계 근처이다.", "④ 지표 가까운 대류권 아래쪽이다."], "a": 2},
  "q-thermo": {"type": "choice", "title": "확인 문제 · 열권의 특징", "guide": "열권에 대한 설명으로 옳은 것은?", "choices": ["① 공기가 많아 비와 눈이 자주 내린다.", "② 높이 올라갈수록 기온이 낮아진다.", "③ 공기가 매우 희박하고 오로라가 나타난다.", "④ 오존층이 있어 자외선을 흡수한다."], "a": 2},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 대기권은 기온 변화로 대류권, 성층권, 중간권, 열권으로 나눈다."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 높이 올라갈수록 계속 추워진다고 생각했는데, 다시 따뜻해지는 층이 있었어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 태양 에너지를 계속 받는데 지구는 왜 점점 뜨거워지지 않을까?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
