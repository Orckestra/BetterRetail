import type { IEventHub } from '../../Events/IEventHub';
import type { IFindOrderService } from './IFindOrderService';
import type { IGetOrderDetailsUrlRequest } from './IGetOrderDetailsUrlRequest';
import type { IGuestOrderDetailsViewModel } from './IGuestOrderDetailsViewModel';
import { ComposerClient } from '../../Mvc/ComposerClient';

export class FindOrderService implements IFindOrderService {
    private eventHub: IEventHub;

    public constructor(eventHub: IEventHub) {
        this.eventHub = eventHub;
    }

    public getOrderDetailsUrl(req: IGetOrderDetailsUrlRequest): Promise<IGuestOrderDetailsViewModel> {
        var promise = ComposerClient.post('/api/order/url', req)
            .then((vm: IGuestOrderDetailsViewModel) => {
                this.eventHub.publish('orderDetailsUrlUpdated', {
                    data: vm
                });

                return vm;
            });

        return promise;
    }

    public addOrderToCurrentUser(orderNumber: string): Promise<any> {
        return ComposerClient.post(`/api/order/attach-customer/${orderNumber}`, {});
    }
}
