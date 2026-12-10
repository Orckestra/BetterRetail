# TypeScript ES Modules Migration Plan

Scope: `src/Orckestra.Composer.Website/UI.Package/Typescript` (and `Tests`).

## Current state

- 274 of 292 files use `namespace Orckestra.Composer { ... }` and `///<reference>`. The other 18 are plain global scripts: Handlebars helpers, DTOs, `App.ts`, and a few more.
- The build (`Build/helpers/typescripts.cake`) runs `tsc` to produce one JS file per source file, then joins them into `orckestra.composer.js` in `--listFilesOnly` order. That order is the only thing keeping base classes ahead of the classes that extend them.
- Third-party libraries (jQuery, lodash, Vue 2, Handlebars, Parsley, Google Maps) load as globals through `<script>` tags in `Javascript.cshtml`. Their types come from the hand-kept `Typings/tsd.d.ts`.
- Code outside TypeScript that needs the `Orckestra.Composer` global:
  - `composer-templates.min.js` puts the compiled templates on `Orckestra.Composer.Templates`, and `Bootstrap.ts` reads them from there. The website writes this file at runtime; it is not in git. On startup, `Orckestra.Composer.HandlebarsCompiler` (`StartupHandler.cs`, `HandlebarsCompileService.cs`) precompiles `UI.Package/Templates/*.hbs` with Jurassic and `handlebars-v4.7.6.js`, minifies the result with NUglify, and writes it if it doesn't exist yet. When `appSettings["HandelbarsCompiler"]` is `true` (as in `deployment/Website/Web.config`), it also rebuilds the file whenever a `.hbs` changes. The output looks like `this["Orckestra"] = this["Orckestra"] || {}; ... this["Orckestra"]["Composer"]["Templates"]["Name"] = Handlebars.template(...)`. It loads after `orckestra.composer.js` and adds `Templates` to the existing global, so the `window.Orckestra.Composer` object kept after the migration must stay a plain object it can write to. The other option is to change `HandlebarsCompileConfig.Namespace`.
  - `Templates/CheckoutSignInAsGuest.hbs` calls `Orckestra.Composer.AnalyticsPlugin.setCheckoutOrigin(...)` from an inline `onclick`. Done since the migration: the `MyAccount.CheckoutSignInAsGuest` controller handles the click, and `AnalyticsPlugin` is off the global.
- Lookups by name string, which only work because everything hangs off one global:
  - `Bootstrap.ts`: `Orckestra.Composer[pluginName]`
  - `CheckoutPaymentProviderFactory.ts`: `Orckestra.Composer[providerType]`
- Tests: Karma loads `orckestra.composer.tests.js` and the compiled specs as global scripts.

## Target

- Every file is an ES module that uses `import`/`export`. No namespaces, no `///<reference>`.
- `tsc` only type-checks (`noEmit`, `module: "preserve"`, `moduleResolution: "bundler"`, `verbatimModuleSyntax`).
- **esbuild** builds the bundle from the entry point `App.ts`. It writes an IIFE to the same path, `JavaScript/orckestra.composer.js`, so the Razor views don't change. File order is handled by the module graph, so the ordering hack goes away.
- A small `window.Orckestra.Composer` object is kept only for the few things code outside TypeScript needs: `bootstrap` and the `Templates` slot (`AnalyticsPlugin` too, until the `CheckoutSignInAsGuest.hbs` inline `onclick` was replaced by a controller).
- Third-party libraries stay as `<script>` globals for now, so this migration doesn't grow in scope.

## Why one mechanical pass and not file by file

Converting a few files at a time doesn't work well here. Once a file has a top-level `import` or `export`, it stops adding to the global namespace, and esbuild wraps each file in its own scope. A half-converted codebase can't be joined into one file or bundled cleanly. So: small prep steps first, then one generated conversion, then the switch to the bundler.

## Steps (each one checked before moving on)

1. **Remove name-string lookups.** This still happens in the namespace code.
   - Replace `Orckestra.Composer[pluginName]` with an explicit list mapping each plugin name to its class.
   - Do the same for payment providers in `CheckoutPaymentProviderFactory`.
   - Check: build, Karma 275/275, plugins and checkout payment still work.
   - **Manual test needed:** `CheckoutPaymentProviderFactory` has no unit test. In checkout, confirm that both Moneris (credit card and saved credit card) and on-site POS payment load and submit.
