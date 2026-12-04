import type { IActivePaymentViewModel } from '../Payment/ViewModels/IActivePaymentViewModel';
import type { ICheckoutPaymentViewModel } from '../Payment/ViewModels/ICheckoutPaymentViewModel';
import type { IPaymentMethodViewModel } from '../Payment/ViewModels/IPaymentMethodViewModel';
import type { IPaymentViewModel } from '../Payment/ViewModels/IPaymentViewModel';

export interface IPaymentService {

    /**
     * Return a list of saved payment methods for a specified array of payment provider names
     * @param  {providers: Array<string>}       Array of provider names.
     * @return {Array<IPaymentMethodViewModel>} Instance of the provider.
     */
    getPaymentMethods(providers: Array<string>) : Promise<IPaymentViewModel>;

    /**
     * Return the active payment for the active cart
     * @return {IActivePaymentViewModel} Active payment for the active cart.
     */
    getActivePayment() : Promise<IActivePaymentViewModel>;

    removePaymentMethod(paymentMethodId: string, paymentProviderName: string): Promise<void>;

    setPaymentMethod(request : any) : Promise<IPaymentViewModel>;

    /**
     * Return a list of acceptable payment providers and methods details with labels
     * @return {ICheckoutPaymentViewModel} payment details
     */
    getCheckoutPayment() : Promise<ICheckoutPaymentViewModel>;

    updatePaymentMethod(request : any) : Promise<IActivePaymentViewModel>;
}
