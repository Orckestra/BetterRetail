import type { ICacheProvider } from '../../../Cache/ICacheProvider';
import type { ICartService } from '../../CartSummary/ICartService';
import type { ICompleteCheckoutResult } from '../../../Repositories/ICartRepository';
import type { IEventHub } from '../../../Events/IEventHub';
import type { IGetOrderParameters } from '../Parameters/IGetOrderParameters';
import type { IOrderRepository } from '../../../Repositories/IOrderRepository';
import { CacheProvider } from '../../../Cache/CacheProvider';
import { CartEvents } from '../../CartSummary/CartEvents';
import { CartService } from '../../CartSummary/CartService';
import { ErrorHandler } from '../../../ErrorHandling/ErrorHandler';
import { EventHub } from '../../../Events/EventHub';
import { MyAccountEvents } from '../../../Composer.MyAccount/Common/MyAccountEvents';
import { OrderRepository } from '../../../Repositories/OrderRepository';

export class OrderService {
    protected eventHub: IEventHub = EventHub.instance();
    protected orderRepository: IOrderRepository = new OrderRepository;
    protected cartService: ICartService = CartService.getInstance();
    private cacheProvider: ICacheProvider = CacheProvider.instance();;
    private orderCacheKey = 'orderCacheKey';
    private orderConfirmationCacheKey = 'orderConfirmationCacheKey';

    public editOrder(orderNumber: string) {
        return this.orderRepository.editOrder(orderNumber)
            .then(result => {
                if (result.CartUrl) {
                    let data = { redirectUrl: result.CartUrl };
                    this.eventHub.publish(MyAccountEvents.EditOrderStarted, { data: data });
                }
            })
            .catch(() => {
                ErrorHandler.instance().outputErrorFromCode('EditingOrderFailed');
            });
    }

    public saveEditOrder(orderNumber: string) {
        return this.orderRepository.saveEditOrder(orderNumber).then((result: ICompleteCheckoutResult) => {

            result.IsUpdatedOrder = true;
            this.cacheProvider.defaultCache.set(this.orderCacheKey, result);
            this.cacheProvider.defaultCache.set(this.orderConfirmationCacheKey, result);

            this.eventHub.publish(MyAccountEvents.EditOrderFinished, { data: { orderNumber } });

            this.cartService.invalidateCache();
            this.cartService.getFreshCart(true);

            if (result.NextStepUrl) {
                window.location.href = result.NextStepUrl;
            }

        }).catch(reason => ErrorHandler.instance().outputErrorFromCode('UpdatingOrderFailed'));
    }

    public cancelOrder(orderNumber: string) {
        return this.orderRepository.cancelOrder(orderNumber).then(result => this.eventHub.publish(MyAccountEvents.OrderCanceled, { data: { orderNumber } }))
        .catch(reason => ErrorHandler.instance().outputErrorFromCode('CancelOrderFailed'));
    }

    public cancelEditOrder(orderNumber: string) {
        return this.orderRepository.cancelEditOrder(orderNumber).then(result => {
            this.cartService.invalidateCache();
            this.eventHub.publish(MyAccountEvents.EditOrderCanceled, { data: { orderNumber } });
            return this.cartService.getFreshCart(true);
        })
            .then(cart => this.eventHub.publish(CartEvents.CartUpdated, { data: cart }))
            .catch(reason => console.log(reason));
    }

    public getPastOrders(options: IGetOrderParameters = { page: 1 }) {
        return this.orderRepository.getPastOrders(options);
    }

    public getCurrentOrders(options: IGetOrderParameters = { page: 1 }) {
        return this.orderRepository.getCurrentOrders(options);
    }
}
