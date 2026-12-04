import type { IActivePaymentViewModel } from '../Payment/ViewModels/IActivePaymentViewModel';
import type { ICheckoutPaymentViewModel } from '../Payment/ViewModels/ICheckoutPaymentViewModel';
import type { IEventHub } from '../../Events/IEventHub';
import type { IPaymentMethodViewModel } from '../Payment/ViewModels/IPaymentMethodViewModel';
import type { IPaymentRepository } from '../Payment/IPaymentRepository';
import type { IPaymentService } from './IPaymentService';
import type { IPaymentViewModel } from '../Payment/ViewModels/IPaymentViewModel';

export class PaymentService implements IPaymentService {
    private eventHub: IEventHub;
    private paymentRepository: IPaymentRepository;

    constructor(eventHub: IEventHub, paymentRepository: IPaymentRepository) {
        this.eventHub = eventHub;
        this.paymentRepository = paymentRepository;
    }

    /**
     * Return a list of acceptable payment providers details with labels
     * @param  {providers: Array<string>}      Array of provider names.
     * @return {Array<IPaymentMethodViewModel} List of payment provider details
     */
    public getPaymentMethods(providers: Array<string>): Promise<IPaymentViewModel> {
        return this.paymentRepository.getPaymentMethods(providers);
    }

    /**
     * Return the active payment for the active cart
     * @return {IActivePaymentViewModel} Active payment for the active cart.
     */
    public getActivePayment(): Promise<IActivePaymentViewModel> {
        return this.paymentRepository.getActivePayment();
    }

    public removePaymentMethod(paymentMethodId: string, paymentProviderName: string): Promise<void> {
        return this.paymentRepository.removePaymentMethod(paymentMethodId, paymentProviderName);
    }

    public setPaymentMethod(request: any): Promise<IPaymentViewModel> {
        return this.paymentRepository.setPaymentMethod(request);
    }

    /**
     * Return a list of acceptable payment providers and methods details with labels
     * @return {ICheckoutPaymentViewModel} payment details
     */
    public getCheckoutPayment(): Promise<ICheckoutPaymentViewModel> {
        return this.paymentRepository.getCheckoutPayment();
    }

    public updatePaymentMethod(request: any): Promise<IActivePaymentViewModel> {
        return this.paymentRepository.updatePaymentMethod(request);
    }
}
