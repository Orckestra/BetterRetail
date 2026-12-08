import type { IActivePaymentViewModel } from '../../../Typescript/Composer.SingleCheckout/Payment/ViewModels/IActivePaymentViewModel';
import type { IEventHub } from '../../../Typescript/Events/IEventHub';
import { EventHub } from '../../../Typescript/Events/EventHub';
import { OnSitePOSPaymentProvider } from '../../../Typescript/Composer.SingleCheckout/Payment/OnSitePaymentProvider/OnSitePOSPaymentProvider';

(() => {
    'use strict';

    describe('When calling validation of OnSitePOSPaymentProvider', () => {
        let posProvider: OnSitePOSPaymentProvider;
        let validationResult: boolean;
        let eventHub: IEventHub;

        beforeEach(doneCb => {
            eventHub = EventHub.instance();
            posProvider = new OnSitePOSPaymentProvider(<Window>{ }, 'POS', eventHub);

            let promise = posProvider.validatePayment(<IActivePaymentViewModel> { });

            promise.then((val: boolean) => {
                validationResult = val;
                doneCb();

            }, (reason: any) => {
                fail(reason);
            });
        });

        it('should always return truthy promise', () => {
            expect(validationResult).toBe(true);
        });
    });

    describe('When calling submit payment on OnSitePOSPaymentProvider', () => {
        let posProvider: OnSitePOSPaymentProvider;
        let result: any;
        let eventHub: IEventHub;

        beforeEach(doneCb => {
            eventHub = EventHub.instance();
            posProvider = new OnSitePOSPaymentProvider(<Window>{}, 'POS', eventHub);

            let promise = posProvider.submitPayment(<IActivePaymentViewModel> {});

            promise.then((val: any) => {
                result = val;
                doneCb();

            }, (reason: any) => {
                fail(reason);
            });
        });

        it('should always return empty object', () => {
            expect(result).toBeTruthy();
            expect(_.isEmpty(result)).toBe(true);
        });
    });
})();
