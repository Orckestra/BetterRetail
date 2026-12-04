import type { IGetOrderDetailsUrlRequest } from './IGetOrderDetailsUrlRequest';
import type { IGuestOrderDetailsViewModel } from './IGuestOrderDetailsViewModel';

export interface IFindOrderService {
    getOrderDetailsUrl(req: IGetOrderDetailsUrlRequest): Promise<IGuestOrderDetailsViewModel>;

    addOrderToCurrentUser(orderNumber: string): Promise<any>;
}
