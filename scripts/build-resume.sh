#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RESUME_DIR="$ROOT_DIR/resume"
BUILD_DIR="$RESUME_DIR/build"
OUTPUT_PDF="$ROOT_DIR/public/MiladMehriResume.pdf"

mkdir -p "$BUILD_DIR"

cd "$RESUME_DIR"

if command -v latexmk >/dev/null 2>&1; then
  latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir="$BUILD_DIR" main.tex
elif command -v pdflatex >/dev/null 2>&1; then
  pdflatex -interaction=nonstopmode -halt-on-error -output-directory="$BUILD_DIR" main.tex
  pdflatex -interaction=nonstopmode -halt-on-error -output-directory="$BUILD_DIR" main.tex
elif command -v tectonic >/dev/null 2>&1; then
  tectonic --outdir "$BUILD_DIR" main.tex
else
  echo "No LaTeX compiler found. Install Tectonic or MacTeX, then run: npm run resume:build" >&2
  exit 127
fi

cp "$BUILD_DIR/main.pdf" "$OUTPUT_PDF"
echo "Wrote $OUTPUT_PDF"
