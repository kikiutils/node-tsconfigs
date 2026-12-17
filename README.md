# @kikiutils/tsconfigs

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![Node.js][node-src]][node-href]
[![License][license-src]][license-href]

Preconfigured strict TypeScript configs, with a variant for every supported `module` and `target` combination plus Bun.

- [✨ Release Notes](./CHANGELOG.md)

## Installation

```bash
pnpm add -D @kikiutils/tsconfigs
```

## Usage

```json
{
  "extends": "@kikiutils/tsconfigs/esnext/es2024.json"
}
```

Paths follow `@kikiutils/tsconfigs/<module>/<target>.json` in lowercase, one per `module` and `target` pair in `generate.ts`. Extend `@kikiutils/tsconfigs/tsconfig.base.json` to set `module` and `target` yourself.

For Bun, install `@types/bun` and extend `@kikiutils/tsconfigs/bun.json`.

## License

[MIT License](./LICENSE)

<!-- Badges -->
[npm-version-href]: https://npmjs.com/package/@kikiutils/tsconfigs
[npm-version-src]: https://img.shields.io/npm/v/@kikiutils/tsconfigs/latest.svg?colorA=18181b&colorB=28cf8d&style=flat

[npm-downloads-href]: https://npmjs.com/package/@kikiutils/tsconfigs
[npm-downloads-src]: https://img.shields.io/npm/dm/@kikiutils/tsconfigs.svg?colorA=18181b&colorB=28cf8d&style=flat

[node-href]: ./package.json
[node-src]: https://img.shields.io/node/v/@kikiutils/tsconfigs?colorA=18181b&colorB=28cf8d&style=flat

[license-href]: https://github.com/kikiutils/node-tsconfigs/blob/main/LICENSE
[license-src]: https://img.shields.io/github/license/kikiutils/node-tsconfigs?colorA=18181b&colorB=28cf8d&style=flat
