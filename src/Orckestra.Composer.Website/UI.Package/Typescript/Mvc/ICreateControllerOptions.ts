import type { IComposerConfiguration } from '../IComposerConfiguration';
import type { IComposerContext } from '../IComposerContext';
import type { IControllerContext } from './IControllerContext';
import type { IEventHub } from '../Events/IEventHub';

export interface ICreateControllerOptions {
    controllerName: string;
    context: IControllerContext;
    eventHub: IEventHub;
    composerContext: IComposerContext;
    composerConfiguration: IComposerConfiguration;
}
