import type { IActivePaymentViewModel } from './IActivePaymentViewModel';
import type { IPaymentMethodViewModel } from './IPaymentMethodViewModel';

export interface ICheckoutPaymentViewModel {
    PaymentMethods: Array<IPaymentMethodViewModel>;
    PaymentProviders: Array<{
        ProviderName: string;
        ProviderType: string;
    }>;
    ActivePaymentViewModel: IActivePaymentViewModel;
    CreditCardTrustImage: {
        Url: string;
        Alt: string;
    };
}
