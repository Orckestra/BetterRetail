import type { IGetOrderParameters } from '../Composer.Cart/OrderHistory/Parameters/IGetOrderParameters';
import type { IOrderRepository } from './IOrderRepository';
import { ComposerClient } from '../Mvc/ComposerClient';

export class OrderRepository implements IOrderRepository {

    public editOrder(OrderNumber: string) {
        return ComposerClient.post('/api/order/edit-order', { OrderNumber });
    }

    public saveEditOrder(OrderNumber: string) {
        return ComposerClient.post('/api/order/save-edited-order', { OrderNumber });
    }

    public cancelEditOrder(OrderNumber: string) {
        return ComposerClient.post('/api/order/cancel-edit-order', { OrderNumber });
    }

    public getEditedOrder() {
        return ComposerClient.post('/api/order/get-edited-order', {});
    }

    public getPastOrders(options: IGetOrderParameters = { page: 1 }) {
        return ComposerClient.post('/api/order/past-orders', options);
    }

    public getCurrentOrders(options: IGetOrderParameters = { page: 1 }) {
        return ComposerClient.post('/api/order/current-orders', options);
    }

    public cancelOrder(OrderNumber: string) {
        return ComposerClient.post('/api/order/cancel-order',  OrderNumber );
    }
}
