import type { IHashTable } from '../../Generics/Collections/IHashTable';

export interface ISearchCriteriaOptions {
    facetRegistry: IHashTable<string>;
    correctedSearchTerm?: string;
    categoryId?: string;
    queryName?: string;
    queryType?: string;
}
