// 교육과정 틀: 학년 · 단원 · 차시 · 성취기준 (2022 개정 과학과 교육과정, 교육부 고시 제2022-33호 [별책 9])
// 새 단원을 만들면 여기에 단원과 차시를 더하면 수업 기록 · 세특 초안이 자동으로 따라와요.
// 교과서 쪽수는 출판사마다 달라서 적지 않는다.

export const STANDARDS = {
  '9과02-01': '세포는 생명 활동이 일어나는 기본 단위임을 이해하고, 세포의 구조와 기능의 관계를 추론할 수 있다.',
  '9과02-02': '생물의 유기적 구성 단계를 이해하고, 동물과 식물을 비교하여 분석할 수 있다.',
  '9과02-03': '생물다양성을 이해하고, 변이와 생물다양성의 관계를 추론할 수 있다.',
  '9과02-04': '종의 개념과 분류 체계를 이해하고, 생물을 계 수준에서 분류할 수 있다.',
  '9과02-05': '생물다양성보전의 필요성을 이해하고, 생물다양성 유지를 위한 방안을 조사하고 실천할 수 있다.',
  '9과03-01': '온도와 열평형 과정을 물질을 구성하는 입자들의 배치나 움직임 등으로 설명할 수 있다.',
  '9과03-02': '열은 전도, 대류, 복사로 전달됨을 알고, 열전달 과정을 모형 등을 사용하여 다양하게 표현할 수 있다.',
  '9과03-03': '물질에 따라 비열과 열팽창 정도가 다름을 알고, 이러한 성질이 일상생활에서 유용하게 활용됨을 인식할 수 있다.',
  '9과04-01': '확산 및 증발 현상을 관찰하여 물질을 구성하는 입자가 운동하고 있음을 추론할 수 있다.',
  '9과04-02': '물질의 세 가지 상태의 특징을 설명하고, 이를 입자 모형으로 표현할 수 있다.',
  '9과04-03': '여러 가지 물질의 상태 변화를 관찰하고, 이를 입자 모형으로 설명할 수 있다.',
  '9과04-04': '물질의 상태 변화와 열에너지 출입 관계를 이해하고, 이를 실생활에 적용하여 과학의 유용성을 인식할 수 있다.',
  '9과05-01': '물체에 작용하는 힘을 화살표를 이용하여 나타내고, 힘의 평형을 이루는 조건을 설명할 수 있다.',
  '9과05-02': '중력, 탄성력, 마찰력, 부력을 이해하고, 각 힘의 특징을 크기와 방향으로 설명할 수 있다.',
  '9과05-03': '알짜힘이 0이 아닐 때 물체의 운동 상태가 변함을 알고, 그 예를 조사하여 분류할 수 있다.',
  '9과05-04': '다양한 사례에서 작용하는 힘과 힘의 평형 관계를 설명하고, 일상생활에서 힘의 특징을 이용한 기구나 장치를 설계할 수 있다.',
  '9과06-01': '압력의 의미를 알고, 기체의 압력을 입자의 운동으로 설명할 수 있다.',
  '9과06-02': '기체의 압력과 부피 관계를 실험 결과로부터 알아내고, 이를 입자 모형으로 해석할 수 있다.',
  '9과06-03': '기체의 온도와 부피 관계를 실험 결과로부터 알아내고, 이를 입자 모형으로 해석할 수 있다.',
  '9과07-01': '태양계를 구성하는 천체의 특징을 알고, 행성을 목성형 행성과 지구형 행성으로 구분할 수 있다.',
  '9과07-02': '태양의 표면과 대기에서 일어나는 현상을 알고, 태양의 활동이 지구에 미치는 영향을 추론할 수 있다.',
  '9과07-03': '지구 자전에 의한 천체의 겉보기 운동과 지구 공전에 의한 별자리 변화를 이해하고, 밤하늘 천체에 호기심을 가진다.',
  '9과07-04': '달을 관측하여 달의 위상 변화 원리를 이해하고, 일식과 월식을 설명할 수 있다.',
  '9과08-01': '물질의 특성의 의미를 알고, 실험을 통해 밀도, 용해도, 녹는점, 끓는점 등을 설명할 수 있다.',
  '9과08-02': '물질의 특성을 근거로 우리 주변의 물질을 순물질과 혼합물로 분류할 수 있다.',
  '9과08-03': '물질의 특성을 이용하여 혼합물이 분리되는 원리를 이해하고, 이를 이용한 사례를 주변에서 찾을 수 있다.',
  '9과09-01': '지구계의 구성 요소를 알고, 지권의 층상 구조와 그 특징을 조사·발표할 수 있다.',
  '9과09-02': '조암 광물의 주요 특성을 관찰하고, 암석과 광물의 활용 방안 및 자원으로서 가치에 대해 조사할 수 있다.',
  '9과09-03': '지각을 이루는 암석을 생성 과정에 따라 분류하고, 암석의 순환 과정을 설명할 수 있다.',
  '9과09-04': '풍화 과정을 이해하고, 토양 생성 과정을 풍화 작용의 예로 설명할 수 있다.',
  '9과09-05': '대륙 이동설을 이해하고, 지진과 화산이 발생하는 지역의 분포를 판의 경계와 관련지어 설명할 수 있다.',
  '9과10-01': '빛의 반사와 굴절의 원리를 이해하고, 물체를 보는 과정을 빛의 경로를 이용하여 표현할 수 있다.',
  '9과10-02': '평면거울에서 상이 생기는 원리를 설명하고, 일상생활에서 사용되는 거울과 렌즈의 종류를 분류하고 상의 특징을 비교할 수 있다.',
  '9과10-03': '물체의 색을 빛의 반사와 관련지어 설명하고, 영상 장치에서 빛의 합성을 이용하여 다양한 색이 표현되는 원리를 이해할 수 있다.',
  '9과10-04': '파동의 발생과 전달 과정을 이해하고, 소리의 특성을 진폭, 진동수, 파형 등의 과학적 용어로 표현할 수 있다.',
  '9과11-01': '원소와 화합물의 정의를 알고, 원소와 화합물을 화학식으로 표현할 수 있다.',
  '9과11-02': '원소를 구성하는 입자인 원자는 양성자, 중성자, 전자로 구성되며, 양성자의 수에 따라 원소의 종류가 달라짐을 입자 모형을 활용하여 설명할 수 있다.',
  '9과11-03': '원소는 양성자의 수에 따라 주기율표에 배치됨을 알고, 주기율표에서 성질이 유사한 원소를 찾을 수 있다.',
  '9과11-04': '물질을 이루는 입자는 원자, 분자, 이온 등으로 존재할 수 있음을 알고, 이온은 전하를 띠고 있음을 설명할 수 있다.',
  '9과14-01': '마찰 전기, 정전기 유도 현상을 관찰하고, 이를 전기력과 원자 모형을 이용하여 설명할 수 있다.',
  '9과14-02': '전기 회로에서 전류를 모형으로 설명하고, 실험을 통해 저항, 전류, 전압 사이의 관계를 이끌어낼 수 있다.',
  '9과14-03': '저항의 직렬연결과 병렬연결의 특징을 비교하고, 일상생활에서 전기 에너지가 다양한 형태의 에너지로 전환됨을 소비 전력과 관련지어 설명할 수 있다.',
  '9과14-04': '자기장 안에 놓인 전류가 흐르는 코일이 받는 힘의 특성을 추리하고, 전동기 등 일상생활에서 활용한 예를 찾을 수 있다.',
  '9과16-01': '물리 변화와 화학 변화의 의미를 알고, 화학 변화에서 새로운 물질이 생성됨을 관찰할 수 있다.',
  '9과16-02': '간단한 화학 반응을 화학 반응식으로 표현하고, 화학 반응식에서 계수의 비를 입자 수의 비로 해석할 수 있다.',
  '9과16-03': '화학 반응에서 질량이 보존됨을 실험을 통해 추론할 수 있다.',
  '9과16-04': '화합물을 구성하는 성분 원소의 질량비가 일정함을 실험 자료를 해석하여 설명할 수 있다.',
  '9과16-05': '기체 반응에서 기체 부피 사이의 비가 일정함을 실험 자료를 해석하여 설명할 수 있다.',
  '9과16-06': '화학 반응에서 열에너지가 출입함을 알고, 생활 속 사례를 조사하여 발표할 수 있다.',
  '9과17-01': '지구 대기권을 4개 권역으로 구분하며, 온실 효과와 지구 온난화를 복사 평형의 관점으로 설명할 수 있다.',
  '9과17-02': '대기 대순환에서 위도별 바람의 특성을 파악하고, 대기 대순환의 역할을 설명할 수 있다.',
  '9과17-03': '상대 습도, 단열 팽창 및 응결 현상의 관계를 이해하고, 구름의 생성과 강수 과정을 설명할 수 있다.',
  '9과17-04': '기압, 기단, 전선의 개념을 이해하고, 일기도에서 저기압과 고기압의 분포에 따른 날씨를 해석할 수 있다.',
};
// 세특 문장에 쓰는 짧은 이름
export const STD_SHORT = {
  '9과02-01': '세포의 관찰과 구조·기능',
  '9과02-02': '생물의 유기적 구성 단계',
  '9과02-03': '변이와 생물다양성',
  '9과02-04': '종의 개념과 생물의 5계 분류',
  '9과02-05': '생물다양성보전의 필요성과 방안',
  '9과03-01': '온도와 열평형의 입자 모형 설명',
  '9과03-02': '열의 이동 방식과 모형 표현',
  '9과03-03': '비열과 열팽창의 활용',
  '9과04-01': '확산·증발로 입자 운동 추론',
  '9과04-02': '세 가지 상태와 입자 모형',
  '9과04-03': '상태 변화의 입자 모형 설명',
  '9과04-04': '상태 변화와 열에너지 출입',
  '9과05-01': '힘의 표현과 평형',
  '9과05-02': '여러 가지 힘의 특징',
  '9과05-03': '알짜힘과 운동 상태 변화',
  '9과05-04': '힘의 평형 관계와 장치 설계',
  '9과06-01': '압력과 기체의 압력',
  '9과06-02': '기체의 압력과 부피 관계',
  '9과06-03': '기체의 온도와 부피 관계',
  '9과07-01': '태양계 구성 천체와 행성 분류',
  '9과07-02': '태양 활동과 지구에 미치는 영향',
  '9과07-03': '지구의 자전·공전과 천체의 겉보기 운동',
  '9과07-04': '달의 위상 변화와 일식·월식',
  '9과08-01': '물질의 특성의 의미와 밀도·용해도·녹는점·끓는점',
  '9과08-02': '물질의 특성으로 순물질과 혼합물 분류',
  '9과08-03': '물질의 특성을 이용한 혼합물 분리',
  '9과09-01': '지구계의 구성 요소와 지권의 층상 구조',
  '9과09-02': '광물의 특성과 암석·광물의 활용',
  '9과09-03': '암석의 생성 과정에 따른 분류와 순환',
  '9과09-04': '풍화 작용과 토양의 생성',
  '9과09-05': '대륙 이동설과 판의 경계',
  '9과10-01': '빛의 반사·굴절과 물체를 보는 과정',
  '9과10-02': '평면거울의 상과 거울·렌즈',
  '9과10-03': '물체의 색과 빛의 합성',
  '9과10-04': '파동의 전달과 소리의 특성',
  '9과11-01': '원소·화합물과 화학식',
  '9과11-02': '원자의 구조와 원소의 종류',
  '9과11-03': '주기율표',
  '9과11-04': '원자·분자·이온',
  '9과14-01': '마찰 전기와 정전기 유도의 원자 모형 설명',
  '9과14-02': '전류의 모형 설명과 전압·저항의 관계',
  '9과14-03': '저항의 연결과 전기 에너지 전환',
  '9과14-04': '전류가 흐르는 코일이 받는 힘과 전동기',
  '9과16-01': '물리 변화와 화학 변화',
  '9과16-02': '화학 반응식과 입자 수의 비',
  '9과16-03': '질량 보존의 추론',
  '9과16-04': '일정 성분비의 해석',
  '9과16-05': '기체 반응의 부피비',
  '9과16-06': '화학 반응의 열에너지 출입',
  '9과17-01': '대기권 구분과 온실 효과·지구 온난화',
  '9과17-02': '대기 대순환과 위도별 바람',
  '9과17-03': '상대 습도·단열 팽창과 구름·강수',
  '9과17-04': '기압·기단·전선과 일기도 해석',
};

