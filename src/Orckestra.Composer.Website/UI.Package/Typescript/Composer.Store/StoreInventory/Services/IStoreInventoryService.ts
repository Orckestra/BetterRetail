import type { GetStoresInventoryParam } from './GetStoresInventoryParam';

export interface IStoreInventoryService {
    getStoresInventory(param: GetStoresInventoryParam): Promise<any>;

    getDefaultAddress(): Promise<any>;

    getSkuSelection(productId: string): Promise<any>;
}
