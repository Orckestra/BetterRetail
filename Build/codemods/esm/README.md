# ESM codemod

Converts the `namespace Orckestra.Composer` TypeScript files under `UI.Package` to ES modules, in place. See [the migration plan](../../../docs/typescript-esm-migration.md).

For each file it:
- removes `///<reference>` lines, the namespace wrapper and `'use strict'`
- turns `Orckestra.Composer.X` and `Composer.X` into `X`
- exports the declarations of plain global files (such as `AddressDto`)
- adds the imports, found with the type checker (`import type` when only the type is used)
- adds side-effect imports to the entry file for files in its folder that only run code, such as the Handlebars helpers (specs that only run code are left alone)

## Before running it

The codemod only knows the `Orckestra.Composer` namespace itself. Fix these by hand first, while the code is still in the namespace:
- **Sub-namespaces** such as `namespace Orckestra.Composer.Mocks`: move their content into `Orckestra.Composer`, and replace `Orckestra.Composer.Mocks.X` with `Orckestra.Composer.X`.
- **`import X = Orckestra.Composer.X;` aliases**: delete them.
- **Local variables named like a namespace member**, such as `let CheckoutStepNumbers = Orckestra.Composer.CheckoutStepNumbers;`: delete them and use the qualified name. Otherwise the variable ends up referring to itself.

## Usage

Requires Node 24 or later (it runs the `.ts` files directly).

```
cd Build/codemods/esm
npm install
node analyze.ts <UI.Package> Typescript Tests        # optional: reports risks, changes nothing
node codemod.ts <UI.Package> Typescript/App.ts Typescript Tests
```

Then type-check the site and the tests with the native compiler:

```
Build/tools/Microsoft.TypeScript.MSBuild.*/tools/runtimes/win32-x64/tsc.exe -p Build/tsconfigs/tsconfig.unittests.json
```

## Check for import cycles

Namespaces tolerated circular references, but ES modules can fail at load time when two modules import each other (for example `class A extends B` while B imports A). List the cycles with:

```
node cycles.ts <UI.Package>/Typescript/App.ts
```

It bundles the entry file in memory with esbuild and prints each group of modules that import each other. Only value imports count, since `import type` is erased. A cycle is safe when every use of the other module is inside a function or method body. It needs a fix when one is used while the module loads: `extends`, top-level code, or a static initializer.

## Run it before any file is converted

The codemod resolves names through the `Orckestra.Composer` namespace, so it needs every file to still be in it. Run it on the whole tree in one pass, not on a mix of converted and unconverted files.

The output is deterministic: an unchanged file always converts to the same text.
