import type { ICache } from './ICache';

export interface ICacheProvider {

    defaultCache: ICache;
    sessionCache: ICache;

    localStorage: Storage;
    sessionStorage: Storage;
}
