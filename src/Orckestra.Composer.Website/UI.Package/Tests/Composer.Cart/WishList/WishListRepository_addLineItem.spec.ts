import type { IWishListRepository } from '../../../Typescript/Composer.Cart/WishList/IWishListRepository';
import { WishListRepository } from '../../../Typescript/Composer.Cart/WishList/WishListRepository';

(() => {

    describe('WHEN add Wish List item', () => {

        var cut: IWishListRepository;

        beforeEach(() => {
            cut = new WishListRepository();
        });

        it('SHOULD throw an error when the productId is undefined', () => {
            expect(() => cut.addLineItem(undefined, 'variantId', 1)).toThrowError(Error);
        });

        it('SHOULD throw an error when the productId is empty', () => {
            expect(() => cut.addLineItem('', 'variantId', 1)).toThrowError(Error);
        });

        it('SHOULD throw an error when the quantity is 0', () => {
            expect(() => cut.addLineItem('productId', 'variantId', 0)).toThrowError(Error);
        });

        it('SHOULD throw an error when the quantity is less than 0', () => {
            expect(() => cut.addLineItem('productId', 'variantId', -1)).toThrowError(Error);
        });

    });
})();
