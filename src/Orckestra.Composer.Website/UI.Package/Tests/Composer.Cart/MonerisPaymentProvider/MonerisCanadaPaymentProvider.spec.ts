import type { IEventHub } from '../../../Typescript/Events/IEventHub';
import { CreditCardMonerisCanadaPaymentProvider } from '../../../Typescript/Composer.SingleCheckout/Payment/MonerisPaymentProvider/Providers/CreditCardMonerisCanadaPaymentProvider';
import { EventHub } from '../../../Typescript/Events/EventHub';
import { MonerisCanadaPaymentProvider } from '../../../Typescript/Composer.SingleCheckout/Payment/MonerisPaymentProvider/MonerisCanadaPaymentProvider';
import { SavedCreditCardMonerisCanadaPaymentProvider } from '../../../Typescript/Composer.SingleCheckout/Payment/MonerisPaymentProvider/Providers/SavedCreditCardMonerisCanadaPaymentProvider';

(() => {
    // Validate that we instanciate 2 providers
    describe('WHEN MonerisCanadaPaymentProvider is instanciated', () => {
        let providerFacade: MonerisCanadaPaymentProvider;
        let windowStub: Window;
        let onSpy: SinonSpy;
        let offSpy: SinonSpy;
        let eventHub: IEventHub;

        beforeEach(() => {
            windowStub = <Window>{};
            onSpy = sinon.spy();
            offSpy = sinon.spy();
            eventHub = EventHub.instance();

            // called on constructor
            spyOn(CreditCardMonerisCanadaPaymentProvider.prototype, 'registerDomEvents');
            spyOn(SavedCreditCardMonerisCanadaPaymentProvider.prototype, 'registerDomEvents');

            // called with dispose
            spyOn(CreditCardMonerisCanadaPaymentProvider.prototype, 'unregisterDomEvents');
            spyOn(SavedCreditCardMonerisCanadaPaymentProvider.prototype, 'unregisterDomEvents');

            // stub global jquery object
            $ = <any>sinon.stub().withArgs(jasmine.any(Object)).returns({
                on: onSpy,
                off: offSpy
            });

            providerFacade = new MonerisCanadaPaymentProvider(
                windowStub,
                'MonerisCanadaPaymentProvider',
                eventHub);

            providerFacade.dispose();
        });

        afterEach(() => {
            $ = jQuery;
        });

        it('SHOULD supports both new and saved credit cards', () => {
            expect(providerFacade.providers['SavedCreditCard']).toBeTruthy();
            expect(providerFacade.providers['CreditCard']).toBeTruthy();
        });

        it('SHOULD register registerDomEvents on all providers with constructor', () => {
            expect(CreditCardMonerisCanadaPaymentProvider.prototype.registerDomEvents).toHaveBeenCalled();
            expect(SavedCreditCardMonerisCanadaPaymentProvider.prototype.registerDomEvents).toHaveBeenCalled();
        });

        it('SHOULD register unregisterDomEvents on all providers on dispose', () => {
            expect(CreditCardMonerisCanadaPaymentProvider.prototype.unregisterDomEvents).toHaveBeenCalled();
            expect(SavedCreditCardMonerisCanadaPaymentProvider.prototype.unregisterDomEvents).toHaveBeenCalled();
        });
    });
})();
