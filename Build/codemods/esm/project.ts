import path from 'node:path';
import { ModuleDeclaration, Node, Project, SourceFile, Statement, ts } from 'ts-morph';

export const NAMESPACE = 'Orckestra.Composer';

/**
 * Loads every .ts file under the given UI.Package folder into one ts-morph project,
 * with the Typings needed by the type checker.
 */
export function loadProject(uiPackageDir: string, folders: string[]): Project {
    const project = new Project({
        compilerOptions: { target: ts.ScriptTarget.ES2021, strict: false, noImplicitAny: false },
        skipAddingFilesFromTsConfig: true,
    });
    project.addSourceFilesAtPaths(path.join(uiPackageDir, 'Typings/**/*.d.ts'));
    folders.forEach(folder => project.addSourceFilesAtPaths(path.join(uiPackageDir, folder, '**/*.ts')));
    return project;
}

/** Returns the `namespace Orckestra.Composer { }` declaration of a file, if it has one. */
export function getNamespace(file: SourceFile): ModuleDeclaration | undefined {
    return file.getModules().find(m => m.getName() === NAMESPACE);
}

/** Returns the statements that become top-level once the namespace wrapper is gone. */
export function getBodyStatements(file: SourceFile): Statement[] {
    const ns = getNamespace(file);
    return ns ? ns.getStatements() : file.getStatements();
}

/** True for a `'use strict';` statement. */
export function isUseStrict(statement: Statement): boolean {
    return Node.isExpressionStatement(statement)
        && Node.isStringLiteral(statement.getExpression())
        && statement.getExpression().getText().slice(1, -1) === 'use strict';
}
