import type { GetStoresInventoryParam } from './GetStoresInventoryParam';
import type { IStoreInventoryService } from './IStoreInventoryService';
import { ComposerClient } from '../../../Mvc/ComposerClient';

export class StoreInventoryService implements IStoreInventoryService {

    public getStoresInventory(param: GetStoresInventoryParam): Promise<any> {
        return ComposerClient.post('/api/storeinventory/storesinventory', param);
    }

    public getDefaultAddress(): Promise<any> {
        return ComposerClient.get('/api/customer/getdefaultaddress');
    }

    public getSkuSelection(productId: string): Promise<any> {
        var data = {
            ProductId: productId
        };
        return ComposerClient.post('/api/product/variantSelection', data);
    }
}
