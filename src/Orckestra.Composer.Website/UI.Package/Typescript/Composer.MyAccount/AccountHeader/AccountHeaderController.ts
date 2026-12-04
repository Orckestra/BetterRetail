import type { IControllerActionContext } from '../../Mvc/IControllerActionContext';
import type { IMembershipService } from '../Common/IMembershipService';
import { Controller } from '../../Mvc/Controller';
import { EventScheduler } from '../../Events/EventScheduler';
import { MembershipRepository } from '../../Repositories/MembershipRepository';
import { MembershipService } from '../Common/MembershipService';
import { MyAccountEvents } from '../Common/MyAccountEvents';

export class AccountHeaderController extends Controller {

    protected membershipService: IMembershipService = new MembershipService(new MembershipRepository());

    public initialize() {

        super.initialize();
        this.registerSubscriptions();
    }

    protected registerSubscriptions() {

        var scheduler = EventScheduler.instance(MyAccountEvents[MyAccountEvents.LoggedOut]);
        scheduler.setPostEventCallback((data: any) => this.onLoggedOut(data));
    }

    private onLoggedOut(data: any): Promise<any> {
        var promise: Promise<any> = Promise.resolve().then(() => {
            var newLocation = decodeURIComponent(data.ReturnUrl) || window.location.href;
            window.location.replace(newLocation);
        });

        return promise;
    }

    public fullLogout(actionContext: IControllerActionContext) {

        var returnUrlQueryString: string = 'ReturnUrl=';
        var returnUrl: string = '';

        actionContext.event.preventDefault();

        if (window.location.href.indexOf(returnUrlQueryString) > -1) {
            returnUrl = window.location.href.substring(window.location.href.indexOf(returnUrlQueryString)
                + returnUrlQueryString.length);
        }

        var busy = this.asyncBusy({elementContext: actionContext.elementContext});

        this.membershipService.logout(returnUrl, false)
            .then(result => this.eventHub.publish(MyAccountEvents[MyAccountEvents.LoggedOut], { data: result }))
            .finally(() => busy.done());
    }
}
