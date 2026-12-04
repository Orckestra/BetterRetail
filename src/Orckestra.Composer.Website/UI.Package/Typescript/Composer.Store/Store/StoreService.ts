import type { IStoreService } from './IStoreService';
import { ComposerClient } from '../../Mvc/ComposerClient';

export class StoreService implements IStoreService {
    private static _instance: StoreService = new StoreService();

    public static instance(): StoreService {
        return StoreService._instance;
    }

    public getStores() {
        return ComposerClient.get('/api/store/stores');
    }
}
