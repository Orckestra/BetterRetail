/**
 * Converts the Orckestra.Composer namespace files to ES modules, in place.
 * Usage: node codemod.ts <UI.Package folder> <entry file> <folder to convert>...
 * Example: node codemod.ts ../../../src/Orckestra.Composer.Website/UI.Package Typescript/App.ts Typescript Tests
 */
import fs from 'node:fs';
import path from 'node:path';
import { Node, SourceFile } from 'ts-morph';
import { getBodyStatements, isUseStrict, loadProject } from './project.ts';
import { collectImports } from './resolve.ts';
import { convertFile } from './transform.ts';

const [uiPackageArg, entryArg, ...folders] = process.argv.slice(2);
const uiPackageDir = path.resolve(uiPackageArg);
const project = loadProject(uiPackageDir, folders);
const files = project.getSourceFiles().filter(f => !f.isDeclarationFile());
const entry = project.getSourceFileOrThrow(path.join(uiPackageDir, entryArg));

/** Files that only run code on load, such as Handlebars helper registrations. */
function isSideEffectOnly(file: SourceFile): boolean {
    const statements = getBodyStatements(file).filter(s => !isUseStrict(s));
    return statements.length > 0 && statements.every(s => Node.isExpressionStatement(s));
}

/** Only files under the entry's folder are imported by it: specs that only run code are not. */
const entryFolder = path.join(uiPackageDir, path.dirname(entryArg));
const sideEffects = files.filter(f => f !== entry && isSideEffectOnly(f) && !path.relative(entryFolder, f.getFilePath()).startsWith('..'));
const imports = collectImports(files);
const output = files.map(file => ({
    file,
    text: convertFile(file, [...imports.get(file)!.values()], file === entry ? sideEffects : []),
}));

output.forEach(({ file, text }) => fs.writeFileSync(file.getFilePath(), text));
console.log(`Converted ${output.length} files. Side-effect imports added to ${entryArg}: ${sideEffects.length}.`);
