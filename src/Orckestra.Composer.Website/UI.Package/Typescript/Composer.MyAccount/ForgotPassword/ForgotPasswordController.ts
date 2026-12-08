import type { IControllerActionContext } from '../../Mvc/IControllerActionContext';
import type { IEventInformation } from '../../Events/IEventInformation';
import type { IMembershipService } from '../Common/IMembershipService';
import { MembershipRepository } from '../../Repositories/MembershipRepository';
import { MembershipService } from '../Common/MembershipService';
import { MyAccountController } from '../MyAccount/MyAccountController';
import { MyAccountEvents } from '../Common/MyAccountEvents';

export class ForgotPasswordController extends MyAccountController {

    protected membershipService: IMembershipService = new MembershipService(new MembershipRepository());
    protected busyHandler;

    public initialize() {

        super.initialize();
        this.registerSubscriptions();
    }

    protected registerSubscriptions() {

       this.registerFormsForValidation(this.context.container.find('form'));
       this.eventHub.subscribe(MyAccountEvents[MyAccountEvents.ForgotPasswordInstructionSent], e => this.onForgotPasswordInstructionSent(e));
    }

    private onForgotPasswordInstructionSent(e: IEventInformation) {

        var result = e.data;

        if (result.ReturnUrl) {
            window.location.replace(decodeURIComponent(result.ReturnUrl));
        } else {
            this.render('ForgotPassword', result);
        }
    }

    /**
     * Event triggered when submitting the forgot password form.
     * @param {IControllerActionContext} actionContext - Event context.
     */
    public forgotPassword(actionContext: IControllerActionContext): void {

        actionContext.event.preventDefault();
        if(this.busyHandler && this.busyHandler.isLoading())  {return;}
        this.busyHandler = this.asyncBusy({elementContext: actionContext.elementContext});

        var formData: any = this.getFormData(actionContext);

        this.membershipService.forgotPassword(formData)
            .then(result => this.onForgotPasswordFulfilled(result), reason => this.renderFormErrorMessages(reason))
            .finally(() => this.busyHandler.done());
    }

    private onForgotPasswordFulfilled(result: any): void {

        this.eventHub.publish(MyAccountEvents[MyAccountEvents.ForgotPasswordInstructionSent], { data: result });
    }
}
