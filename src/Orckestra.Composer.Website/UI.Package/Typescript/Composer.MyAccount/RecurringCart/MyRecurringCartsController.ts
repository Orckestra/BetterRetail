import type { IRecurringOrderService } from '../../Composer.Cart/RecurringOrder/Services/IRecurringOrderService';
import { RecurringCartsController } from './RecurringCartsController';
import { RecurringOrderRepository } from '../../Composer.Cart/RecurringOrder/Repositories/RecurringOrderRepository';
import { RecurringOrderService } from '../../Composer.Cart/RecurringOrder/Services/RecurringOrderService';

export class MyRecurringCartsController extends RecurringCartsController {
    protected recurringOrderService: IRecurringOrderService = new RecurringOrderService(new RecurringOrderRepository(), this.eventHub);

    public initialize() {
        super.initialize();

        this.getUpcomingOrders();
    }

    public getUpcomingOrders() {
        var busyHandle = this.asyncBusy();

        this.recurringOrderService.getRecurringOrderCartsByUser()
            .then((viewModel) => {

                if (!_.isEmpty(viewModel)) {
                    this.render('MyRecurringCarts', viewModel);
                }

                busyHandle.done();
            },
                (reason) => {
                    console.error(reason);
                    busyHandle.done();
                });
    }
}
