import type { IEventInformation } from '../../Events/IEventInformation';
import type { IWishListService } from '../../Composer.Cart/WishList/Services/IWishListService';
import { Controller } from '../../Mvc/Controller';
import { EventScheduler } from '../../Events/EventScheduler';
import { MyAccountEvents } from '../Common/MyAccountEvents';
import { ProductEvents } from '../../Composer.Product/ProductEvents';
import { WishListRepository } from '../../Composer.Cart/WishList/WishListRepository';
import { WishListService } from '../../Composer.Cart/WishList/Services/WishListService';

export class WishListInHeaderController extends Controller {

    private _wishListService: IWishListService = new WishListService(new WishListRepository(), this.eventHub);

    public initialize() {

        super.initialize();

        this.initializeWishListQuantity();
        this.registerSubscriptions();
    }

    private initializeWishListQuantity(): void {

        if (this.context.viewModel.IsAuthenticated === false) {
            this._wishListService.clearCache();
        }

        this._wishListService.getWishListSummary()
            .then(wishList => {

                if (!_.isEmpty(wishList)) {
                    this.renderWishList(wishList);
                }
            });
    }

    protected registerSubscriptions(): void {

        var loggedInScheduler = EventScheduler.instance(MyAccountEvents[MyAccountEvents.LoggedIn]);
        var loggedOutScheduler = EventScheduler.instance(MyAccountEvents[MyAccountEvents.LoggedOut]);

        this.eventHub.subscribe(ProductEvents.WishListUpdated, (e: IEventInformation) => this.onWishListUpdated(e));

        loggedOutScheduler.subscribe((e: IEventInformation) => this.onRefreshUser(e));
        loggedInScheduler.subscribe((e: IEventInformation) => this.onRefreshUser(e));
    }

    protected onWishListUpdated(e: IEventInformation): void {

        var wishList = e.data;
        this.renderWishList(wishList);
    }

    protected onRefreshUser(e: IEventInformation): Promise<any> {

        return this._wishListService.clearCache();
    }

    protected renderWishList(wishList: any): void {

        this.render('WishListQuantity', wishList);
    }

    protected onError(reason: any): void {
        console.error(`An error occured while rendering the wishList with the WishListInHeader.`, reason);
    }
}
