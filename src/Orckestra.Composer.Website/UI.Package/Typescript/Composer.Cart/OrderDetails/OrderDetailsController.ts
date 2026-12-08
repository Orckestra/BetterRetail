import { Controller } from '../../Mvc/Controller';
import { MyAccountEvents } from '../../Composer.MyAccount/Common/MyAccountEvents';
import { OrderService } from '../OrderHistory/Services/OrderService';
import { UIModal } from '../../UI/UIModal';

export class OrderDetailsController extends Controller {
    protected orderService = new OrderService();
    protected VueOrderDetails: Vue;

    public initialize() {
        super.initialize();
        var cancelModalElementSelector = '#cancelOrderModal';

        let self = this;
        self.eventHub.subscribe(MyAccountEvents.EditOrderCanceled, () => window.location.reload());

        this.VueOrderDetails = new Vue({
            el: '#vueOrderDetails',
            data: {
                Loading: false,
                Modal: {
                    cancelOrderModal: null,
                },
                OrderNumber: null
            },
            mounted() {
                this.Modal.cancelOrderModal = new UIModal(window, cancelModalElementSelector, this.cancelOrder, this);
                self.eventHub.subscribe(MyAccountEvents.OrderCanceled, () => this.reload());
            },
            methods: {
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
                reload(){
                    window.location.reload();
                },
                cancelOrderConfirm(event: JQueryEventObject, orderNumber: string) {
                    this.OrderNumber = orderNumber;
                    this.Modal.cancelOrderModal.openModal(event);
                },
                cancelOrder() {
                    if (this.Loading) {return;}
                    this.Loading = true;
                    self.orderService.cancelOrder(this.OrderNumber)
                        .finally(() => this.Loading = false);
                }
            }
        });
    }
}
