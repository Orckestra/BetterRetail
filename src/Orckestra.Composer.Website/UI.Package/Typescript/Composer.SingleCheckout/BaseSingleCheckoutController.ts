import type { IBaseSingleCheckoutController } from './IBaseSingleCheckoutController';
import type { IParsley } from '../Validation/IParsley';
import type { ISingleCheckoutService } from './Services/ISingleCheckoutService';
import { Controller } from '../Mvc/Controller';
import { SingleCheckoutService } from './Services/SingleCheckoutService';

export class BaseSingleCheckoutController extends Controller implements IBaseSingleCheckoutController {

    protected formInstances: IParsley[];
    protected formSelector: string = 'form';
    protected checkoutService: ISingleCheckoutService;

    public viewModelName: string;

    public initialize() {
        super.initialize();

        this.checkoutService = SingleCheckoutService.getInstance();

        this.registerController();

    }

    protected registerController() {

       this.checkoutService.registerController(this);
    }

    public unregisterController() {

       this.checkoutService.unregisterController(this.viewModelName);
    }

    public getUpdateModelPromise(): Promise<any> {
        return Promise.resolve(null);
    }

    public getViewModelNameForUpdatePromise(): Promise<any> {
        return Promise.resolve(null);
    }

    protected getContainer(): JQuery {
        return $(`[data-oc-controller='${this.context.container.data('oc-controller')}']`);
    }
}
