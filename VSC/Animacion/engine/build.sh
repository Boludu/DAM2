#!/bin/sh
# Compila a out/ (necesita un JDK 17 o superior)
set -e
cd "$(dirname "$0")"
rm -rf out && mkdir out
javac -d out $(find src -name '*.java')
cp -r resources/* out/
echo "Compilado en out/. Ejecuta ./run.sh"
