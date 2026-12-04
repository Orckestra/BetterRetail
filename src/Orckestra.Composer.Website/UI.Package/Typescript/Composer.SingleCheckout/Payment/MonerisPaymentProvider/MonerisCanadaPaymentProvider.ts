import type { BaseMonerisCanadaPaymentProviderCollection, BaseSpecializedMonerisCanadaPaymentProvider } from './Providers/BaseSpecializedMonerisCanadaPaymentProvider';
import type { Deferred } from '../../../Utils/Deferred';
import type { IActivePaymentViewModel } from '../ViewModels/IActivePaymentViewModel';
import type { IEventHub } from '../../../Events/IEventHub';
import type { IPaymentMethodViewModel } from '../ViewModels/IPaymentMethodViewModel';
import { BaseCheckoutPaymentProvider } from '../BaseCheckoutPaymentProvider';
import { CreditCardMonerisCanadaPaymentProvider } from './Providers/CreditCardMonerisCanadaPaymentProvider';
import { MonerisPaymentService } from './MonerisPaymentService';
import { SavedCreditCardMonerisCanadaPaymentProvider } from './Providers/SavedCreditCardMonerisCanadaPaymentProvider';

export class MonerisCanadaPaymentProvider extends BaseCheckoutPaymentProvider {
    static readonly providerType = 'MonerisCanadaPaymentProvider';

    private _validationDefer: Deferred<any>;
    private _monerisPaymentService: MonerisPaymentService;
    private _providers: BaseMonerisCanadaPaymentProviderCollection;

    constructor(window: Window, providerName: string, eventHub: IEventHub) {
        super(window, eventHub, MonerisCanadaPaymentProvider.providerType, providerName);

        this._monerisPaymentService = new MonerisPaymentService();

        this.registerSpecializedProviders();
        this.registerDomEvents();
    }

    get providers(): BaseMonerisCanadaPaymentProviderCollection {
        return this._providers;
    }

    /**
     * Method called to get a promise for payment validation.
     * Returns a promise of boolean. The return boolean needs to be false for validation error,
     * or true if valid.
     * @return {Promise<boolean>} Promise that will be executed when we validate the payment control.
     */
    public validatePayment(activePaymentVM: IActivePaymentViewModel): Promise<boolean> {
        return this.getProvider(activePaymentVM.PaymentMethodType).validatePayment(activePaymentVM);
    }

    public submitPayment(activePaymentVM : IActivePaymentViewModel): Promise<any> {
        return this.getProvider(activePaymentVM.PaymentMethodType)
                   .addVaultProfileToken(activePaymentVM);
    }

    public dispose(): void {
        this.unregisterDomEvents();
    }

    protected setDefaultCustomerPaymentMethod(activePaymentVM: IActivePaymentViewModel): Promise<IPaymentMethodViewModel> {
        return this._monerisPaymentService
                   .setDefaultCustomerPaymentMethod({
                       PaymentMethodId: activePaymentVM.Id,
                       PaymentProviderName: activePaymentVM.ProviderName
                   });
    }

    protected registerSpecializedProviders(): void {
        this._providers = {
            'SavedCreditCard': new SavedCreditCardMonerisCanadaPaymentProvider(
                    this.window,
                    this._monerisPaymentService,
                    this._eventHub),

            'CreditCard': new CreditCardMonerisCanadaPaymentProvider(
                    this.window,
                    this._monerisPaymentService,
                    this._eventHub)
        };
    }

    protected registerDomEvents(): void {
        _.forEach(this.providers, p => p.registerDomEvents());
    }

    protected unregisterDomEvents(): void {
        _.forEach(this.providers, p => p.unregisterDomEvents());
    }

    protected getProvider(providerName: string): BaseSpecializedMonerisCanadaPaymentProvider {
        if (!this.providers[providerName]) {
            throw new Error('Provider not found');
        }

        return this.providers[providerName];
    }
}
