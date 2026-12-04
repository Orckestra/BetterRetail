import { WishListController } from './WishListController';

export class MyWishListController extends WishListController {
    protected VueWishList: Vue;

    public initialize() {

        super.initialize();
    }

    protected getListNameForAnalytics(): string {
        return 'My Wish List';
    }
}
