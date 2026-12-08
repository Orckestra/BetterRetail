import type { ICartService } from '../CartSummary/ICartService';
import type { IEventInformation } from '../../Events/IEventInformation';
import { CartService } from '../CartSummary/CartService';
import { Controller } from '../../Mvc/Controller';
import { EventScheduler } from '../../Events/EventScheduler';
import { MyAccountEvents } from '../../Composer.MyAccount/Common/MyAccountEvents';

export class MiniCartController extends Controller {

    private cartService: ICartService = CartService.getInstance();

    public initialize() {

        super.initialize();

        this.initializeMiniCartQuantity();
        this.registerSubscriptions();
    }

    private initializeMiniCartQuantity(): void {

        this.cartService.getCart()
            .then(cart => {

                if (!_.isEmpty(cart)) {
                    this.renderCart(cart);
                }
            });
    }

    protected registerSubscriptions(): void {

        var loggedInScheduler = EventScheduler.instance(MyAccountEvents[MyAccountEvents.LoggedIn]);
        var loggedOutScheduler = EventScheduler.instance(MyAccountEvents[MyAccountEvents.LoggedOut]);

        this.eventHub.subscribe('cartUpdated', (e: IEventInformation) => this.onCartUpdated(e));
        this.eventHub.subscribe(MyAccountEvents.EditOrderStarted, (e: IEventInformation) => this.onEditOrderStarted(e));

        loggedOutScheduler.subscribe((e: IEventInformation) => this.onRefreshUser(e));
        loggedInScheduler.subscribe((e: IEventInformation) => this.onRefreshUser(e));
    }

    protected onEditOrderStarted(e: IEventInformation): void {
        this.cartService.invalidateCache()
            .then(() => window.location = e.data.redirectUrl);
    }

    protected onCartUpdated(e: IEventInformation): void {

        var cart = e.data;
        this.renderCart(cart);
    }

    protected onRefreshUser(e: IEventInformation): Promise<any> {

        return this.cartService.invalidateCache();
    }

    protected renderCart(cart: any): void {

        var viewModel: any = (_.isEmpty(cart) || cart.TotalQuantity === 0) ? {} : cart;
        this.render('MinicartQuantity', viewModel);
    }

    protected onError(reason: any): void {
        console.error('An error occured while rendering the cart with the MiniCartController.', reason);
    }
}