export const UNITS = [
  {
    id: 'life', grade: 1, course: '과학1', no: 2, title: '생물의 구성과 다양성', area: '생명', dir: 'g1/life/',
    standards: ['9과02-01', '9과02-02', '9과02-03', '9과02-04', '9과02-05'],
    // 8차시 구성(선생님 결정 2026-12-22). 차시를 만들 때마다 차례로 더해요
    lessons: [
      { id: 'life-1', n: 1, title: '세포 관찰', std: ['9과02-01'], page: 'lesson1.html' },
      { id: 'life-2', n: 2, title: '세포의 구조와 기능', std: ['9과02-01'], page: 'lesson2.html' },
      { id: 'life-3', n: 3, title: '생물의 구성 단계', std: ['9과02-02'], page: 'lesson3.html' },
      { id: 'life-4', n: 4, title: '변이와 생물다양성', std: ['9과02-03'], page: 'lesson4.html' },
      { id: 'life-5', n: 5, title: '생물 분류와 종', std: ['9과02-04'], page: 'lesson5.html' },
      { id: 'life-6', n: 6, title: '생물의 5계', std: ['9과02-04'], page: 'lesson6.html' },
      { id: 'life-7', n: 7, title: '생물다양성보전의 필요성', std: ['9과02-05'], page: 'lesson7.html' },
      { id: 'life-8', n: 8, title: '생물다양성 보전 방법', std: ['9과02-05'], page: 'lesson8.html' },
    ],
  },
  {
    id: 'heat', grade: 1, course: '과학1', no: 3, title: '열', area: '운동과 에너지', dir: 'g1/heat/',
    standards: ['9과03-01', '9과03-02', '9과03-03'],
    lessons: [
      { id: 'heat-1', n: 1, title: '온도와 입자 운동', std: ['9과03-01'] },
      { id: 'heat-2', n: 2, title: '열평형', std: ['9과03-01'] },
      { id: 'heat-3', n: 3, title: '전도', std: ['9과03-02'] },
      { id: 'heat-4', n: 4, title: '대류와 복사', std: ['9과03-02'] },
      { id: 'heat-5', n: 5, title: '열의 이동 정리 · 단열', std: ['9과03-02'] },
      { id: 'heat-6', n: 6, title: '비열', std: ['9과03-03'] },
      { id: 'heat-7', n: 7, title: '열팽창', std: ['9과03-03'] },
      { id: 'heat-8', n: 8, title: '단원 정리 · 열 사용 설명서', std: ['9과03-01', '9과03-02', '9과03-03'] },
    ],
  },
  {
    id: 'state', grade: 1, course: '과학1', no: 4, title: '물질의 상태 변화', area: '물질', dir: 'g1/state/',
    standards: ['9과04-01', '9과04-02', '9과04-03', '9과04-04'],
    // 8차시로 만드는 중(선생님 결정 2026-12-18). 만든 차시만 적어요.
    lessons: [
      { id: 'state-1', n: 1, title: '증발', std: ['9과04-01'] },
      { id: 'state-2', n: 2, title: '확산', std: ['9과04-01'] },
      { id: 'state-3', n: 3, title: '세 가지 상태', std: ['9과04-02'] },
      { id: 'state-4', n: 4, title: '상태 변화의 종류', std: ['9과04-03'] },
      { id: 'state-5', n: 5, title: '질량과 부피', std: ['9과04-03'] },
      { id: 'state-6', n: 6, title: '열 흡수', std: ['9과04-04'] },
      { id: 'state-7', n: 7, title: '열 방출', std: ['9과04-04'] },
      { id: 'state-8', n: 8, title: '열의 이용과 단원 정리', std: ['9과04-04'] },
    ],
  },
  {
    id: 'force', grade: 1, course: '과학1', no: 5, title: '힘의 작용', area: '운동과 에너지', dir: 'g1/force/',
    standards: ['9과05-01', '9과05-02', '9과05-03', '9과05-04'],
    lessons: [
      { id: 'force-1', n: 1, title: '힘의 표현', std: ['9과05-01'] },
      { id: 'force-2', n: 2, title: '힘의 평형', std: ['9과05-01'] },
      { id: 'force-3', n: 3, title: '중력', std: ['9과05-02'] },
      { id: 'force-4', n: 4, title: '탄성력', std: ['9과05-02'] },
      { id: 'force-5', n: 5, title: '마찰력', std: ['9과05-02'] },
      { id: 'force-6', n: 6, title: '부력', std: ['9과05-02'] },
      { id: 'force-7', n: 7, title: '힘과 운동', std: ['9과05-03'] },
      { id: 'force-8', n: 8, title: '힘의 평형 관계 · 단원 정리', std: ['9과05-04'] },
    ],
  },
  {
    id: 'gas', grade: 1, course: '과학1', no: 6, title: '기체의 성질', area: '물질', dir: 'g1/gas/',
    standards: ['9과06-01', '9과06-02', '9과06-03'],
    // 9차시는 대단원 마무리라 수업 화면이 없어요.
    lessons: [
      { id: 'gas-1', n: 1, title: '기체의 압력', std: ['9과06-01'], page: 'gas1.html' },
      { id: 'gas-2', n: 2, title: '기체의 압력과 부피 (탐구)', std: ['9과06-02'], page: 'gas2.html' },
      { id: 'gas-3', n: 3, title: '보일 법칙', std: ['9과06-02'], page: 'gas3.html' },
      { id: 'gas-4', n: 4, title: '생활 속 압력과 부피', std: ['9과06-02'], page: 'gas4.html' },
      { id: 'gas-5', n: 5, title: '오줌싸개 인형의 비밀', std: ['9과06-03'], page: 'gas5.html' },
      { id: 'gas-6', n: 6, title: '기체의 온도와 부피 (탐구)', std: ['9과06-03'], page: 'gas6.html' },
      { id: 'gas-7', n: 7, title: '샤를 법칙', std: ['9과06-03'], page: 'gas7.html' },
      { id: 'gas-8', n: 8, title: '생활 속 온도와 부피 · 단원 정리', std: ['9과06-03'], page: 'gas8.html' },
    ],
  },
  {
    id: 'solar', grade: 1, course: '과학1', no: 7, title: '태양계', area: '지구와 우주', dir: 'g1/solar/',
    standards: ['9과07-01', '9과07-02', '9과07-03', '9과07-04'],
    // 차시를 만들 때마다 여기에 더해요
    lessons: [
      { id: 'solar-1', n: 1, title: '태양계 구성 천체', std: ['9과07-01'] },
      { id: 'solar-2', n: 2, title: '행성 관측과 행성 분류', std: ['9과07-01'] },
      { id: 'solar-3', n: 3, title: '태양의 표면과 대기', std: ['9과07-02'] },
      { id: 'solar-4', n: 4, title: '태양 활동과 지구', std: ['9과07-02'] },
      { id: 'solar-5', n: 5, title: '자전과 일주 운동', std: ['9과07-03'] },
      { id: 'solar-6', n: 6, title: '공전과 별자리 변화', std: ['9과07-03'] },
      { id: 'solar-7', n: 7, title: '달의 위상', std: ['9과07-04'] },
      { id: 'solar-8', n: 8, title: '일식과 월식', std: ['9과07-04'] },
      { id: 'solar-9', n: 9, title: '천체 망원경 관측', std: ['9과07-04'] },
    ],
  },
  {
    id: 'property', grade: 2, course: '과학2', no: 1, title: '물질의 특성', area: '물질', dir: 'g2/property/',
    standards: ['9과08-01', '9과08-02', '9과08-03'],
    // 8차시 구성(선생님 결정 2026-12-20). 차시를 만들 때마다 차례로 더해요
    lessons: [
      { id: 'property-1', n: 1, title: '물질의 특성과 밀도', std: ['9과08-01'], page: 'lesson1.html' },
      { id: 'property-2', n: 2, title: '용해와 용해도', std: ['9과08-01'], page: 'lesson2.html' },
      { id: 'property-3', n: 3, title: '기체의 용해도', std: ['9과08-01'], page: 'lesson3.html' },
      { id: 'property-4', n: 4, title: '녹는점과 끓는점', std: ['9과08-01'], page: 'lesson4.html' },
      { id: 'property-5', n: 5, title: '순물질과 혼합물', std: ['9과08-02'], page: 'lesson5.html' },
      { id: 'property-6', n: 6, title: '밀도·용해도 차를 이용한 분리', std: ['9과08-03'], page: 'lesson6.html' },
      { id: 'property-7', n: 7, title: '끓는점·녹는점 차를 이용한 분리', std: ['9과08-03'], page: 'lesson7.html' },
      { id: 'property-8', n: 8, title: '혼합물 분리 실험 설계', std: ['9과08-02', '9과08-03'], page: 'lesson8.html' },
    ],
  },
  {
    id: 'crust', grade: 2, course: '과학2', no: 2, title: '지권의 변화', area: '지구와 우주', dir: 'g2/crust/',
    standards: ['9과09-01', '9과09-02', '9과09-03', '9과09-04', '9과09-05'],
    // 9차시 구성(지도서 15시간, 2026-12-22 정함). 차시를 만들 때마다 차례로 더해요
    lessons: [
      { id: 'crust-1', n: 1, title: '지구계와 지권의 층상 구조', std: ['9과09-01'], page: 'lesson1.html' },
      { id: 'crust-2', n: 2, title: '광물의 특성', std: ['9과09-02'], page: 'lesson2.html' },
      { id: 'crust-3', n: 3, title: '화성암', std: ['9과09-03'], page: 'lesson3.html' },
      { id: 'crust-4', n: 4, title: '퇴적암', std: ['9과09-03'], page: 'lesson4.html' },
      { id: 'crust-5', n: 5, title: '변성암과 암석의 쓰임', std: ['9과09-02', '9과09-03'], page: 'lesson5.html' },
      { id: 'crust-6', n: 6, title: '암석의 순환', std: ['9과09-03'], page: 'lesson6.html' },
      { id: 'crust-7', n: 7, title: '풍화와 토양', std: ['9과09-04'], page: 'lesson7.html' },
      { id: 'crust-8', n: 8, title: '대륙의 옛 모습', std: ['9과09-05'], page: 'lesson8.html' },
      { id: 'crust-9', n: 9, title: '흔들리는 땅의 지도', std: ['9과09-05'], page: 'lesson9.html' },
    ],
  },
  {
    id: 'light', grade: 2, course: '과학2', no: 3, title: '빛과 파동', area: '운동과 에너지', dir: 'g2/light/',
    standards: ['9과10-01', '9과10-02', '9과10-03', '9과10-04'],
    // 10차시 구성(지도서 13시간, 2026-12-23 정함). 차시를 만들 때마다 차례로 더해요
    lessons: [
      { id: 'light-1', n: 1, title: '빛의 반사와 굴절', std: ['9과10-01'], page: 'lesson1.html' },
      { id: 'light-2', n: 2, title: '물체가 보이는 길', std: ['9과10-01'], page: 'lesson2.html' },
      { id: 'light-3', n: 3, title: '거울 속 모습', std: ['9과10-02'], page: 'lesson3.html' },
      { id: 'light-4', n: 4, title: '거울과 렌즈', std: ['9과10-02'], page: 'lesson4.html' },
      { id: 'light-5', n: 5, title: '물체의 색', std: ['9과10-03'], page: 'lesson5.html' },
      { id: 'light-6', n: 6, title: '빛의 합성', std: ['9과10-03'], page: 'lesson6.html' },
      { id: 'light-7', n: 7, title: '파동의 발생과 전달', std: ['9과10-04'], page: 'lesson7.html' },
      { id: 'light-8', n: 8, title: '파동이 실어 나르는 것', std: ['9과10-04'], page: 'lesson8.html' },
      { id: 'light-9', n: 9, title: '소리를 눈으로 보기', std: ['9과10-04'], page: 'lesson9.html' },
      { id: 'light-10', n: 10, title: '소리를 과학의 말로', std: ['9과10-04'], page: 'lesson10.html' },
    ],
  },
  {
    id: 'element', grade: 2, course: '과학2', no: 4, title: '물질의 구성', area: '물질', dir: 'g2/element/',
    standards: ['9과11-01', '9과11-02', '9과11-03', '9과11-04'],
    // 8차시 구성(지도서 11시간, 2026-12-23 정함). 차시를 만들 때마다 차례로 더해요
    lessons: [
      { id: 'element-1', n: 1, title: '원소와 화합물', std: ['9과11-01'], page: 'lesson1.html' },
      { id: 'element-2', n: 2, title: '원소 기호', std: ['9과11-01'], page: 'lesson2.html' },
      { id: 'element-3', n: 3, title: '화학식', std: ['9과11-01'], page: 'lesson3.html' },
      { id: 'element-4', n: 4, title: '원자의 구조와 원소의 종류', std: ['9과11-02'], page: 'lesson4.html' },
      { id: 'element-5', n: 5, title: '주기율표의 배치', std: ['9과11-03'], page: 'lesson5.html' },
    ],
  },
  {
    id: 'electricity', grade: 2, course: '과학2', no: 7, title: '전기와 자기', area: '운동과 에너지', dir: 'g2/electricity/',
    standards: ['9과14-01', '9과14-02', '9과14-03', '9과14-04'],
    // 8차시부터 차례로 더해요
    lessons: [
      { id: 'electricity-1', n: 1, title: '마찰 전기', std: ['9과14-01'], page: 'lesson1.html' },
      { id: 'electricity-2', n: 2, title: '정전기 유도', std: ['9과14-01'], page: 'lesson2.html' },
      { id: 'electricity-3', n: 3, title: '전류와 전압', std: ['9과14-02'], page: 'lesson3.html' },
      { id: 'electricity-4', n: 4, title: '전류, 전압, 저항 사이의 관계', std: ['9과14-02'], page: 'lesson4.html' },
      { id: 'electricity-5', n: 5, title: '옴의 법칙과 도체·부도체·반도체', std: ['9과14-02'], page: 'lesson5.html' },
      { id: 'electricity-6', n: 6, title: '저항의 직렬연결과 병렬연결', std: ['9과14-03'], page: 'lesson6.html' },
      { id: 'electricity-7', n: 7, title: '전기 에너지의 전환과 소비 전력', std: ['9과14-03'], page: 'lesson7.html' },
      { id: 'electricity-8', n: 8, title: '코일 주위의 자기장', std: ['9과14-04'], page: 'lesson8.html' },
      { id: 'electricity-9', n: 9, title: '자기장 속 코일이 받는 힘', std: ['9과14-04'], page: 'lesson9.html' },
      { id: 'electricity-10', n: 10, title: '전동기와 생활 속 활용', std: ['9과14-04'], page: 'lesson10.html' },
    ],
  },
  {
    id: 'reaction', grade: 3, course: '과학3', no: 1, title: '화학 반응의 규칙성', area: '물질', dir: 'g3/reaction/',
    standards: ['9과16-01', '9과16-02', '9과16-03', '9과16-04', '9과16-05', '9과16-06'],
    // 2차시부터 차례로 더해요
    lessons: [
      { id: 'reaction-1', n: 1, title: '물질의 변화', std: ['9과16-01'], page: 'lesson1.html' },
      { id: 'reaction-2', n: 2, title: '새로운 물질의 생성', std: ['9과16-01'], page: 'lesson2.html' },
      { id: 'reaction-3', n: 3, title: '화학 반응을 표현하는 화학 반응식', std: ['9과16-02'], page: 'lesson3.html' },
      { id: 'reaction-4', n: 4, title: '화학 반응식으로 알 수 있는 것', std: ['9과16-02'], page: 'lesson4.html' },
      { id: 'reaction-5', n: 5, title: '화학 반응에서 보존되는 질량', std: ['9과16-03'], page: 'lesson5.html' },
      { id: 'reaction-6', n: 6, title: '화학 반응에서 보존되는 질량 (2)', std: ['9과16-03'], page: 'lesson6.html' },
      { id: 'reaction-7', n: 7, title: '일정 성분비 법칙', std: ['9과16-04'], page: 'lesson7.html' },
      { id: 'reaction-8', n: 8, title: '일정 성분비 법칙이 성립하는 까닭', std: ['9과16-04'], page: 'lesson8.html' },
      { id: 'reaction-9', n: 9, title: '기체 반응 법칙', std: ['9과16-05'], page: 'lesson9.html' },
      { id: 'reaction-10', n: 10, title: '화학 반응에서의 열에너지 출입', std: ['9과16-06'], page: 'lesson10.html' },
      { id: 'reaction-11', n: 11, title: '열에너지가 출입하는 화학 반응 이용', std: ['9과16-06'], page: 'lesson11.html' },
    ],
  },
  {
    id: 'weather', grade: 3, course: '과학3', no: 2, title: '날씨와 기후 변화', area: '지구와 우주', dir: 'g3/weather/',
    standards: ['9과17-01', '9과17-02', '9과17-03', '9과17-04'],
    // 14차시 구성(선생님 결정 2026-12-15). 차시를 만들 때마다 차례로 더해요
    lessons: [
      { id: 'weather-1', n: 1, title: '네 개의 권역으로 이루어진 대기권', std: ['9과17-01'], page: 'lesson1.html' },
      { id: 'weather-2', n: 2, title: '복사 평형', std: ['9과17-01'], page: 'lesson2.html' },
      { id: 'weather-3', n: 3, title: '지구와 달의 온도 차이와 온실 효과', std: ['9과17-01'], page: 'lesson3.html' },
      { id: 'weather-4', n: 4, title: '지구 온난화와 환경 재난', std: ['9과17-01'], page: 'lesson4.html' },
      { id: 'weather-5', n: 5, title: '대기 대순환과 위도별 바람', std: ['9과17-02'], page: 'lesson5.html' },
      { id: 'weather-6', n: 6, title: '위도별 에너지와 대기 대순환의 역할', std: ['9과17-02'], page: 'lesson6.html' },
      { id: 'weather-7', n: 7, title: '포화 수증기압과 상대 습도', std: ['9과17-03'], page: 'lesson7.html' },
      { id: 'weather-8', n: 8, title: '공기의 상승과 구름 생성', std: ['9과17-03'], page: 'lesson8.html' },
      { id: 'weather-9', n: 9, title: '강수 과정', std: ['9과17-03'], page: 'lesson9.html' },
      { id: 'weather-10', n: 10, title: '기압과 바람', std: ['9과17-04'], page: 'lesson10.html' },
      { id: 'weather-11', n: 11, title: '기단', std: ['9과17-04'], page: 'lesson11.html' },
      { id: 'weather-12', n: 12, title: '전선', std: ['9과17-04'], page: 'lesson12.html' },
      { id: 'weather-13', n: 13, title: '고기압과 저기압', std: ['9과17-04'], page: 'lesson13.html' },
      { id: 'weather-14', n: 14, title: '일기도와 위성·레이더 영상 해석', std: ['9과17-04'], page: 'lesson14.html' },
    ],
  },
  {
    id: 'ocean', grade: 3, course: '과학3', no: 3, title: '수권과 해수의 순환', area: '지구와 우주', dir: 'g3/ocean/',
    standards: ['9과18-01', '9과18-02', '9과18-03'],
    // 8차시 구성(선생님 결정 2026-12-20). 차시를 만들 때마다 차례로 더해요
    lessons: [
      { id: 'ocean-1', n: 1, title: '수권의 분포', std: ['9과18-01'], page: 'lesson1.html' },
      { id: 'ocean-2', n: 2, title: '수자원과 지하수', std: ['9과18-01'], page: 'lesson2.html' },
      { id: 'ocean-3', n: 3, title: '위도와 깊이에 따른 해수의 온도', std: ['9과18-02'], page: 'lesson3.html' },
      { id: 'ocean-4', n: 4, title: '해수의 연직 수온 분포 실험', std: ['9과18-02'], page: 'lesson4.html' },
      { id: 'ocean-5', n: 5, title: '해수의 염류와 염분', std: ['9과18-02'], page: 'lesson5.html' },
      { id: 'ocean-6', n: 6, title: '우리나라 주변 바다의 수온과 염분', std: ['9과18-02'], page: 'lesson6.html' },
      { id: 'ocean-7', n: 7, title: '해류가 생기는 까닭과 북태평양 아열대 순환', std: ['9과18-03'], page: 'lesson7.html' },
      { id: 'ocean-8', n: 8, title: '해류의 역할과 단원 정리', std: ['9과18-03'], page: 'lesson8.html' },
    ],
  },
  {
    // 특별 단원(교육과정 밖). 학년 목록에는 안 나오고(grade 0), 수업 목록의 「특별 · 양자역학」 줄에서 열어요.
    // 학생 앱 연결: 화면 quantum/lessonN.html · 문항 quantum/quantum-N.items.js. 새 장을 만들면 여기에 한 줄 더해요.
    id: 'quantum', grade: 0, course: '특별', no: 0, title: '양자역학', area: '운동과 에너지', dir: 'quantum/',
    standards: [],
    lessons: [
      { id: 'quantum-1', n: 1, title: '양자역학이 왜 나왔나', std: [], page: 'lesson1.html' },
      { id: 'quantum-2', n: 2, title: '빛과 편광', std: [], page: 'lesson2.html' },
      { id: 'quantum-3', n: 3, title: '중첩', std: [], page: 'lesson3.html' },
      { id: 'quantum-4', n: 4, title: '얽힘', std: [], page: 'lesson4.html' },
      { id: 'quantum-5', n: 5, title: '벨 부등식', std: [], page: 'lesson5.html' },
      { id: 'quantum-6', n: 6, title: '실제 실험', std: [], page: 'lesson6.html' },
      { id: 'quantum-7', n: 7, title: '양자 암호', std: [], page: 'lesson7.html' },
      { id: 'quantum-8', n: 8, title: '재면 어떻게 될까?', std: [], page: 'lesson8.html' },
    ],
  },
];

// 활동마다 따로 정할 때 (없으면 차시의 성취기준을 따라요)
const ITEM_STD = {
  'force-7|sim-motion': ['9과05-03'],
  'force-7|predict-why': ['9과05-03'],
};

export const LESSONS = {};
UNITS.forEach((u) => u.lessons.forEach((l) => { LESSONS[l.id] = { ...l, unit: u }; }));
export const LESSON_IDS = Object.keys(LESSONS);

// 단원 id → 화면·문항 파일이 있는 폴더 (예: heat → g1/heat/, electricity → g2/electricity/)
export function dirOf(unitId) {
  const u = UNITS.find((x) => x.id === unitId);
  return (u && u.dir) || 'g1/' + unitId + '/';
}

export function lessonOf(id) { return LESSONS[id] || null; }
export function topicOf(id) { const l = LESSONS[id]; return l ? l.title : ''; }
export function stdOf(lesson, item) { return ITEM_STD[lesson + '|' + item] || (LESSONS[lesson] ? LESSONS[lesson].std : []); }
