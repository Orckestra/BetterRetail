/**
 * Reports what the codemod has to watch out for, without changing any file.
 * Usage: node analyze.ts <UI.Package folder> <folder to convert>...
 */
import { Node, SourceFile, SyntaxKind, ts } from 'ts-morph';
import { getBodyStatements, getNamespace, isUseStrict, loadProject, NAMESPACE } from './project.ts';
import { collectImports, getWholeName } from './resolve.ts';

const [uiPackageDir, ...folders] = process.argv.slice(2);
const project = loadProject(uiPackageDir, folders);
const files = project.getSourceFiles().filter(f => !f.isDeclarationFile());
const rel = (f: SourceFile) => f.getFilePath().slice(uiPackageDir.length);

console.log(`Files: ${files.length}, namespace files: ${files.filter(f => getNamespace(f)).length}`);
console.log(`Pre-existing diagnostics: ${project.getPreEmitDiagnostics().length}`);

const declaredIn = new Map<string, string[]>();
for (const file of files) {
    for (const statement of getBodyStatements(file)) {
        const name = (statement as any).getName?.();
        if (typeof name === 'string' && !Node.isExpressionStatement(statement)) {
            declaredIn.set(name, [...(declaredIn.get(name) ?? []), rel(file)]);
        }
        if (Node.isVariableStatement(statement)) {
            statement.getDeclarations().forEach(d =>
                declaredIn.set(d.getName(), [...(declaredIn.get(d.getName()) ?? []), rel(file)]));
        }
    }
}

console.log('\nNames declared in more than one file:');
for (const [name, where] of declaredIn) {
    if (new Set(where).size > 1) console.log(`  ${name}: ${where.join(', ')}`);
}

console.log('\nTop-level statements that run on load (not declarations):');
for (const file of files) {
    const runtime = getBodyStatements(file).filter(s =>
        !isUseStrict(s)
        && !Node.isClassDeclaration(s) && !Node.isInterfaceDeclaration(s)
        && !Node.isTypeAliasDeclaration(s) && !Node.isEnumDeclaration(s)
        && !Node.isFunctionDeclaration(s) && !Node.isModuleDeclaration(s));
    runtime.forEach(s => console.log(`  ${rel(file)}:${s.getStartLineNumber()}  ${s.getText().split('\n')[0].slice(0, 90)}`));
}

console.log('\nFiles with no statements left (empty or comments only):');
files.filter(f => getBodyStatements(f).length === 0).forEach(f => console.log(`  ${rel(f)}`));

const imports = collectImports(files);
const all = [...imports.values()].flatMap(m => [...m.values()]);
console.log(`\nImports to add: ${all.length} (${all.filter(n => n.value).length} value, ${all.filter(n => !n.value).length} type-only)`);
console.log(`Files with no import from other files: ${[...imports].filter(([, m]) => m.size === 0).length}`);

console.log('\nQualified references whose bare name means something else at that spot:');
const checker = project.getTypeChecker().compilerObject;
let qualified = 0;
for (const file of files) {
    for (const identifier of file.getDescendantsOfKind(SyntaxKind.Identifier)) {
        const whole = getWholeName(identifier);
        if (whole === identifier || whole.getText().replace(/\s/g, '') !== `${NAMESPACE}.${identifier.getText()}`) continue;
        qualified++;
        const target = identifier.getSymbol()?.getDeclarations()[0]?.compilerNode;
        const inScope = checker.getSymbolsInScope(whole.compilerNode, ts.SymbolFlags.Value | ts.SymbolFlags.Type)
            .filter(s => s.name === identifier.getText());
        if (inScope.some(s => s.declarations?.[0] !== target)) {
            console.log(`  ${rel(file)}:${identifier.getStartLineNumber()}  ${identifier.getText()}`);
        }
    }
}
console.log(`Qualified references checked: ${qualified}`);
