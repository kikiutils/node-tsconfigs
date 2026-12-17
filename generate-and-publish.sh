#!/usr/bin/env bash

set -euo pipefail
shopt -s inherit_errexit

SCRIPT_DIR="$(cd -P -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "${SCRIPT_DIR}"

pnpm run generate
cp -p ./bun.json \
    ./LICENSE \
    ./package.json \
    ./README.md \
    ./tsconfig.base.json \
    ./dist

cd ./dist
npm publish
