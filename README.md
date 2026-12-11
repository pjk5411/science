# 중1 과학 수업 화면 (science)

2022 개정 교육과정 중학교 1학년 과학 수업용 인터랙티브 강의 화면 모음입니다.
https://pjk5411.github.io/science/

## 폴더 구조

공통 파일은 루트에, 1학년 단원은 `g1/` 아래에 단원별로 모아 두었어요.

- `lessons.html` — 1학년 4개 단원 차시 목록 (시작 화면. `index.html`은 여기로 보내요)
- `student.html` · `remote.html` · `records.html` · `grade.html` — 학생 입장 · 선생님 리모컨 · 수업 기록 · 수행평가 채점
- `curriculum.js` — 학년 · 단원 · 차시 · 성취기준. 단원·차시를 더하면 차시 목록(`lessons.html`)도 자동으로 따라와요
- `live-tv.js` · `live-common.js` · `firebase-config.js` · `items-core.js` · `names.js` · `bigtext.js` · `feedback.js` · `xlsx-lite.js` · `student-sims.js` — 공통 모듈
- `g1/force/` — Ⅴ. 힘의 작용 (8차시): `index.html`(원본 전체 화면) · `lesson1~8.html` · `force-N.items.js` · `games.js` · `illust.js` · 1차시 학습지
- `g1/gas/` — Ⅵ. 기체의 성질 (7차시): `gas1` · `gas2` · `gas3` · `gas4` · `gas6` · `gas7` · `gas8.html` · `gas-N.items.js` · `gas-sims.js` · `gas-games.js`
- `g1/heat/` — Ⅲ. 열 (8차시): `index.html` · `lesson1~8.html` · `heat-N.items.js` · `heat-games.js` · `src/`(장면 원본) · `tools/`
- `g1/solar/` — Ⅶ. 태양계 (9차시): `index.html` · `lesson1~9.html` · `solar-N.items.js` · `solar-games.js` · `src/`(장면 원본) · `tools/`
- `tools/` — 수업 화면 · 활동지 빌드 스크립트

단원 폴더 안의 파일이 루트 공통 파일을 부를 때는 `../../`로 나가요(예: `../../live-tv.js`).

## 사용법

- 화면 오른쪽 절반을 누르거나 → 키 : 다음 / 왼쪽 절반 · ← 키 : 이전
- 목록(O) · 대본(T) · 타이머(K) · 전체 화면(F) · 도움말(H)
- 학생 복습판 : 주소 끝에 `?s=1`
- 수업 연결 : 화면에서 「수업 연결」을 누르면 입장 코드가 생겨요 (선생님 구글 로그인 필요)

## 빌드

저장소 어디서 실행해도 됩니다.

    python3 tools/build_all.sh 20261202i          # 힘 단원 1~8차시 + 2~8차시 활동지
    python3 tools/build_gas.py 20261202i          # 기체 단원 1~8차시 화면
    python3 g1/heat/tools/build_heat.py all 20261202i    # 열 단원 1~8차시 화면
    python3 g1/solar/tools/build_solar.py all 20261202i  # 태양계 단원 1~9차시 화면

© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.
