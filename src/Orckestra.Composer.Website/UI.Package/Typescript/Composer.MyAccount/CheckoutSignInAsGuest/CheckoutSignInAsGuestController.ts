import type { IControllerActionContext } from '../../Mvc/IControllerActionContext';
import { AnalyticsPlugin } from '../../Composer.Analytics/Analytics/AnalyticsPlugin';
import { Controller } from '../../Mvc/Controller';

export class CheckoutSignInAsGuestController extends Controller {

    /** Records the checkout origin for analytics; the link then navigates to the checkout. */
    public onGuestCheckout(actionContext: IControllerActionContext): void {
        AnalyticsPlugin.setCheckoutOrigin('Guest Checkout');
    }
}
