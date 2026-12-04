import type { ISearchRepository } from './ISearchRepository';
import { ComposerClient } from '../Mvc/ComposerClient';

export class SearchRepository implements ISearchRepository {

    public getFacets(QueryString): Promise<any> {
        return ComposerClient.post('/api/search/getfacets', { QueryString });
    }

    public getCategoryFacets(CategoryId, QueryString): Promise<any> {
        return ComposerClient.post('/api/search/getcategoryfacets', { QueryString, CategoryId });
    }

    public getQueryFacets(QueryName, QueryType, QueryString): Promise<any> {
        return ComposerClient.post('/api/searchquery/getqueryfacets', { QueryString, QueryName, QueryType });
    }

    public getSearchResults(QueryString, CategoryId): Promise<any> {
        return ComposerClient.post('/api/search/search', { QueryString, CategoryId });
    }

    public getQuerySearchResults(QueryString, QueryName, QueryType): Promise<any> {
        return ComposerClient.post('/api/searchquery/search', { QueryString, QueryName, QueryType });
    }

    public getContentSearchResults(QueryString, CurrentTabPathInfo, IsCurrentSiteOnly): Promise<any> {
        return ComposerClient.post('/api/contentsearch/search', { QueryString, CurrentTabPathInfo, IsCurrentSiteOnly });
    }
}
