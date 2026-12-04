import type { ICheckoutPaymentViewModel } from './Payment/ViewModels/ICheckoutPaymentViewModel';

export interface ISingleCheckoutContext {
    IsAuthenticated: boolean;
    UseEmailAsUsername: boolean;
    Cart: any;
    Regions: any;
    ShippingMethodTypes: any;
    Payment: ICheckoutPaymentViewModel;
}
