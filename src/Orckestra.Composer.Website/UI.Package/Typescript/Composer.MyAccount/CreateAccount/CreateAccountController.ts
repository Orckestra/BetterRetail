import type { IControllerActionContext } from '../../Mvc/IControllerActionContext';
import type { IEventInformation } from '../../Events/IEventInformation';
import type { IMembershipService } from '../Common/IMembershipService';
import { MembershipRepository } from '../../Repositories/MembershipRepository';
import { MembershipService } from '../Common/MembershipService';
import { MyAccountController } from '../MyAccount/MyAccountController';
import { MyAccountEvents } from '../Common/MyAccountEvents';
import { MyAccountStatus } from '../Common/MyAccountStatus';
import { urlHelper } from '../../Utils/UrlHelper';

export class CreateAccountController extends MyAccountController {

    protected membershipService: IMembershipService = new MembershipService(new MembershipRepository());
    protected busyHandler;

    public initialize() {

        super.initialize();
        this.registerSubscriptions();
    }

    protected registerSubscriptions() {

        this.registerFormsForValidation(this.context.container.find('form'));
        this.eventHub.subscribe(MyAccountEvents[MyAccountEvents.AccountCreated], e => this.onAccountCreated(e));
    }

    private onAccountCreated(e: IEventInformation): void {

        var result = e.data;

        if (result.ReturnUrl) {
            window.location.replace(decodeURIComponent(result.ReturnUrl));
        } else {
            this.render('CreateAccount', result);
        }
    }

    public createAccount(actionContext: IControllerActionContext) {

        actionContext.event.preventDefault();

        if(this.busyHandler && this.busyHandler.isLoading())  {return;}

        this.busyHandler = this.asyncBusy({ elementContext: actionContext.elementContext });

        var formData: any = this.getFormData(actionContext);
        var returnUrlQueryString: string = 'ReturnUrl=';
        var returnUrl: string = '';

        if (window.location.href.indexOf(returnUrlQueryString) > -1) {
            returnUrl = urlHelper.getURLParameter(location.search, 'ReturnUrl');
        }
        this.membershipService.register(formData, returnUrl)
            .then(result => this.onRegisterFulfilled(result), reason => this.renderFormErrorMessages(reason))
            .finally(() => this.busyHandler.done());
    }

    private onRegisterFulfilled(result: any): void {

        this.eventHub.publish(MyAccountEvents[MyAccountEvents.AccountCreated], { data: result });
        if (result.Status === MyAccountStatus[MyAccountStatus.Success]) {
            this.eventHub.publish(MyAccountEvents[MyAccountEvents.LoggedIn], { data: result });
        }
    }
}
