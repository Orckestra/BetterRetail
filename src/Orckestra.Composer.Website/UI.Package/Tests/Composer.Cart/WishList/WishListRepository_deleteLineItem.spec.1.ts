import type { IWishListRepository } from '../../../Typescript/Composer.Cart/WishList/IWishListRepository';
import { WishListRepository } from '../../../Typescript/Composer.Cart/WishList/WishListRepository';

(() => {

    describe('WHEN delete Wish List item', () => {

        var cut: IWishListRepository;

        beforeEach(() => {
            cut = new WishListRepository();
        });

        it('SHOULD throw an error when the lineItemId is undefined', () => {
            expect(() => cut.deleteLineItem(undefined)).toThrowError(Error);
        });

        it('SHOULD throw an error when the lineItemId is empty', () => {
            expect(() => cut.deleteLineItem('')).toThrowError(Error);
        });
    });
})();
