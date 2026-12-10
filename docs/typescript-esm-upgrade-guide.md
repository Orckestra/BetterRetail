# Upgrade Guide: TypeScript ES Modules

**Status: draft.** This guide follows the [migration plan](typescript-esm-migration.md). Items marked _TBD_ get filled in as each migration step lands.

This guide is for projects built on this starter site that have their own TypeScript under `UI.Package/Typescript`. It assumes the project is a fork that merges in upstream changes.

## What changes

- All TypeScript files are ES modules. `namespace Orckestra.Composer` and `///<reference>` are gone.
- `orckestra.composer.js` is built by esbuild from the entry point `App.ts`. The file name and path don't change, so the Razor views don't either.
- The `window.Orckestra.Composer` global only exposes `bootstrap` and `Templates`. Nothing else is reachable through it.
- `CheckoutSignInAsGuest.hbs` no longer calls `Orckestra.Composer.AnalyticsPlugin` from an inline `onclick`. The new `MyAccount.CheckoutSignInAsGuest` controller sets the checkout origin.
- Plugins and payment providers are no longer found by name on the global. They must be registered explicitly.
- tslint is replaced by ESLint. `Build/tslint.json` is gone, and the cake tasks `Tslint-Tests` and `Tslint-Fix` are now `Eslint-Tests` and `Eslint-Fix`.

## Upgrade steps

1. **Merge upstream up to the commit before the conversion** into a dedicated branch. That commit adds the codemod in `Build/codemods/esm`. _TBD: commit id._
2. **Run the codemod on your whole tree**, `Typescript` and `Tests` together (see its [README](../Build/codemods/esm/README.md), including the hand fixes listed under "Before running it"), then commit. Use the latest codemod, not the one in the merged commit: it was later fixed to convert the tests (`git checkout <upstream branch> -- Build/codemods/esm`). It must run while every file is still in the namespace, which is why the merge stops before the conversion. It converts namespaces, references and qualified names into imports and exports.
3. **Merge the conversion commit.** The codemod is deterministic, so files you never changed come out the same as upstream's. Conflicts only show up in files you changed: keep your version.
4. **Type-check:** `tsc -p Build/tsconfigs/tsconfig.unittests.json` (the site and the tests). Fix what the codemod couldn't resolve. The usual causes are listed below. Take upstream's `UI.Package/tsconfig.json` too: it only extends that config, so WebStorm and VS Code find the typings and compiler options.
5. **Register custom plugins and payment providers** (see below).
6. **Update your `App.ts`** controller list to use imports (see below).
7. **Check for code outside TypeScript** that uses `Orckestra.Composer.*`, such as inline scripts in `.cshtml` or `.hbs`, or other JS files. Only the two members listed above still exist. Move the code into a controller and call it with `data-oc-click` (or another `data-oc-*` event). If your `CheckoutSignInAsGuest.hbs` is customized, take upstream's `data-oc-controller` and `data-oc-click` attributes instead of the inline `onclick`.
8. **If the website uses the `Orckestra.Web.Typescript` package** to rebuild scripts when a `.ts` file changes, upgrade it to 3.0, and update the website's `tsconfig.json` as its README describes. Version 2.x joins the compiled files, which no longer works with modules.
9. **Move your lint rules to ESLint** (see below).
10. **Build, run the tests, and click through your custom pages.**

## Before and after

### Controllers and services

Before:
```ts
///<reference path='../../Mvc/Controller.ts' />
namespace Orckestra.Composer {
    export class MyController extends Orckestra.Composer.Controller { }
}
```

After:
```ts
import { Controller } from '../../Mvc/Controller';

export class MyController extends Controller { }
```

### App.ts controller list

Before:
```ts
{ name: 'Custom.MyController', controller: Orckestra.Composer.MyController }
```

After:
```ts
import { MyController } from './Custom/MyController';
// ...
{ name: 'Custom.MyController', controller: MyController }
```

### Plugins

The `plugins` list in `App.ts` takes plugin classes, not name strings. A misspelled or missing plugin is now a compile error rather than being silently skipped.

Before:
```ts
plugins: ['HelpBubbles', 'MyCustom']
```

After:
```ts
plugins: [HelpBubblesPlugin, MyCustomPlugin]
```

As before, `initialize(window, document)` is called on the plugin's prototype, and the plugin is never constructed.

### Payment providers

`CheckoutPaymentProviderFactory` no longer looks providers up on the global by name. List the providers in `paymentProviders` in `App.ts`, the same way as `controllers` and `plugins`. `bootstrap` registers them before any controller is created. Keep the built-in ones you use:

```ts
paymentProviders: [MonerisCanadaPaymentProvider, OnSitePOSPaymentProvider, MyPaymentProvider]
```

`paymentProviders` replaces the old `paymentProvider` member, an unused `{ name, origin, profileId }` object. If your project sets or reads it, move that data into your own configuration.

A provider class needs:
- `static readonly providerType = 'MyPaymentProvider'`, matching the `ProviderType` the server sends. Pass it to `super(...)` as well.
- the constructor `(window: Window, providerName: string, eventHub: IEventHub)`.

### Templates

`.hbs` templates don't change. Code that read `Orckestra.Composer.Templates` directly must call `getTemplates()` from `Templating/ComposerTemplates.ts` instead.

### Linting

`Build/eslint.config.mjs` (ESLint with `typescript-eslint`) carries over the tslint rules that still matter: `curly`, `eqeqeq`, `radix`, `no-eval`, `no-debugger`, `no-console`, `no-unused-expressions`, `quotes` and `semi`. Line length is not checked.

- Run `Eslint-Tests` to lint `UI.Package/Typescript`, or `Eslint-Fix` to fix what can be fixed automatically.
- If you changed `Build/tslint.json`, the merge shows a delete/modify conflict. Delete the file and add your rules to `eslint.config.mjs`.
- Run `Eslint-Fix` after the conversion, and review the rest by hand. Upstream's pass changed quotes, semicolons and braces only. The `==` findings need a look: a value from an input event is a string, and `null` and `undefined` are equal under `==` but not under `===`.

## Common problems

- **`Cannot access 'X' before initialization` at runtime:** two files import each other and one class extends the other. Move the shared code into a third file, or break the cycle.
- **Two classes with the same name:** the namespace used to merge them into one shared scope. Rename one of them, or import it under a different name.
- **A class used without being declared or imported:** your code relied on a global from the namespace. Add the import.
- **`Block-scoped variable 'X' used before its declaration`:** a local variable has the same name as a namespace member it was copied from, such as `let X = Orckestra.Composer.X;`. Delete it before running the codemod (see its README).
- **A spec that passes alone but fails in the test bundle**, or the reverse: every spec and every site file now load from one bundle. A spec that relied on a global set by another spec must import what it needs.
