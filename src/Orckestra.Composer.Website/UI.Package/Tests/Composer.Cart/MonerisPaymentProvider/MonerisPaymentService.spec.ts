import type { ICreateVaultTokenOptions } from '../../../Typescript/Composer.SingleCheckout/Payment/MonerisPaymentProvider/ICreateVaultTokenOptions';
import { ComposerClient } from '../../../Typescript/Mvc/ComposerClient';
import { MonerisPaymentService } from '../../../Typescript/Composer.SingleCheckout/Payment/MonerisPaymentProvider/MonerisPaymentService';

(() => {
    'use strict';

    describe('WHEN MonerisPaymentService.addCreditCard is invoked', () => {
        var service: MonerisPaymentService;
        var composerClientStub: SinonStub;
        var returnedValue: any;

        beforeEach(function(done) {
            service = new MonerisPaymentService();

            composerClientStub = sinon.stub(ComposerClient, 'post', function(url: string, data: any) {
                return Promise.resolve({ });
            });

            composerClientStub.withArgs('/api/vaultprofile/addprofile', jasmine.any(Object));

            service.addCreditCard(<ICreateVaultTokenOptions> {})
                .then((val: any) => {
                    returnedValue = val;
                    composerClientStub.restore();
                    done();
                }, (reason: any) => {
                    fail(reason);
                });
        });

        it('SHOULD call ComposerClientStub', function() {
            expect(composerClientStub.called).toBe(true);
            expect(returnedValue).toBeTruthy();
        });
    });
})();
