import { WishListController } from '../WishList/WishListController';

export class SharedWishListController extends WishListController {

    public initialize() {

        super.initialize();
    }

    protected getListNameForAnalytics(): string {
        return 'Shared Wish List';
    }

}
