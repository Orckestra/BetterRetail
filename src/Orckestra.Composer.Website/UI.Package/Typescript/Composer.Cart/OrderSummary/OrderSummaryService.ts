import type { ICartService } from '../CartSummary/ICartService';
import type { IEventHub } from '../../Events/IEventHub';
import { CartEvents } from '../CartSummary/CartEvents';

export class OrderSummaryService {

    private cartService: ICartService;
    private eventHub: IEventHub;

    constructor(cartService: ICartService, eventHub: IEventHub) {

        if (!cartService) {
            throw new Error('Error: cartService is required');
        }
        if (!eventHub) {
            throw new Error('Error: eventHub is required');
        }

        this.cartService = cartService;
        this.eventHub = eventHub;
    }

    public setCheapestShippingMethodUsing(postalCode: string): Promise<void> {

        this.eventHub.publish(CartEvents.CartUpdating, { data: { PostalCode: postalCode } });

        return this.cartService.updateShippingMethodPostalCode(postalCode)
                   .then(() => this.cartService.setCheapestShippingMethod())
                   .then(() => this.cartService.getCart())
                   .then(cart => this.eventHub.publish(CartEvents.CartUpdated, { data: cart }))
                   .catch((reason: any) => {
                       console.error('Error while updating the shipping method using the postal code', reason);
                       throw reason;
                   });
    }

    public cleanCart(): Promise<void> {

        return this.cartService.clean();
    }
}
