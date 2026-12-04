import type { IComposerTemplates } from './IComposerTemplates';
import type { IHashTable } from '../Generics/Collections/IHashTable';

/**
 * Returns the compiled Handlebars templates written to the global by composer-templates.min.js.
 * This is the only place that reads them from the global.
 */
export function getTemplates(): IHashTable<Function> {
    return (<IComposerTemplates>(<any>window).Orckestra.Composer).Templates;
}
