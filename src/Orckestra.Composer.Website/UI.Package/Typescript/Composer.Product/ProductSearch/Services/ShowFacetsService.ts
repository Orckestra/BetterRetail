import type { ICachePolicy } from '../../../Cache/ICachePolicy';
import type { ICacheProvider } from '../../../Cache/ICacheProvider';
import type { IShowFacetsService } from './IShowFacetsService';
import { CacheProvider } from '../../../Cache/CacheProvider';
import { Utils } from '../../../Utils/Utils';

export class ShowFacetsService implements IShowFacetsService {
    private static _instance: ShowFacetsService = new ShowFacetsService();
    protected cacheShowFacetKey: string = `showfacet_${Utils.getWebsiteId()}`;
    protected cacheProvider: ICacheProvider = CacheProvider.instance();
    protected cachePolicy: ICachePolicy = { slidingExpiration: 300 }; // 5min

    public static instance(): ShowFacetsService {
        return ShowFacetsService._instance;
    }

    public setShowFacets(show: any): Promise<any>
    {
        return this.cacheProvider.sessionCache.set(this.cacheShowFacetKey, show);
    }

    public getShowFacets(): Promise<any>
    {
        return this.cacheProvider.sessionCache.get<any>(this.cacheShowFacetKey);
    }

    public clearShowFacets(): Promise<any>
    {
        return this.cacheProvider.sessionCache.clear(this.cacheShowFacetKey);
    }
}
