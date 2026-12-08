import { Controller } from '../../Mvc/Controller';
import { MyAccountEvents } from '../../Composer.MyAccount/Common/MyAccountEvents';
import { OrderService } from './Services/OrderService';
import { UIModal } from '../../UI/UIModal';

export class CurrentOrdersController extends Controller {
    protected orderService = new OrderService();
    protected VueCurrentOrderData: Vue;

    public initialize() {
        super.initialize();
        var cancelModalElementSelector = '#cancelOrderModal';
        let self: CurrentOrdersController = this;

        self.orderService.getCurrentOrders().then(data => {
            this.VueCurrentOrderData = new Vue({
                el: '#vueCurrentOrders',
                data: {
                    Orders: data ? data.Orders : null,
                    Pagination: data ? data.Pagination : null,
                    Page: 1,
                    Loading: false,
                    Modal: {
                        cancelOrderModal: null,
                    },
                    OrderNumber: null
                },
                mounted() {
                    this.Modal.cancelOrderModal = new UIModal(window, cancelModalElementSelector, this.cancelOrder, this);

                    self.eventHub.subscribe(MyAccountEvents.EditOrderCanceled, () => this.getOrders(this.Page));
                    self.eventHub.subscribe(MyAccountEvents.OrderCanceled, () => this.reload());
                },
                methods: {
                    getOrders(page: any) {
                        this.Loading = true;
                        self.orderService.getCurrentOrders({ page })
                            .then(data => {
                                this.Orders = data.Orders;
                                this.Pagination = data.Pagination;
                                this.Page = page;
                            })
                            .catch(reason => console.log(reason))
                            .finally(() => this.Loading = false);
                    },
                    editOrder(orderNumber: string) {
                        if (this.Loading) {return;}
                        this.Loading = true;
                        self.eventHub.publish(MyAccountEvents.StartEditOrder, { data: orderNumber });
                        self.orderService.editOrder(orderNumber)
                            .finally(() => this.Loading = false);
                    },
                    cancelEditingOrder(orderNumber: string) {
                        if (this.Loading) {return;}
                        this.Loading = true;
                        self.orderService.cancelEditOrder(orderNumber)
                            .finally(() => this.Loading = false);
                    },
                    reload() {
                        window.location.reload();
                    },
                    cancelOrderConfirm(event: JQueryEventObject, orderNumber: string) {
                        this.OrderNumber = orderNumber;
                        this.Modal.cancelOrderModal.openModal(event);
                    },
                    cancelOrder() {
                        if (this.Loading) {return;}
                        this.Loading = true;
                        self.orderService.cancelOrder(this.OrderNumber).finally(() => this.Loading = false);
                    }
                }
            });
        });
    }
}
