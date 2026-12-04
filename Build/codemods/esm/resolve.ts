import { Identifier, Node, SourceFile, SyntaxKind, ts } from 'ts-morph';
import { getBodyStatements } from './project.ts';

export interface ImportNeed {
    name: string;
    from: SourceFile;
    /** True when at least one use needs the runtime value, not only the type. */
    value: boolean;
}

/** Maps each top-level declaration node in the converted files to its file. */
function indexTopLevelDeclarations(files: SourceFile[]): Map<Node, SourceFile> {
    const index = new Map<Node, SourceFile>();
    for (const file of files) {
        for (const statement of getBodyStatements(file)) {
            if (Node.isVariableStatement(statement)) {
                statement.getDeclarations().forEach(d => index.set(d, file));
            } else {
                index.set(statement, file);
            }
        }
    }
    return index;
}

/** Climbs from `X` in `Orckestra.Composer.X` (or `A.X`) to the whole qualified name. */
export function getWholeName(identifier: Identifier): Node {
    let node: Node = identifier;
    while (true) {
        const parent = node.getParent();
        const isRight = (Node.isPropertyAccessExpression(parent) && parent.getNameNode() === node)
            || (Node.isQualifiedName(parent) && parent.getRight() === node);
        if (!isRight) return node;
        node = parent;
    }
}

/** True when the identifier is only used as a type, so `import type` is enough. */
function isTypeUse(identifier: Identifier): boolean {
    const parent = getWholeName(identifier).getParent();
    if (Node.isTypeReference(parent) || Node.isTypeQuery(parent)) return true;
    if (Node.isExpressionWithTypeArguments(parent)) {
        const clause = parent.getParentIfKind(SyntaxKind.HeritageClause);
        return clause?.getToken() === SyntaxKind.ImplementsKeyword
            || Node.isInterfaceDeclaration(clause?.getParent());
    }
    return false;
}

/** Finds, for every file, the names it uses that are declared at the top level of another file. */
export function collectImports(files: SourceFile[]): Map<SourceFile, Map<string, ImportNeed>> {
    const declarations = indexTopLevelDeclarations(files);
    const result = new Map<SourceFile, Map<string, ImportNeed>>();

    for (const file of files) {
        const needs = new Map<string, ImportNeed>();
        for (const identifier of file.getDescendantsOfKind(SyntaxKind.Identifier)) {
            const symbol = identifier.getSymbol();
            if (!symbol || symbol.getFlags() & ts.SymbolFlags.Module) continue;
            const from = symbol.getDeclarations().map(d => declarations.get(d)).find(f => f && f !== file);
            if (!from) continue;

            const name = identifier.getText();
            const need = needs.get(name) ?? { name, from, value: false };
            need.value ||= !isTypeUse(identifier);
            needs.set(name, need);
        }
        result.set(file, needs);
    }
    return result;
}
