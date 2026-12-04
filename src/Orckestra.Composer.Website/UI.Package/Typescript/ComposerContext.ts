import type { IComposerContext } from './IComposerContext';

export class ComposerContext implements IComposerContext {

    public language: string = (() => {
        return document.getElementsByTagName('html')[0].getAttribute('lang');
    })();
}
