import type { IEventHub } from '../../Events/IEventHub';
import type { IGetPaymentMethodsOptions } from './IGetPaymentMethodsOptions';
import type { IUpdatePaymentOptions } from './IUpdatePaymentOptions';
import { ComposerClient } from '../../Mvc/ComposerClient';

export class PaymentProvider {
    protected window: Window;
    protected eventHub: IEventHub;

    protected _currentPaymentMethod: IUpdatePaymentOptions;

    public getCurrentPaymentMethod(): IUpdatePaymentOptions {
        return this._currentPaymentMethod;
    }

    constructor(window: Window, eventHub: IEventHub) {
        this.window = window;
        this.eventHub = eventHub;
    }

    /**
    * Return a Promise which returns an array of Payment Methods.
    */
    public getPaymentMethods(getPaymentMethodOptions: IGetPaymentMethodsOptions): Promise<any> {
        return ComposerClient.post('/api/payment/paymentmethods', getPaymentMethodOptions);
    }

    public updatePaymentMethod(request: IUpdatePaymentOptions): Promise<any> {
        return ComposerClient.put('/api/payment/paymentmethod', request)
            .then((payload) => {
                this._currentPaymentMethod = request;

                return payload;
            });
    }
}
