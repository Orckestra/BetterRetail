import fs from 'node:fs';
import path from 'node:path';
import { ModuleBlock, Node, SourceFile, SyntaxKind } from 'ts-morph';
import { getBodyStatements, getNamespace, isUseStrict, NAMESPACE } from './project.ts';
import type { ImportNeed } from './resolve.ts';

interface TextEdit { start: number; end: number; text: string; }

/** Replaces `Orckestra.Composer.X` and `Composer.X` with `X`. */
function unqualify(file: SourceFile): TextEdit[] {
    const checker = file.getProject().getTypeChecker();
    const nodes = [
        ...file.getDescendantsOfKind(SyntaxKind.PropertyAccessExpression).map(n => ({ n, left: n.getExpression(), right: n.getNameNode() })),
        ...file.getDescendantsOfKind(SyntaxKind.QualifiedName).map(n => ({ n, left: n.getLeft(), right: n.getRight() })),
    ];
    return nodes
        .filter(({ left }) => {
            const symbol = left.getSymbol();
            return symbol && checker.getFullyQualifiedName(symbol) === NAMESPACE;
        })
        .map(({ n, right }) => ({ start: n.getStart(), end: n.getEnd(), text: right.getText() }));
}

/** Removes the namespace wrapper and one level of indentation, leaving template literals untouched. */
function unwrapNamespace(file: SourceFile): TextEdit[] {
    const ns = getNamespace(file);
    if (!ns) return [];
    const body = ns.getFirstDescendantByKindOrThrow(SyntaxKind.ModuleBlock) as ModuleBlock;
    const edits: TextEdit[] = [
        { start: ns.getStart(), end: body.getStart() + 1, text: '' },
        { start: body.getEnd() - 1, end: body.getEnd(), text: '' },
    ];

    const text = file.getFullText();
    const first = getBodyStatements(file)[0];
    if (!first) return edits;
    const indent = first.getIndentationText();
    const templates = file.getDescendants()
        .filter(n => Node.isTemplateExpression(n) || Node.isNoSubstitutionTemplateLiteral(n))
        .map(n => [n.getStart(), n.getEnd()]);

    for (let pos = text.indexOf('\n', body.getStart()) + 1; pos > 0 && pos < body.getEnd() - 1; pos = text.indexOf('\n', pos) + 1) {
        if (templates.some(([s, e]) => pos > s && pos < e)) continue;
        if (text.startsWith(indent, pos)) edits.push({ start: pos, end: pos + indent.length, text: '' });
    }
    return edits;
}

/** Deletes `'use strict';`, which modules no longer need. */
function removeUseStrict(file: SourceFile): TextEdit[] {
    return getBodyStatements(file).filter(isUseStrict).map(s => ({ start: s.getStart(), end: s.getEnd(), text: '' }));
}

/** Exports the declarations of a global script file, so other files can import them. */
function exportScriptDeclarations(file: SourceFile): TextEdit[] {
    if (getNamespace(file)) return [];
    return file.getStatements()
        .filter(s => Node.isExportable(s) && !s.isExported() && !Node.isExpressionStatement(s))
        .map(s => ({ start: s.getStart(), end: s.getStart(), text: 'export ' }));
}

/** Builds the import lines, one per source file, using `import type` when no value is needed. */
function importLines(file: SourceFile, needs: ImportNeed[], sideEffects: SourceFile[]): string[] {
    const specifier = (target: SourceFile) => {
        const relative = path.relative(file.getDirectoryPath(), target.getFilePath()).replace(/\\/g, '/').replace(/\.ts$/, '');
        return relative.startsWith('.') ? relative : `./${relative}`;
    };
    const byFile = Map.groupBy(needs, n => n.from);
    const lines = [...byFile].map(([from, list]) => {
        const names = list.map(n => n.name).sort();
        const anyValue = list.some(n => n.value);
        if (!anyValue) return `import type { ${names.join(', ')} } from '${specifier(from)}';`;
        const parts = list.sort((a, b) => a.name.localeCompare(b.name)).map(n => n.value ? n.name : `type ${n.name}`);
        return `import { ${parts.join(', ')} } from '${specifier(from)}';`;
    });
    const sideEffectLines = sideEffects.map(f => `import '${specifier(f)}';`);
    return [...lines.sort(), ...sideEffectLines.sort()];
}

function applyEdits(text: string, edits: TextEdit[]): string {
    return edits
        .sort((a, b) => b.start - a.start)
        .reduce((result, e) => result.slice(0, e.start) + e.text + result.slice(e.end), text);
}

/** Returns the converted text of one file. */
export function convertFile(file: SourceFile, needs: ImportNeed[], sideEffects: SourceFile[]): string {
    const eol = fs.readFileSync(file.getFilePath(), 'utf8').includes('\r\n') ? '\r\n' : '\n';
    const edits = [...unqualify(file), ...unwrapNamespace(file), ...removeUseStrict(file), ...exportScriptDeclarations(file)];
    const body = applyEdits(file.getFullText(), edits)
        .split(/\r?\n/)
        .filter(line => !/^\s*\/\/\/\s*<reference\s/.test(line))
        .map(line => line.trimEnd())
        .join(eol);
    const imports = importLines(file, needs, sideEffects);
    const text = (imports.length ? imports.join(eol) + eol + eol : '') + body.trim() + eol;
    return text.replace(new RegExp(`(${eol}){3,}`, 'g'), eol + eol);
}
