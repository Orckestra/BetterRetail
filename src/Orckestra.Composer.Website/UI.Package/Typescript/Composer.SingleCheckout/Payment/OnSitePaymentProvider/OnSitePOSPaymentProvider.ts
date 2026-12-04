///<reference path='../../../../Typings/tsd.d.ts' />
///<reference path='../../../Events/IEventHub.ts' />
///<reference path='../ViewModels/IActivePaymentViewModel.ts' />
///<reference path='../BaseCheckoutPaymentProvider.ts' />

namespace Orckestra.Composer {
    'use strict';

    export class OnSitePOSPaymentProvider extends BaseCheckoutPaymentProvider {
        static readonly providerType = 'OnSitePOSPaymentProvider';

        constructor(window: Window, providerName: string, eventHub: IEventHub) {
            super(window, eventHub, OnSitePOSPaymentProvider.providerType, providerName);
        }

        /**
         * Method called to get a promise for payment validation.
         * Returns a promise of boolean. The return boolean needs to be false for validation error,
         * or true if valid.
         * @return {Promise<boolean>} Promise that will be executed when we validate the payment control.
         */
        public validatePayment(activeVM: IActivePaymentViewModel): Promise<boolean> {
            return Promise.resolve(true);
        }

        /**
         * Method called to get a promise when payment will submit.
         * @return {Promise<any>} Promise that will be executed when to cart is about the be updated.
         */
        public submitPayment(activeVM: IActivePaymentViewModel): Promise<any> {
            return Promise.resolve({});
        }
    }
}
