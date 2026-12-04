import type { IInventoryService } from './IInventoryService';
import { ComposerClient } from '../../Mvc/ComposerClient';

export class InventoryService implements IInventoryService {

    private _memoizeIsAvailableToSell: Function;

    public isAvailableToSell(sku: string): Promise<boolean> {

        if (!sku) {
            throw new Error('The sku is required');
        }

        if (!this._memoizeIsAvailableToSell) {

            this._memoizeIsAvailableToSell = _.memoize(arg => this.isAvailableToSellImpl(arg));
        }

        return this._memoizeIsAvailableToSell(sku);
    }

    private isAvailableToSellImpl(sku: string): Promise<boolean> {

        var data = { skus: [sku] };

        return ComposerClient.post('/api/inventory/findInventoryItems', data)
                             .then(availableSkus => _.includes(availableSkus, sku));
    }
}