2. **Put the remaining global access in one place.** Read templates through one function that returns `Orckestra.Composer.Templates`, and list everything else that uses `window`.
   - Check: same as above.
   - Done: `Templating/ComposerTemplates.ts` exports `getTemplates()`, now used by `Bootstrap.ts`, `Mvc/Controller.ts` and `ComposerValidationPlugin.ts`. Other `window` use that isn't plain DOM, and none of it touches `Orckestra.Composer`:
     - `window[data-context-var]` view models set by Razor: `Bootstrap.ts`, `Controller/LazyController.ts`
     - `window.dataLayer`: `GoogleAnalyticsPlugin.ts`
     - `window.ParsleyConfig`: `ComposerValidationPlugin.ts`
3. **Write a codemod with ts-morph** and commit it to the repo, so projects built on this starter site can run it too. For each file it:
   - removes the `///<reference>` lines and the namespace wrapper, and adds `export` to the top-level declarations
   - turns `Orckestra.Composer.X` into `X`
   - uses the TypeScript checker to find which identifiers come from other files, and writes the `import`s for them (`import type` for interfaces)
   - turns the 18 non-namespace global files into side-effect imports (for example, the Handlebars helpers register themselves when imported)

   Check on a git branch: `tsc --noEmit` passes with no errors.
   - Done: `Build/codemods/esm` (ts-morph 28, run with Node 24). It converted 294 files and added 990 imports (501 type-only) plus 11 side-effect imports in `App.ts`. `Build/tsconfigs/tsconfig.typecheck.json` passes with the native `tsc` 7.0.1. It needs `allowUmdGlobalAccess`, because lodash, Vue and VueAutosuggest stay `<script>` globals.
   - Before running it, `getTemplates()` was changed to read `window.Orckestra.Composer`, since a module can't refer to the namespace object.
   - The codemod and its output are separate commits, so projects built on this starter site can run the codemod themselves before merging the output (see the upgrade guide).
   - From here until steps 5 and 6, the cake bundle and Karma don't work.
4. **Look for circular imports.** Namespaces tolerated cycles, but ES modules fail at runtime on `class A extends B` when A and B import each other. Detect them with esbuild's metafile or `madge` and fix them one at a time.
   - Done: `Build/codemods/esm/cycles.ts` bundles `App.ts` in memory with esbuild 0.28.2 (no warnings) and searches its metafile for cycles. The metafile lists only value imports, since `import type` is erased. It finds one cycle in 186 modules: `Mvc/ComposerClient.ts` <-> `Mvc/Localization/LocalizationProvider.ts`. Both sides only use the other inside method bodies, never at load time (no `extends`, no top-level or static-initializer use), so it is safe and stays as is.
   - The other 108 files are not in the bundle. All of them are type-only, except three classes that nothing uses at runtime: `StickyAffixPlugin` (commented out in `App.ts`), `ProductIdentifierDto` (only used as a type) and `Composer.SingleCheckout/Payment/PaymentProvider` (not referenced anywhere). The old joined bundle included them, but nothing used them, so leaving them out changes nothing at runtime.
5. **Replace the cake bundling.** Add `esbuild` to `Build/package.json`. Replace `BundleTypeScripts` with one esbuild call, and add the `window.Orckestra.Composer` object to the entry file.
   - Check: the bundle builds, and you click through the main pages (search, product page, cart, checkout with Moneris and on-site payment, my account, store locator).
   - Done: `Compile-Typescripts-Default` now calls `BundleWithEsbuild` (`Build/helpers/typescripts.cake`). It type-checks with `tsconfigs/tsconfig.typecheck.json`, then bundles `App.ts` into an ES2021 IIFE. `tsconfigs/orckestra.json` was only used by the old bundling and is deleted. The test bundle still uses `BundleTypeScripts` until step 6.
   - `App.ts` sets `window.Orckestra = { Composer: { bootstrap, AnalyticsPlugin } }` (now `{ bootstrap }`: see the `CheckoutSignInAsGuest.hbs` item above). Nothing in this repo calls `bootstrap` from outside the bundle, but the upgrade guide promises it to downstream projects. `composer-templates.min.js` creates each level with `|| {}`, so it adds `Templates` to this object.
   - The new bundle has the same classes as the old one, except the three unused ones from step 4. Loaded in Node with stub globals, it runs with no load-time errors.
