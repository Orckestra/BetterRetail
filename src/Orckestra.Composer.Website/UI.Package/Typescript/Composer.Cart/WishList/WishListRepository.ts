import type { IWishListRepository } from './IWishListRepository';
import { ComposerClient } from '../../Mvc/ComposerClient';

export class WishListRepository implements IWishListRepository {

    public getWishList(): Promise<any> {

        return ComposerClient.get('/api/wishlist/getwishlist');

    }

    public getWishListSummary(): Promise<any> {

       return ComposerClient.get('/api/wishlist/getwishlistsummary');
    }

    public addLineItem(productId: string, variantId: string, quantity: number,
        recurringOrderFrequencyName?: string,
        recurringOrderProgramName?: string): Promise<void> {

        if (!productId) {
            throw new Error('The product id is required');
        }

        if (quantity <= 0) {
            throw new Error('The quantity must be greater than zero');
        }

        var data = {
            ProductId: productId,
            VariantId: variantId,
            Quantity: quantity,
            RecurringOrderFrequencyName: recurringOrderFrequencyName,
            RecurringOrderProgramName: recurringOrderProgramName
        };

        return ComposerClient.post('/api/wishlist/lineitem', data);
    }

    public deleteLineItem(lineItemId: string): Promise<void> {

        if (!lineItemId) {
            throw new Error('The line item id is required');
        }

        var data = {
            LineItemId: lineItemId
        };

        return ComposerClient.remove('/api/wishlist/lineitem', data);
    }

}
