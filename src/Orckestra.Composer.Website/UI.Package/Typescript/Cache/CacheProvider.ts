import type { ICache } from './ICache';
import type { ICacheProvider } from './ICacheProvider';
import { BackingStorage } from '../Storage/BackingStorage';
import { StorageBasedCache } from './StorageBasedCache';
import { StorageFactory } from '../Storage/StorageFactory';
import { StorageType } from '../Storage/StorageType';

export class CacheProvider implements ICacheProvider {

    private static defaultCacheKey : string = 'oc-cache';
    private static sessionCacheKey : string = 'oc-cache-session';
    private static _instance: ICacheProvider = new CacheProvider();

    public window: Window = window;
    public defaultCache: ICache;
    public sessionCache: ICache;
    public localStorage: Storage;
    public sessionStorage: Storage;

    public static instance(): ICacheProvider {
        return CacheProvider._instance;
    }

    constructor() {
        if (CacheProvider._instance) {
            throw new Error('Error: Instantiation failed: Use CacheProvider.instance() instead of new.');
        }

        this.defaultCache = this.getDefaultCache();
        this.sessionCache = this.getSessionCache();

        this.localStorage = this.getLocalStorage();
        this.sessionStorage = this.getSessionStorage();

        CacheProvider._instance = this;
    }

    public getCache(cacheKey: string) {
        var backingStorage = this.getLocalStorage();
        return new StorageBasedCache(new BackingStorage(backingStorage), cacheKey);
    }

    public getDefaultCache(): ICache {
        return this.getCache(CacheProvider.defaultCacheKey);
    }

    public getSessionCache(): ICache {
        var backingStorage = this.getSessionStorage();
			return new StorageBasedCache(new BackingStorage(backingStorage), CacheProvider.sessionCacheKey);
    }

    private getLocalStorage(): Storage {
        return StorageFactory.create(StorageType.localStorage, window);
    }

    private getSessionStorage(): Storage {
        return StorageFactory.create(StorageType.sessionStorage, window);
    }
}