6. **Tests.** Run the codemod on `Tests/**`, then bundle one test entry file that imports every spec, and point Karma at it.
   - Check: 272/272.
   - Done: Karma passes 275/275, the same as before the migration.
   - Prep by hand, while the tests were still in the namespace: the `Orckestra.Composer.Mocks` sub-namespace is merged into `Orckestra.Composer` (its one `import X =` alias deleted), `ControllerRegistry.spec.ts` registers `MockController` and no longer the `Mocks` namespace object, and `SingleCheckoutService.spec.ts` no longer copies `CheckoutStepNumbers` into a local variable of the same name. The codemod doesn't handle these cases; its README lists them.
   - The codemod now adds side-effect imports to `App.ts` only for files in `App.ts`'s folder, so specs that only run code stay out. It ran on a worktree of the commit before the conversion, with `Typescript Tests`. Its `Typescript` output was identical to the committed conversion, and only the `Tests` output was kept.
   - `tsconfigs/tsconfig.unittests.json` now type-checks `Typescript` and `Tests` together. `Compile-Typescripts-Unit-Tests` writes `Build/.temp/tests.ts`, which imports every file under `Typescript` (except `App.ts`) and `Tests`, the same set the old joined test bundle had. It then bundles it into `Build/.temp/tests.js`, which Karma loads. `Compile-Typescripts-TestBase` is gone.
7. **Clean up.** Delete `orckestra_tests.json` and the joined test bundle, and simplify the tsconfigs. `tslint` is deprecated and has namespace-specific rules: switch it to ESLint or turn off the rules that no longer apply.
   - Done so far: `orckestra_tests.json`, `base.json` (folded into `tsconfig.typecheck.json`) and `BundleTypeScripts` are deleted, along with the cleanup of the old `orckestra.composer.tests.*` files. `tsconfig.typecheck.json` and `tsconfig.unittests.json` pass. `tslint.json` is replaced by `Build/eslint.config.mjs` (ESLint 10 with `typescript-eslint`, the tslint rules that still matter; none were namespace-specific). Cake tasks are now `Eslint-Tests` and `Eslint-Fix`. It reports about 290 style findings in existing code (quotes, semicolons, `curly`); they are not fixed here.

## Later, as separate pieces of work

- Install jQuery, lodash and Vue from npm with their published types, and drop most of `Typings/`.
- Load with `<script type="module">` and split the bundle per page.
- Replace Karma, which is deprecated, with Vitest.
- **Give the templates their own global.** Change `HandlebarsCompileConfig.Namespace` from `Orckestra.Composer.Templates` to its own global (for example `ComposerTemplates`), and update the single template-access function from step 2.
  - Why: `Templates` is the last member of the `window.Orckestra.Composer` object besides `bootstrap` (the inline `onclick` in `CheckoutSignInAsGuest.hbs` no longer uses it). It also prevents a load-order bug if the bundle later becomes `<script type="module">`: that script is deferred, so the templates script would run first and the bundle would overwrite the `Templates` it created.
  - Catch: `StartupHandler` only regenerates `composer-templates.min.js` when the file is missing, or when a `.hbs` changes and `HandelbarsCompiler` is on. A deployment that keeps the old file will keep writing to the old namespace. Delete the file on deploy, or regenerate it when the namespace in it doesn't match.

## Risks and open questions

- **Projects built on this starter site.** A few exist and will be upgraded to use imports. See [typescript-esm-upgrade-guide.md](typescript-esm-upgrade-guide.md). This is why the codemod from step 3 is committed to the repo (for example under `Build/codemods`) and not kept in a scratch folder: those projects run it on their own files.
- **Circular imports** are the main unknown at runtime. Step 4 measures them before anything ships.
- **Two declarations with the same name.** The namespace merged everything into one shared scope, so the codemod has to resolve symbols with the type checker rather than by text match.
