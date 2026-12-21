#!/bin/sh
# Zips the Safari Xcode project together with the shared extension code into
# dist/, for a GitHub release. The Xcode project points at ../../../extension,
# so both folders go in, side by side.
set -eu
cd "$(dirname "$0")/.."
version=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' extension/manifest.json)
name="no-shorts-safari-$version"
mkdir -p dist
tmp=$(mktemp -d)
mkdir "$tmp/$name"
git archive HEAD extension safari README.md LICENSE | tar -x -C "$tmp/$name"
out="$PWD/dist/$name.zip"
rm -f "$out"
(cd "$tmp" && zip -qr -X "$out" "$name")
rm -rf "$tmp"
echo "dist/$name.zip"
