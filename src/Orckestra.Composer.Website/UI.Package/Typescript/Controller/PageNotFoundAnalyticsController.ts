import { Controller } from '../Mvc/Controller';
import { urlHelper } from '../Utils/UrlHelper';

export class PageNotFoundAnalyticsController extends Controller {
    public initialize() {
        super.initialize();

        var pageUrl = decodeURIComponent(urlHelper.getURLParameter(window.location.href, 'errorpath'));

        if (!pageUrl || pageUrl === 'null') {
            pageUrl = window.location.href;
        }

        this.eventHub.publish('pageNotFound', { data: { PageUrl: pageUrl, ReferrerUrl: document.referrer } });

    }
}
