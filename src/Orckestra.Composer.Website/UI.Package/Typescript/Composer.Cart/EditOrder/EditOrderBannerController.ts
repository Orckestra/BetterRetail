import type { ICartService } from '../CartSummary/ICartService';
import { CartEvents } from '../CartSummary/CartEvents';
import { CartService } from '../CartSummary/CartService';
import { Controller } from '../../Mvc/Controller';
import { OrderService } from '../OrderHistory/Services/OrderService';

export class EditOrderBannerController extends Controller {
    protected cartService: ICartService = CartService.getInstance();
    protected orderService = new OrderService();
    protected VueEditOrderBanner: Vue;
    public initialize() {
        super.initialize();
        this.cartService.getCart()
            .then((currentCart) => this.initializeVueComponent(currentCart));
    }
    private initializeVueComponent(currentCart) {
        let self: EditOrderBannerController = this;
        this.VueEditOrderBanner = new Vue({
            el: '#vueEditOrderBanner',
            mounted() {
                self.eventHub.subscribe(CartEvents.CartUpdated, e => this.Cart = e.data);
            },
            data: {
                Cart: currentCart
            },
            computed: {
                IsDraftCart() { return this.Cart.CartType === 'OrderDraft'; },
                OrderNumberForOrderDraft() { return this.Cart.OrderSummary.OrderNumberForOrderDraft; }
            },
            methods: {
                cancelEditOrder() {
                    self.orderService.cancelEditOrder(this.OrderNumberForOrderDraft);
                }
            }
        });
    }
}
