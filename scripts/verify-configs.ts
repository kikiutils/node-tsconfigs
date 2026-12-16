import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
    copyFile,
    mkdtemp,
    readdir,
    rm,
    writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import {
    basename,
    join,
    parse,
    resolve,
} from 'node:path';

import ts from 'typescript';

const bunPath = resolve('./bun.json');
const distPath = resolve('./dist');
const tscPath = resolve('./node_modules/typescript/bin/tsc');
await copyFile('./tsconfig.base.json', join(distPath, 'tsconfig.base.json'));

const generatedPaths = (await readdir(distPath, { recursive: true }))
    .filter((path) => path.endsWith('.json') && path !== 'tsconfig.base.json');

assert.equal(generatedPaths.length, 10 * 12, 'Expected 12 targets for each of the 10 module formats');
for (const path of generatedPaths) assert.equal(path, path.toLowerCase());

const configPaths = [
    bunPath,
    ...generatedPaths.map((path) => join(distPath, path)),
];

const tempPath = await mkdtemp(join(tmpdir(), 'tsconfigs-verify-'));
const failures: string[] = [];
try {
    await writeFile(join(tempPath, 'index.ts'), 'export const value = 1;\n');
    await writeFile(join(tempPath, 'package.json'), '{ "type": "module" }\n');
    for (const configPath of configPaths) {
        const projectConfig = {
            compilerOptions: {
                noEmit: true,
                types: [],
            },
            extends: configPath,
            files: ['./index.ts'],
        };

        await writeFile(join(tempPath, 'tsconfig.json'), JSON.stringify(projectConfig));
        const { dir, name } = parse(configPath);
        const expected = configPath === bunPath
            ? {
                module: ts.ModuleKind.Preserve,
                target: ts.ScriptTarget.ESNext,
            }
            : ts.convertCompilerOptionsFromJson(
                {
                    module: basename(dir),
                    target: name,
                },
                tempPath,
            ).options;

        const { options } = ts.parseJsonConfigFileContent(projectConfig, ts.sys, tempPath);
        assert.partialDeepStrictEqual(
            options,
            {
                ...expected,
                exactOptionalPropertyTypes: true,
                noUncheckedIndexedAccess: true,
                strict: true,
            },
            configPath,
        );

        try {
            execFileSync(
                process.execPath,
                [
                    tscPath,
                    '-p',
                    tempPath,
                ],
                { stdio: 'pipe' },
            );
        } catch (error) {
            const output = error instanceof Error && 'stdout' in error ? String(error.stdout) : String(error);
            failures.push(`${configPath}\n${output}`);
        }
    }
} finally {
    await rm(
        tempPath,
        {
            force: true,
            recursive: true,
        },
    );
}

if (failures.length) {
    console.error(failures.join('\n'));
    process.exit(1);
}

console.log(`Verified ${configPaths.length} configs.`);
