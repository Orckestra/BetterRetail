import type { IEventInformation } from '../../../Events/IEventInformation';
import type { IHashTable } from '../../../Generics/Collections/IHashTable';
import type { ISearchCriteriaOptions } from '../ISearchCriteriaOptions';

export interface ISearchService {
    initialize(options: ISearchCriteriaOptions);

    updateFacetRegistry(facetRegistry: IHashTable<string>): void;

    singleFacetsChanged(eventInformation: IEventInformation);

    multiFacetChanged(eventInformation: IEventInformation);

    clearFacets(eventInformation: IEventInformation);

    removeFacet(eventInformation: IEventInformation);

    getSelectedFacets(): IHashTable<string|string[]>;
}
