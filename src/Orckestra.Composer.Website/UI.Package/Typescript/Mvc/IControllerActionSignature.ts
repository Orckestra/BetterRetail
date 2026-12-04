import type { IControllerActionContext } from './IControllerActionContext';

/**
* Signature for executing a function that requires a controller action context.
*/
export interface IControllerActionSignature {
    (options: IControllerActionContext): void;
}
