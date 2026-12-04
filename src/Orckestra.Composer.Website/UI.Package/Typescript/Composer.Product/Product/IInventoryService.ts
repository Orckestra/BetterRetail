export interface IInventoryService {

    isAvailableToSell(sku: string): Promise<boolean>;
}
