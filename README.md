# {{package}}

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![Node.js][node-src]][node-href]
[![codecov][codecov-src]][codecov-href]
[![License][license-src]][license-href]

{{One sentence: what the package provides and its main differentiator, plus any package-wide limit (e.g. "ESM only", "Node.js only").}}

- [✨ Release Notes](./CHANGELOG.md)

## Installation

```bash
pnpm add {{package}}
```

<!-- Drop this section if the package has no optional peer dependencies. -->
## Optional Peer Dependencies

| Package | Enables |
| --- | --- |
| `{{peer}}` | {{One line: what it adds}} |

The base configuration is [`tsconfig.base.json`](./tsconfig.base.json).
You can extend it directly or pick one that matches your desired `module` and `target`.

Here's an example of a typical `tsconfig.json` setup:

```json
{
  "extends": "@kikiutils/tsconfigs/esnext/es2024.json",
  "compilerOptions": {
    "declaration": true,
    "declarationDir": "./dist",
    "declarationMap": true,
    "emitDeclarationOnly": true
  },
  "include": ["./src"]
}
```

The extends path is structured as:

```jsonl
@kikiutils/tsconfigs/<module>/<target>.json
```

For example, to use CommonJS as the module and ES2021 as the target, set:

```jsonl
"extends": "@kikiutils/tsconfigs/commonjs/es2021.json"
```

> [!NOTE]
> All paths and file names are lowercase.
>
> 🍞 If you're using the Bun runtime, simply use:
>
> ```jsonl
> "extends": "@kikiutils/tsconfigs/bun.json"
> ```

### Available modules

- CommonJS
- ES2015
- ES2020
- ES2022
- ESNext
- Node16
- Node18
- Node20
- NodeNext
- Preserve

### Available targets

- ES2015
- ES2016
- ES2017
- ES2018
- ES2019
- ES2020
- ES2021
- ES2022
- ES2023
- ES2024
- ES2025
- ESNext

## License

[MIT License](./LICENSE)

<!-- Badges -->
[npm-version-href]: https://npmjs.com/package/{{package}}
[npm-version-src]: https://img.shields.io/npm/v/{{package}}/latest.svg?colorA=18181b&colorB=28cf8d&style=flat

[npm-downloads-href]: https://npmjs.com/package/{{package}}
[npm-downloads-src]: https://img.shields.io/npm/dm/{{package}}.svg?colorA=18181b&colorB=28cf8d&style=flat

[node-href]: ./package.json
[node-src]: https://img.shields.io/node/v/{{package}}?colorA=18181b&colorB=28cf8d&style=flat

[codecov-href]: https://codecov.io/gh/{{owner}}/{{repo}}
[codecov-src]: https://codecov.io/gh/{{owner}}/{{repo}}/graph/badge.svg

[license-href]: https://github.com/{{owner}}/{{repo}}/blob/main/LICENSE
[license-src]: https://img.shields.io/github/license/{{owner}}/{{repo}}?colorA=18181b&colorB=28cf8d&style=flat
