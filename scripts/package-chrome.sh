#!/bin/sh
# Zips extension/ into dist/ for upload to the Chrome Web Store.
set -eu
cd "$(dirname "$0")/.."
version=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' extension/manifest.json)
mkdir -p dist
out="dist/no-shorts-chrome-$version.zip"
rm -f "$out"
(cd extension && zip -qr -X "../$out" . -x '.*')
echo "$out"
