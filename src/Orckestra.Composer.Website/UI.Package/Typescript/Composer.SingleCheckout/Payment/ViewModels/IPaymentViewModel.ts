import type { BaseCheckoutPaymentProvider } from '../BaseCheckoutPaymentProvider';
import type { IActivePaymentViewModel } from './IActivePaymentViewModel';
import type { IPaymentMethodViewModel } from './IPaymentMethodViewModel';

export interface IPaymentViewModel {
    PaymentId: string;
    PaymentMethods: Array<IPaymentMethodViewModel>;
    PaymentProviders: Array<BaseCheckoutPaymentProvider>;
    UponReceptionPaymentMethodViewModels: Array<IPaymentMethodViewModel>;
    OnlinePaymentMethodViewModels: Array<IPaymentMethodViewModel>;
    CreditCardPaymentMethod: IPaymentMethodViewModel;
    SavedCreditCards: Array<IPaymentMethodViewModel>;
    IsSavedCreditCardSelected: boolean;
    IsLoading: boolean;
    IsProviderLoading: boolean;
    ActivePaymentViewModel: IActivePaymentViewModel;
}
