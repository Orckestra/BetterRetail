import type { IController } from '../Mvc/IController';

export interface IBaseSingleCheckoutController extends IController {

    viewModelName: string;

    getUpdateModelPromise(): Promise<any>;

    getViewModelNameForUpdatePromise(): Promise<any>;
}
