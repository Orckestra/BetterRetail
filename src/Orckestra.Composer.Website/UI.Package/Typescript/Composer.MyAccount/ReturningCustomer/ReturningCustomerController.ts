import type { ICacheProvider } from '../../Cache/ICacheProvider';
import type { IControllerActionContext } from '../../Mvc/IControllerActionContext';
import type { IMembershipService } from '../Common/IMembershipService';
import type { ISerializeObjectJqueryPlugin } from '../../JQueryPlugins/ISerializeObjectJqueryPlugin';
import { CacheProvider } from '../../Cache/CacheProvider';
import { Controller } from '../../Mvc/Controller';
import { EventScheduler } from '../../Events/EventScheduler';
import { MembershipRepository } from '../../Repositories/MembershipRepository';
import { MembershipService } from '../Common/MembershipService';
import { MyAccountEvents } from '../Common/MyAccountEvents';
import { MyAccountStatus } from '../Common/MyAccountStatus';

/**
 * Controller for the Coupons section.
 */
export class ReturningCustomerController extends Controller {

    protected membershipService: IMembershipService = new MembershipService(new MembershipRepository());
    protected cacheProvider: ICacheProvider = CacheProvider.instance();
    protected busyHandler;

    public initialize() {

        super.initialize();
        this.registerSubscriptions();
    }

    protected registerSubscriptions() {

       this.registerFormsForValidation(this.context.container.find('form'));

       var scheduler = EventScheduler.instance(MyAccountEvents[MyAccountEvents.LoggedIn]);
        scheduler.setPostEventCallback((data: any) => this.onLoggedIn(data));
    }

    private onLoggedIn(data: any): Promise<any> {

        var promise: Promise<any> = Promise.resolve().then(() => {
            if (data.ReturnUrl) {
                window.location.replace(decodeURIComponent(data.ReturnUrl));
            } else {
                this.render('ReturningCustomer', data);

                this.registerFormsForValidation(this.context.container.find('form'), {
                    serverValidationContainer: '[data-templateid="ReturningCustomerFormsServerValidations"]'
                });
            }
        });

        return promise;
    }

    /**
     * Event triggered when submitting the login form.
     * @param {IControllerActionContext} actionContext - Event context.
     */
    public login(actionContext: IControllerActionContext) {

        actionContext.event.preventDefault();
        if(this.busyHandler && this.busyHandler.isLoading())  {return;}
        this.busyHandler = this.asyncBusy();

        this.loginImpl(actionContext)
            .then(result => this.onLoginFulfilled(result))
            .catch(reason => this.onLoginRejected(reason));
    }

    protected loginImpl(actionContext: IControllerActionContext): Promise<any> {

        var formData: any = (<ISerializeObjectJqueryPlugin>actionContext.elementContext).serializeObject();
        var href: string = window.location.href;
        var returnUrlKey: string = 'ReturnUrl=';
        var returnUrl: string = href.indexOf(returnUrlKey) > -1 ? href.substring(href.indexOf(returnUrlKey) + returnUrlKey.length) : '';

        return this.membershipService.login(formData, returnUrl);
    }

    private onLoginFulfilled(result: any) {

        if (result.Status === MyAccountStatus[MyAccountStatus.Success]) {
            this.eventHub.publish(MyAccountEvents[MyAccountEvents.LoggedIn], { data: result });
            this.cacheProvider.defaultCache.set('customerId', null);
        } else {
            this.renderFailedForm(result.Status);
            this.busyHandler.done();
        }
    }

    private onLoginRejected(reason: any) {
        let errorCode = MyAccountStatus[MyAccountStatus.AjaxFailed];

        if (reason && reason.Errors && reason.Errors[0] && reason.Errors[0].ErrorCode) {
            errorCode = reason.Errors[0].ErrorCode;
        }
        this.renderFailedForm(errorCode, reason.Errors[0].Bag);
        this.busyHandler.done();
    }

    /**
     * Render the template for message failures
     * Register Format validation to hide those server message on client interaction
     * Reset potentially unsafe fields
     */
    private renderFailedForm(status: string, errorBag : any = {}) {

        this.render('ReturningCustomerFormsServerValidations', { Status: status,  Bag: errorBag });

        this.context.container.find('input[type="password"]').val('');

        this.registerFormsForValidation(this.context.container.find('form'), {
            serverValidationContainer: '[data-templateid="ReturningCustomerFormsServerValidations"]'
        });
    }
}
