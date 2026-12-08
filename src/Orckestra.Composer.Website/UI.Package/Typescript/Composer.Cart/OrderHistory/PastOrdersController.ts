import { Controller } from '../../Mvc/Controller';
import { OrderService } from './Services/OrderService';

export class PastOrdersController extends Controller {
    protected orderService = new OrderService();
    protected VuePastOrderData: Vue;

    public initialize() {
        super.initialize();

        let self: PastOrdersController = this;

        self.orderService.getPastOrders().then(data => {
            this.VuePastOrderData = new Vue({
                el: '#vuePastOrders',
                data: {
                    Orders: data ? data.Orders : null,
                    Pagination: data ? data.Pagination : null,
                    Loading: false
                },
                methods: {
                    getOrders(page: any) {
                        this.Loading = true;
                        self.orderService.getPastOrders({ page }).then(data => {
                            this.Orders = data.Orders;
                            this.Pagination = data.Pagination;
                        })
                            .catch(reason => console.log(reason))
                            .finally(() => this.Loading = false);
                    }
                }
            });
        });
    }
}
