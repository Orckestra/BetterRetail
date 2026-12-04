import type { IControllerActionContext } from '../../Mvc/IControllerActionContext';
import { Controller } from '../../Mvc/Controller';
import { UrlHelper } from './UrlHelper';

export class SortBySearchController extends Controller {

    public sortingChanged(actionContext: IControllerActionContext) {
        var anchorContext = actionContext.elementContext,
            dataSortingType = anchorContext.data('sorting'),
            dataUrl = anchorContext.data('url'),
            resolvePageType = UrlHelper.resolvePageType();

        actionContext.event.preventDefault();
        actionContext.event.stopPropagation();

        this.eventHub.publish('sortingChanged', {
            data: {
                sortingType: dataSortingType,
                pageType: resolvePageType,
                url: dataUrl
            }
        });
    }
}
