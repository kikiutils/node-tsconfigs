# Changelog

## v8.1.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v8.1.0...v8.1.1)

### 🩹 Fixes

- **generate-package-exports:** Verify exports when TMPDIR is a symlink ([b796967](https://github.com/kikiutils/node-tsconfigs/commit/b796967))
- **upgrade-dependencies:** Match the -c flag with " $* " ([99deb48](https://github.com/kikiutils/node-tsconfigs/commit/99deb48))
- **release:** Require a clean working tree like the template ([05e7952](https://github.com/kikiutils/node-tsconfigs/commit/05e7952))

### 📖 Documentation

- **readme:** Set rootDir in the example and note @types/bun for the Bun preset ([a1e1e10](https://github.com/kikiutils/node-tsconfigs/commit/a1e1e10))
- **readme:** Trim to install and a one-line extends example ([b897ffd](https://github.com/kikiutils/node-tsconfigs/commit/b897ffd))

### 📦 Build

- **tsdown:** Use a glob entry so every src file becomes a subpath export ([49bedc5](https://github.com/kikiutils/node-tsconfigs/commit/49bedc5))

### 🏡 Chore

- Upgrade deps ([24b8eac](https://github.com/kikiutils/node-tsconfigs/commit/24b8eac))
- Upgrade deps ([755f6ab](https://github.com/kikiutils/node-tsconfigs/commit/755f6ab))
- **package:** Prefill author ([3cf91e7](https://github.com/kikiutils/node-tsconfigs/commit/3cf91e7))
- Upgrade deps ([660a3a9](https://github.com/kikiutils/node-tsconfigs/commit/660a3a9))
- **package:** Align description with the README ([dd54cb0](https://github.com/kikiutils/node-tsconfigs/commit/dd54cb0))
- **scripts:** Align shell scripts with the template ([758125d](https://github.com/kikiutils/node-tsconfigs/commit/758125d))

### ✅ Tests

- Assert resolved compiler options for generated configs ([abd318b](https://github.com/kikiutils/node-tsconfigs/commit/abd318b))

### ❤️ Contributors

- Kiki-kanri

## v8.1.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v8.0.1...v8.1.0)

### 🚀 Enhancements

- Enable exactOptionalPropertyTypes in the base tsconfig ([7017777](https://github.com/kikiutils/node-tsconfigs/commit/7017777))

### ❤️ Contributors

- Kiki-kanri

## v8.0.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v8.0.0...v8.0.1)

### 🩹 Fixes

- Type parsed JSON and exports callback without any in scripts ([eb7fc35](https://github.com/kikiutils/node-tsconfigs/commit/eb7fc35))

### 💅 Refactors

- Tidy up `scripts/generate-package-exports.ts` ([81691a0](https://github.com/kikiutils/node-tsconfigs/commit/81691a0))
- Simplify package export subpath handling ([3da4956](https://github.com/kikiutils/node-tsconfigs/commit/3da4956))

### 📖 Documentation

- Update README ([f926201](https://github.com/kikiutils/node-tsconfigs/commit/f926201))
- Update README ([74ca8af](https://github.com/kikiutils/node-tsconfigs/commit/74ca8af))
- Restructure README template ([225cd69](https://github.com/kikiutils/node-tsconfigs/commit/225cd69))
- Drop codecov token from README badge template ([09df1e6](https://github.com/kikiutils/node-tsconfigs/commit/09df1e6))
- Fill README from package template ([fc95e3e](https://github.com/kikiutils/node-tsconfigs/commit/fc95e3e))

### 🏡 Chore

- Exclude `@kikiutils/tsconfigs` from the minimum release age ([1c89d62](https://github.com/kikiutils/node-tsconfigs/commit/1c89d62))
- Forbid devDependency imports in published files ([8a236af](https://github.com/kikiutils/node-tsconfigs/commit/8a236af))
- Update vitest config ([b3dbdb3](https://github.com/kikiutils/node-tsconfigs/commit/b3dbdb3))
- Remove eslint `--concurrency=auto` args ([ca971d9](https://github.com/kikiutils/node-tsconfigs/commit/ca971d9))
- Update vscode settings ([aec3565](https://github.com/kikiutils/node-tsconfigs/commit/aec3565))
- Update editorconfig ([0e1168c](https://github.com/kikiutils/node-tsconfigs/commit/0e1168c))
- Update fam script ([205d65b](https://github.com/kikiutils/node-tsconfigs/commit/205d65b))
- **scripts:** Unify the shell script header ([8d787db](https://github.com/kikiutils/node-tsconfigs/commit/8d787db))
- **pnpm:** Disable workspace skills ([338b8c9](https://github.com/kikiutils/node-tsconfigs/commit/338b8c9))
- Upgrade deps ([e95cdc2](https://github.com/kikiutils/node-tsconfigs/commit/e95cdc2))
- Fix lint errors ([7eac92d](https://github.com/kikiutils/node-tsconfigs/commit/7eac92d))
- Declare typescript peer dependency ([3abda59](https://github.com/kikiutils/node-tsconfigs/commit/3abda59))

### ✅ Tests

- Restore spies and unstub envs and globals between tests ([f9b38cc](https://github.com/kikiutils/node-tsconfigs/commit/f9b38cc))

### ❤️ Contributors

- Kiki-kanri

## v8.0.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v7.0.0...v8.0.0)

### 🚀 Enhancements

- ⚠️  Align generated configs with TypeScript 6 ([fa54f1c](https://github.com/kikiutils/node-tsconfigs/commit/fa54f1c))

### 🩹 Fixes

- **deps:** Pin TypeScript ESLint plugin to avoid false positives ([eadca5a](https://github.com/kikiutils/node-tsconfigs/commit/eadca5a))
- Resolve lint and type errors ([2dff7db](https://github.com/kikiutils/node-tsconfigs/commit/2dff7db))
- Remove leftover Jest config references ([dc7f72e](https://github.com/kikiutils/node-tsconfigs/commit/dc7f72e))

### 💅 Refactors

- **scripts:** Rename peer dependency metadata updater to sync ([cc094ef](https://github.com/kikiutils/node-tsconfigs/commit/cc094ef))

### 📦 Build

- Pin TypeScript override and organize maintenance scripts ([b878c55](https://github.com/kikiutils/node-tsconfigs/commit/b878c55))
- Simplify tsdown configuration and add type validation ([5ba0dcb](https://github.com/kikiutils/node-tsconfigs/commit/5ba0dcb))
- Generate scoped wildcard package exports from entries ([051558a](https://github.com/kikiutils/node-tsconfigs/commit/051558a))
- Require Node.js 24.11.0 or later ([23e3608](https://github.com/kikiutils/node-tsconfigs/commit/23e3608))
- ⚠️  Raise the minimum Node.js version to 24.15.0 ([b62f58c](https://github.com/kikiutils/node-tsconfigs/commit/b62f58c))
- Require Node.js 24.15.0 and target ES2025 ([5563821](https://github.com/kikiutils/node-tsconfigs/commit/5563821))

### 🏡 Chore

- Ignore local AI tooling artifacts ([7cf272b](https://github.com/kikiutils/node-tsconfigs/commit/7cf272b))
- Update `modify-files-permissions.sh` ([c56f31f](https://github.com/kikiutils/node-tsconfigs/commit/c56f31f))
- Update `modify-files-permissions.sh` ([249c4c8](https://github.com/kikiutils/node-tsconfigs/commit/249c4c8))
- Update `modify-files-permissions.sh` ([4c193c3](https://github.com/kikiutils/node-tsconfigs/commit/4c193c3))
- Update `.gitignore` ([5d5bbc5](https://github.com/kikiutils/node-tsconfigs/commit/5d5bbc5))
- Add `pnpm-workspace.yaml` ([bcd3c17](https://github.com/kikiutils/node-tsconfigs/commit/bcd3c17))
- Update `pnpm-workspace.yaml` ([fe5e43f](https://github.com/kikiutils/node-tsconfigs/commit/fe5e43f))
- Update `pnpm-workspace.yaml` ([5f000dd](https://github.com/kikiutils/node-tsconfigs/commit/5f000dd))
- Upgrade deps ([4f0b8da](https://github.com/kikiutils/node-tsconfigs/commit/4f0b8da))
- Update `.gitignore` ([87bd40c](https://github.com/kikiutils/node-tsconfigs/commit/87bd40c))
- Update ignore files ([d91f81e](https://github.com/kikiutils/node-tsconfigs/commit/d91f81e))
- Update `modify-files-permissions.sh` ([e5d2bee](https://github.com/kikiutils/node-tsconfigs/commit/e5d2bee))
- Update `pnpm-workspace.yaml` ([307ba57](https://github.com/kikiutils/node-tsconfigs/commit/307ba57))
- Remove `@typescript-eslint/eslint-plugin` from `overrides` ([9a7922a](https://github.com/kikiutils/node-tsconfigs/commit/9a7922a))
- Update `minimumReleaseAgeExcludes` ([362ebd7](https://github.com/kikiutils/node-tsconfigs/commit/362ebd7))
- Update pnpm config ([17fefba](https://github.com/kikiutils/node-tsconfigs/commit/17fefba))
- Refine template export exclusions and script entrypoint ([4ffddaa](https://github.com/kikiutils/node-tsconfigs/commit/4ffddaa))
- Lint code ([1c5c42d](https://github.com/kikiutils/node-tsconfigs/commit/1c5c42d))
- Lint code ([ee81f39](https://github.com/kikiutils/node-tsconfigs/commit/ee81f39))
- Update ignore files ([aceb847](https://github.com/kikiutils/node-tsconfigs/commit/aceb847))
- Enable eslint cache and concurrency in lint scripts ([4398cae](https://github.com/kikiutils/node-tsconfigs/commit/4398cae))
- Require a clean working tree for release ([3a64221](https://github.com/kikiutils/node-tsconfigs/commit/3a64221))

### ✅ Tests

- Verify every generated config with tsc ([81603a7](https://github.com/kikiutils/node-tsconfigs/commit/81603a7))

### 🤖 CI

- Rewrite test and coverage workflow ([c74a01e](https://github.com/kikiutils/node-tsconfigs/commit/c74a01e))

#### ⚠️ Breaking Changes

- ⚠️  Align generated configs with TypeScript 6 ([fa54f1c](https://github.com/kikiutils/node-tsconfigs/commit/fa54f1c))
- ⚠️  Raise the minimum Node.js version to 24.15.0 ([b62f58c](https://github.com/kikiutils/node-tsconfigs/commit/b62f58c))

### ❤️ Contributors

- Kiki-kanri

## v7.0.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v6.0.0...v7.0.0)

### 🩹 Fixes

- Update script ([5e1d890](https://github.com/kikiutils/node-tsconfigs/commit/5e1d890))

### 💅 Refactors

- ⚠️  Remove jest file ([8a26f84](https://github.com/kikiutils/node-tsconfigs/commit/8a26f84))

### 🏡 Chore

- Add `.gitattributes` ([4645112](https://github.com/kikiutils/node-tsconfigs/commit/4645112))
- Add `.omx/` to `.gitignore` ([a9a8cfa](https://github.com/kikiutils/node-tsconfigs/commit/a9a8cfa))
- Update scripts ([723523c](https://github.com/kikiutils/node-tsconfigs/commit/723523c))
- Upgrade deps ([482ac9a](https://github.com/kikiutils/node-tsconfigs/commit/482ac9a))
- ⚠️  Drop es3 and es5 target support ([04ebe37](https://github.com/kikiutils/node-tsconfigs/commit/04ebe37))
- Remove some options from `tsconfig.base` ([5614732](https://github.com/kikiutils/node-tsconfigs/commit/5614732))
- Add eslint dev dep ([4bce2ac](https://github.com/kikiutils/node-tsconfigs/commit/4bce2ac))

### 🤖 CI

- Update node versions ([8f4edfd](https://github.com/kikiutils/node-tsconfigs/commit/8f4edfd))

#### ⚠️ Breaking Changes

- ⚠️  Remove jest file ([8a26f84](https://github.com/kikiutils/node-tsconfigs/commit/8a26f84))
- ⚠️  Drop es3 and es5 target support ([04ebe37](https://github.com/kikiutils/node-tsconfigs/commit/04ebe37))

### ❤️ Contributors

- Kiki-kanri

## v6.0.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v5.1.0...v6.0.0)

### 🏡 Chore

- Update eslint config ([77a5f00](https://github.com/kikiutils/node-tsconfigs/commit/77a5f00))
- Update deps, tsdown config and package scripts ([5ada952](https://github.com/kikiutils/node-tsconfigs/commit/5ada952))
- Update deps and configs ([6082b0e](https://github.com/kikiutils/node-tsconfigs/commit/6082b0e))
- ⚠️  Remove `allowSyntheticDefaultImports` and `esModuleInterop` configs for ts6 ([36f6a09](https://github.com/kikiutils/node-tsconfigs/commit/36f6a09))
- Set the types field to `*` to match the behavior of previous versions ([6550e92](https://github.com/kikiutils/node-tsconfigs/commit/6550e92))

#### ⚠️ Breaking Changes

- ⚠️  Remove `allowSyntheticDefaultImports` and `esModuleInterop` configs for ts6 ([36f6a09](https://github.com/kikiutils/node-tsconfigs/commit/36f6a09))

### ❤️ Contributors

- Kiki-kanri

## v5.1.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v5.0.5...v5.1.0)

### 🚀 Enhancements

- Add `update-peer-dependencies-meta.ts` ([643c006](https://github.com/kikiutils/node-tsconfigs/commit/643c006))

### 🩹 Fixes

- Resolve alias configuration error in tsdown setup ([656e2e0](https://github.com/kikiutils/node-tsconfigs/commit/656e2e0))
- Add missing -b flag to typecheck command ([cf0c795](https://github.com/kikiutils/node-tsconfigs/commit/cf0c795))
- Remove custom exports configuration from tsdown ([efb18bc](https://github.com/kikiutils/node-tsconfigs/commit/efb18bc))
- Remove tsdown `remove-types-js` plugin ([6922c2f](https://github.com/kikiutils/node-tsconfigs/commit/6922c2f))
- Remove tsdown remove-types-js plugin and custom exports configuration ([735a3a9](https://github.com/kikiutils/node-tsconfigs/commit/735a3a9))
- Ensure tsdown `customExports` returns after deleting keys containing internals ([7324bab](https://github.com/kikiutils/node-tsconfigs/commit/7324bab))
- Adjust `customExports` order in `tsdown.config` to move wildcard (`*`) exports to the end ([0b3f357](https://github.com/kikiutils/node-tsconfigs/commit/0b3f357))

### 💅 Refactors

- Rename func parameters in `arr.map` and similar methods to `item` for consistency ([c5768ac](https://github.com/kikiutils/node-tsconfigs/commit/c5768ac))
- Tidy up code ([1a92f2c](https://github.com/kikiutils/node-tsconfigs/commit/1a92f2c))

### 📖 Documentation

- Update README ([63ba464](https://github.com/kikiutils/node-tsconfigs/commit/63ba464))

### 📦 Build

- Clean up js files under `dist/types` after tsdown build and update exports config ([2affd31](https://github.com/kikiutils/node-tsconfigs/commit/2affd31))
- Clean up js files under `dist/types` after tsdown build and update exports config ([299e647](https://github.com/kikiutils/node-tsconfigs/commit/299e647))
- Clean up js files under `dist/types` after tsdown build and update exports config ([6fa1d2b](https://github.com/kikiutils/node-tsconfigs/commit/6fa1d2b))
- Update tsdown config to treat all dependencies as external ([f5e4f7a](https://github.com/kikiutils/node-tsconfigs/commit/f5e4f7a))
- Update tsdown customExports to remove entries with keys containing "internals" ([59b1622](https://github.com/kikiutils/node-tsconfigs/commit/59b1622))
- Update tsdown entry ([2e67d6b](https://github.com/kikiutils/node-tsconfigs/commit/2e67d6b))
- Set tsdown external from package.json instead of using wildcard * ([7dc5f28](https://github.com/kikiutils/node-tsconfigs/commit/7dc5f28))
- Update `customExports` rules to enable IDE import hints for package usage ([e4111c0](https://github.com/kikiutils/node-tsconfigs/commit/e4111c0))
- Update `customExports` rules to enable IDE import hints for package usage ([fa88888](https://github.com/kikiutils/node-tsconfigs/commit/fa88888))

### 🏡 Chore

- Update eslint config ([99cd82e](https://github.com/kikiutils/node-tsconfigs/commit/99cd82e))
- Update tsdown entry ([9cbb6bb](https://github.com/kikiutils/node-tsconfigs/commit/9cbb6bb))
- Disable `isolatedDeclarations` ([85f066e](https://github.com/kikiutils/node-tsconfigs/commit/85f066e))
- Update eslint config ([09d584b](https://github.com/kikiutils/node-tsconfigs/commit/09d584b))
- Update all scripts ([fa5e797](https://github.com/kikiutils/node-tsconfigs/commit/fa5e797))
- Update scripts ([c203a56](https://github.com/kikiutils/node-tsconfigs/commit/c203a56))
- Set minimum supported version to 22.12.0 ([76e8cc1](https://github.com/kikiutils/node-tsconfigs/commit/76e8cc1))
- Remove alias config ([e353604](https://github.com/kikiutils/node-tsconfigs/commit/e353604))
- Change `update-peer-dependencies-meta.ts` to non-executable permission file ([62a7690](https://github.com/kikiutils/node-tsconfigs/commit/62a7690))
- Update base tsconfig ([26f4158](https://github.com/kikiutils/node-tsconfigs/commit/26f4158))
- Add `.editorconfig` ([11056ce](https://github.com/kikiutils/node-tsconfigs/commit/11056ce))
- Upgrade devDependencies ([aca04e8](https://github.com/kikiutils/node-tsconfigs/commit/aca04e8))
- Replace `@kikiutils/changelogen` with `changelogen` ([8d1d648](https://github.com/kikiutils/node-tsconfigs/commit/8d1d648))
- Update script ([44312fb](https://github.com/kikiutils/node-tsconfigs/commit/44312fb))
- Update `pnpm.onlyBuiltDependencies` ([9788a78](https://github.com/kikiutils/node-tsconfigs/commit/9788a78))
- Update tsdown config ([59407a9](https://github.com/kikiutils/node-tsconfigs/commit/59407a9))
- Disable tsdown `fixedExtension` config ([9039405](https://github.com/kikiutils/node-tsconfigs/commit/9039405))
- Update eslint config ([e75c3d7](https://github.com/kikiutils/node-tsconfigs/commit/e75c3d7))
- Update vscode settings ([7b2f6f9](https://github.com/kikiutils/node-tsconfigs/commit/7b2f6f9))

### 🤖 CI

- Update config file ([cfba23c](https://github.com/kikiutils/node-tsconfigs/commit/cfba23c))

### ❤️ Contributors

- Kiki-kanri

## v5.0.5

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v5.0.4...v5.0.5)

### 🏡 Chore

- Upgrade devDependencies ([529c440](https://github.com/kikiutils/node-tsconfigs/commit/529c440))

### ❤️ Contributors

- kiki-kanri

## v5.0.4

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v5.0.3...v5.0.4)

### 🏡 Chore

- Update bun config ([10b1475](https://github.com/kikiutils/node-tsconfigs/commit/10b1475))
- Upgrade dependencies ([28a42b4](https://github.com/kikiutils/node-tsconfigs/commit/28a42b4))

### ❤️ Contributors

- kiki-kanri

## v5.0.3

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v5.0.2...v5.0.3)

### 🏡 Chore

- Split `tsconfig` and create build-specific config for production builds ([564b6d2](https://github.com/kikiutils/node-tsconfigs/commit/564b6d2))
- **vitest:** Configure coverage to collect files only under `src/` ([e2c7f65](https://github.com/kikiutils/node-tsconfigs/commit/e2c7f65))
- Remove all test and coverage related dependencies and configurations ([c980a5d](https://github.com/kikiutils/node-tsconfigs/commit/c980a5d))

### ❤️ Contributors

- kiki-kanri

## v5.0.2

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v5.0.1...v5.0.2)

### 📖 Documentation

- Update README badges urls ([499bc71](https://github.com/kikiutils/node-tsconfigs/commit/499bc71))
- Replace `%2F` with `/` in badge URLs in README ([4aaf916](https://github.com/kikiutils/node-tsconfigs/commit/4aaf916))
- Update README ([9374681](https://github.com/kikiutils/node-tsconfigs/commit/9374681))

### 🏡 Chore

- Format script ([16ca049](https://github.com/kikiutils/node-tsconfigs/commit/16ca049))
- Update file permissions after installing or updating dependencies ([d141f76](https://github.com/kikiutils/node-tsconfigs/commit/d141f76))
- Add `--hideAuthorEmail` flag to bumplog command ([382091b](https://github.com/kikiutils/node-tsconfigs/commit/382091b))
- Add typecheck command to package.json scripts ([2a1f7e0](https://github.com/kikiutils/node-tsconfigs/commit/2a1f7e0))
- Rename `type-check` command to `typecheck` ([d5ccc52](https://github.com/kikiutils/node-tsconfigs/commit/d5ccc52))
- Rename `jest.config.js` to `jest.config.mjs` ([76371a1](https://github.com/kikiutils/node-tsconfigs/commit/76371a1))
- Reorder lint, test, and build steps in release command ([b63dcb4](https://github.com/kikiutils/node-tsconfigs/commit/b63dcb4))
- Add and update configurations for future test setups ([5324488](https://github.com/kikiutils/node-tsconfigs/commit/5324488))
- Disable `isolatedDeclarations` in tsconfig ([ed1636f](https://github.com/kikiutils/node-tsconfigs/commit/ed1636f))
- Update `modify-files-permissions.sh` ([89f72e3](https://github.com/kikiutils/node-tsconfigs/commit/89f72e3))
- Upgrade dependencies and format code ([088efbc](https://github.com/kikiutils/node-tsconfigs/commit/088efbc))
- Add option to `upgrade-dependencies.sh` to clean `node_modules` and `pnpm-lock.yaml` before upgrading ([e542b14](https://github.com/kikiutils/node-tsconfigs/commit/e542b14))
- Upgrade dependencies ([d3ee5a7](https://github.com/kikiutils/node-tsconfigs/commit/d3ee5a7))
- Ensure all scripts change to their own directory before execution ([9be5fbf](https://github.com/kikiutils/node-tsconfigs/commit/9be5fbf))
- Update ignore files ([c81c294](https://github.com/kikiutils/node-tsconfigs/commit/c81c294))
- **scripts:** Ensure all scripts `cd` to their current directory correctly ([5362c3b](https://github.com/kikiutils/node-tsconfigs/commit/5362c3b))
- Set `--max-warnings=0` for `lint` and `lint:fix` ([bffe476](https://github.com/kikiutils/node-tsconfigs/commit/bffe476))
- Set eslint config to enable `lib` mode ([59e03e4](https://github.com/kikiutils/node-tsconfigs/commit/59e03e4))
- Disable `ts/explicit-function-return-type` eslint rule ([5190f6b](https://github.com/kikiutils/node-tsconfigs/commit/5190f6b))
- Lint code ([f8f0974](https://github.com/kikiutils/node-tsconfigs/commit/f8f0974))
- **test:** Migrate from `jest` to `vitest` ([9a9d869](https://github.com/kikiutils/node-tsconfigs/commit/9a9d869))

### ✅ Tests

- Add pass test unit ([d7b98bd](https://github.com/kikiutils/node-tsconfigs/commit/d7b98bd))

### 🤖 CI

- Add test github workflow config file ([dd421d1](https://github.com/kikiutils/node-tsconfigs/commit/dd421d1))
- Update test workflow ([1519e46](https://github.com/kikiutils/node-tsconfigs/commit/1519e46))
- Update condition for uploading to Codecov in workflow job ([39851ac](https://github.com/kikiutils/node-tsconfigs/commit/39851ac))

### ❤️ Contributors

- kiki-kanri

## v5.0.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v5.0.0...v5.0.1)

### 🩹 Fixes

- Include Jest config in npm pack ([48ea38b](https://github.com/kikiutils/node-tsconfigs/commit/48ea38b))

### ❤️ Contributors

- kiki-kanri

## v5.0.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v4.1.1...v5.0.0)

### 🚀 Enhancements

- ⚠️ Update base tsconfig ([5149bef](https://github.com/kikiutils/node-tsconfigs/commit/5149bef))
- Add shared Jest config ([ba5dd3d](https://github.com/kikiutils/node-tsconfigs/commit/ba5dd3d))

### 📖 Documentation

- Update README ([938793e](https://github.com/kikiutils/node-tsconfigs/commit/938793e))

### 🏡 Chore

- Remove `pnpm-workspace.yaml` and configure `pnpm.onlyBuiltDependencies` in package.json ([45c738a](https://github.com/kikiutils/node-tsconfigs/commit/45c738a))
- Format bun config file ([3a522da](https://github.com/kikiutils/node-tsconfigs/commit/3a522da))

#### ⚠️ Breaking Changes

- ⚠️ Update base tsconfig ([5149bef](https://github.com/kikiutils/node-tsconfigs/commit/5149bef))

### ❤️ Contributors

- kiki-kanri

## v4.1.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v4.1.0...v4.1.1)

### 📖 Documentation

- Update package description and keywords ([73e8b5a](https://github.com/kikiutils/node-tsconfigs/commit/73e8b5a))

### ❤️ Contributors

- kiki-kanri

## v4.1.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v4.0.1...v4.1.0)

### 🚀 Enhancements

- Add `Node18` module and `ES2024` target ([1726c00](https://github.com/kikiutils/node-tsconfigs/commit/1726c00))

### 💅 Refactors

- Update generate script ([4198767](https://github.com/kikiutils/node-tsconfigs/commit/4198767))

### 📖 Documentation

- Add CHANGELOG ([d2ce574](https://github.com/kikiutils/node-tsconfigs/commit/d2ce574))
- Update README ([1a4b33e](https://github.com/kikiutils/node-tsconfigs/commit/1a4b33e))

### 📦 Build

- Update generate process to run `generate.ts` directly with Node.js ([cb1939d](https://github.com/kikiutils/node-tsconfigs/commit/cb1939d))
- Update build-related configurations ([07941e9](https://github.com/kikiutils/node-tsconfigs/commit/07941e9))
- Add `type-check` script to package.json and run it during release ([2b2426f](https://github.com/kikiutils/node-tsconfigs/commit/2b2426f))

### 🏡 Chore

- Upgrade dependencies ([354b10f](https://github.com/kikiutils/node-tsconfigs/commit/354b10f))
- Remove `moduleResolution` setting from Bun configuration ([48cf5fc](https://github.com/kikiutils/node-tsconfigs/commit/48cf5fc))

### ❤️ Contributors

- kiki-kanri

## v4.0.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v4.0.0...v4.0.1)

### 💅 Refactors

- Update import style for fs-related functions ([42412e7](https://github.com/kikiutils/node-tsconfigs/commit/42412e7))

### 🏡 Chore

- Set `allowSyntheticDefaultImports` to false ([eba4e7d](https://github.com/kikiutils/node-tsconfigs/commit/eba4e7d))

### ❤️ Contributors

- kiki-kanri

## v4.0.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v3.0.3...v4.0.0)

### 🏡 Chore

- ⚠️ Change base tsconfig `moduleResolution` to `bundler` ([e798831](https://github.com/kikiutils/node-tsconfigs/commit/e798831))
- Upgrade dependencies ([17f11ed](https://github.com/kikiutils/node-tsconfigs/commit/17f11ed))
- Format code ([396b668](https://github.com/kikiutils/node-tsconfigs/commit/396b668))

#### ⚠️ Breaking Changes

- ⚠️ Change base tsconfig `moduleResolution` to `bundler` ([e798831](https://github.com/kikiutils/node-tsconfigs/commit/e798831))

### ❤️ Contributors

- kiki-kanri

## v3.0.3

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v3.0.2...v3.0.3)

### 🏡 Chore

- Upgrade dependencies ([71e71b6](https://github.com/kikiutils/node-tsconfigs/commit/71e71b6))
- Replace Prettier with ESLint, add related files, and update VSCode settings ([3900498](https://github.com/kikiutils/node-tsconfigs/commit/3900498))
- Modify scripts in package.json ([70e8e18](https://github.com/kikiutils/node-tsconfigs/commit/70e8e18))
- Upgrade dependencies ([7759a8e](https://github.com/kikiutils/node-tsconfigs/commit/7759a8e))
- Upgrade dependencies and set pnpm.onlyBuiltDependencies in package.json ([5dbdead](https://github.com/kikiutils/node-tsconfigs/commit/5dbdead))
- Update repository URL ([067bbb3](https://github.com/kikiutils/node-tsconfigs/commit/067bbb3))
- Add tsconfig.base.json to eslint ignore files ([c344075](https://github.com/kikiutils/node-tsconfigs/commit/c344075))

### 🎨 Styles

- Format and lint all files ([e5f282e](https://github.com/kikiutils/node-tsconfigs/commit/e5f282e))
- Format and lint code ([44eed4c](https://github.com/kikiutils/node-tsconfigs/commit/44eed4c))
- Format scripts ([d2a84d7](https://github.com/kikiutils/node-tsconfigs/commit/d2a84d7))

### ❤️ Contributors

- kiki-kanri

## v3.0.2

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v3.0.1...v3.0.2)

### 📖 Documentation

- Update README ([3c45f59](https://github.com/kikiutils/node-tsconfigs/commit/3c45f59))
- Update descriptions in package.json and README ([a100810](https://github.com/kikiutils/node-tsconfigs/commit/a100810))

### 🏡 Chore

- Update script ([9f2f5af](https://github.com/kikiutils/node-tsconfigs/commit/9f2f5af))
- Upgrade dependencies ([f8f67cf](https://github.com/kikiutils/node-tsconfigs/commit/f8f67cf))
- Add release script to package.json and install dependencies ([0fe04b8](https://github.com/kikiutils/node-tsconfigs/commit/0fe04b8))

### 🎨 Styles

- Reorder badge URLs in README ([a47a57f](https://github.com/kikiutils/node-tsconfigs/commit/a47a57f))

### ❤️ Contributors

- kiki-kanri

## v3.0.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v3.0.0...v3.0.1)

### 🩹 Fixes

- Set compilerOptions.verbatimModuleSyntax to false in some module config files ([9dba762](https://github.com/kikiutils/node-tsconfigs/commit/9dba762))

### 💅 Refactors

- Rewrite code to generate config files ([7323d63](https://github.com/kikiutils/node-tsconfigs/commit/7323d63))

### 🏡 Chore

- Remove invalid config files ([d78c423](https://github.com/kikiutils/node-tsconfigs/commit/d78c423))
- Update tsconfig.base.json ([39412a1](https://github.com/kikiutils/node-tsconfigs/commit/39412a1))
- Update build and publish process ([a666e2b](https://github.com/kikiutils/node-tsconfigs/commit/a666e2b))
- Update keywords in package.json ([ee7872e](https://github.com/kikiutils/node-tsconfigs/commit/ee7872e))
- Remove .npmignore file ([4869b0f](https://github.com/kikiutils/node-tsconfigs/commit/4869b0f))

### ❤️ Contributors

- kiki-kanri

## v3.0.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v2.2.0...v3.0.0)

### 🚀 Enhancements

- Add code to generate config files ([1ec1a44](https://github.com/kikiutils/node-tsconfigs/commit/1ec1a44))

### 🏡 Chore

- Update .gitignore ([ccb93c1](https://github.com/kikiutils/node-tsconfigs/commit/ccb93c1))
- Add .npmignore file ([78e6829](https://github.com/kikiutils/node-tsconfigs/commit/78e6829))
- Remove all config files except bun and base ([d3b13f7](https://github.com/kikiutils/node-tsconfigs/commit/d3b13f7))
- Update .gitignore ([7871a0d](https://github.com/kikiutils/node-tsconfigs/commit/7871a0d))
- Update package.json and README ([b52c637](https://github.com/kikiutils/node-tsconfigs/commit/b52c637))

### ❤️ Contributors

- kiki-kanri

## v2.2.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v2.1.0...v2.2.0)

### 🚀 Enhancements

- Add config for bun ([a564a96](https://github.com/kikiutils/node-tsconfigs/commit/a564a96))

### 📖 Documentation

- Edit README ([5edb2c8](https://github.com/kikiutils/node-tsconfigs/commit/5edb2c8))

### ❤️ Contributors

- kiki-kanri

## v2.1.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v2.0.1...v2.1.0)

### 🚀 Enhancements

- Add NodeNext module files ([561c0d7](https://github.com/kikiutils/node-tsconfigs/commit/561c0d7))

### ❤️ Contributors

- kiki-kanri

## v2.0.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v2.0.0...v2.0.1)

### 🩹 Fixes

- Remove unsupported files and options ([6f251f9](https://github.com/kikiutils/node-tsconfigs/commit/6f251f9))

### 🏡 Chore

- Update author field in package.json ([5a11a7d](https://github.com/kikiutils/node-tsconfigs/commit/5a11a7d))

### ❤️ Contributors

- kiki-kanri

## v2.0.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v1.0.0...v2.0.0)

### 🚀 Enhancements

- ⚠️ Enable verbatimModuleSyntax ([27b3e85](https://github.com/kikiutils/node-tsconfigs/commit/27b3e85))

### 🏡 Chore

- Standardize package.json format ([777d52a](https://github.com/kikiutils/node-tsconfigs/commit/777d52a))

#### ⚠️ Breaking Changes

- ⚠️ Enable verbatimModuleSyntax ([27b3e85](https://github.com/kikiutils/node-tsconfigs/commit/27b3e85))

### ❤️ Contributors

- kiki-kanri

## v1.0.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v0.2.1...v1.0.0)

### 🚀 Enhancements

- Add json schema setting ([3584bfc](https://github.com/kikiutils/node-tsconfigs/commit/3584bfc))
- Add cjs 2022 and 2023 target ([eb6880d](https://github.com/kikiutils/node-tsconfigs/commit/eb6880d))

### 💅 Refactors

- Restructure directory for module/target configuration ([abd1024](https://github.com/kikiutils/node-tsconfigs/commit/abd1024))

### 📖 Documentation

- Edit readme ([f674d8f](https://github.com/kikiutils/node-tsconfigs/commit/f674d8f))

### 🏡 Chore

- Change package.json files setting ([aebec88](https://github.com/kikiutils/node-tsconfigs/commit/aebec88))

### ❤️ Contributors

- kiki-kanri

## v0.2.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v0.2.0...v0.2.1)

### 🩹 Fixes

- Fixed incorrect module value of esm2021 ([b70d689](https://github.com/kikiutils/node-tsconfigs/commit/b70d689))

### ❤️ Contributors

- kiki-kanri

## v0.2.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v0.1.1...v0.2.0)

### 🚀 Enhancements

- Add es2021 file ([3485e7a](https://github.com/kikiutils/node-tsconfigs/commit/3485e7a))

### 🩹 Fixes

- Disable base config baseUrl and paths fields ([b1b180e](https://github.com/kikiutils/node-tsconfigs/commit/b1b180e))

### 📖 Documentation

- Edit readme ([351c645](https://github.com/kikiutils/node-tsconfigs/commit/351c645))

### ❤️ Contributors

- kiki-kanri

## v0.1.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v0.1.0...v0.1.1)

### 📖 Documentation

- Edit readme available tsconfig list ([3e24eef](https://github.com/kikiutils/node-tsconfigs/commit/3e24eef))

### ❤️ Contributors

- kiki-kanri

## v0.1.0

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v0.0.2...v0.1.0)

### 🚀 Enhancements

- ⚠️ Edit base and rename other tsconfigs ([3d291b9](https://github.com/kikiutils/node-tsconfigs/commit/3d291b9))

#### ⚠️ Breaking Changes

- ⚠️ Edit base and rename other tsconfigs ([3d291b9](https://github.com/kikiutils/node-tsconfigs/commit/3d291b9))

### ❤️ Contributors

- kiki-kanri

## v0.0.2

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/v0.0.1...v0.0.2)

### 📖 Documentation

- Edit readme ([b00abf3](https://github.com/kikiutils/node-tsconfigs/commit/b00abf3))

### ❤️ Contributors

- kiki-kanri

## v0.0.1

[compare changes](https://github.com/kikiutils/node-tsconfigs/compare/6eaa6b5...v0.0.1)

### 🚀 Enhancements

- Add tsconfigs ([d5eab8a](https://github.com/kikiutils/node-tsconfigs/commit/d5eab8a))

### 📖 Documentation

- Touch readme ([598349d](https://github.com/kikiutils/node-tsconfigs/commit/598349d))

### 🏡 Chore

- Add gitignore and package.json ([67c218e](https://github.com/kikiutils/node-tsconfigs/commit/67c218e))

### ❤️ Contributors

- kiki-kanri
