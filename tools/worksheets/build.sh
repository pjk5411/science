#!/bin/sh
# 사용법: tools/worksheets/build.sh   → tools/worksheets/out/ 에 만들고 insert/notes/ 에 올림
# 필요: python3 (playwright, segno, fonttools, brotli), npm
set -e
cd "$(dirname "$0")"
mkdir -p .cache out
if [ ! -f .cache/cheolpilgeul-ssi.woff2 ] || [ ! -f .cache/PretendardVariable.woff2 ]; then
  T=$(mktemp -d)
  (cd "$T" && npm pack @kfonts/nanum-handwritting-cheolpilgeul-ssi pretendard >/dev/null 2>&1 && for f in *.tgz; do tar xzf "$f" && mv package "${f%.tgz}"; done)
  cp "$T"/*cheolpil*/cheolpilgeul-ssi.woff2 .cache/
  cp "$(find "$T" -name PretendardVariable.woff2 | head -1)" .cache/
  rm -rf "$T"
fi
python3 force-1/basic.py
python3 force-1/render_handwriting.py
python3 publish.py 1 "힘의 표현"
python3 force-2/basic.py
python3 force-2/render_handwriting.py
python3 publish.py 2 "힘의 평형"
python3 force-3/basic.py
python3 force-3/basic_pdf.py
(cd force-3 && python3 render_handwriting.py)
python3 publish.py 3 "중력"
python3 force-4/basic.py
python3 force-4/render_handwriting.py
python3 publish.py 4 "탄성력"
python3 force-5/basic.py
python3 force-5/render_handwriting.py
python3 publish.py 5 "마찰력"
python3 force-6/basic.py
python3 force-6/render_handwriting.py
python3 publish.py 6 "부력"
python3 force-7/basic.py
python3 force-7/render_handwriting.py
python3 publish.py 7 "힘과 운동"
python3 force-8/basic.py
python3 force-8/render_handwriting.py
python3 publish.py 8 "힘의 평형 관계"
