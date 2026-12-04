import type { IControllerActionContext } from '../../Mvc/IControllerActionContext';
import type { ISerializeObjectJqueryPlugin } from '../../JQueryPlugins/ISerializeObjectJqueryPlugin';
import { ReturningCustomerController } from '../../Composer.MyAccount/ReturningCustomer/ReturningCustomerController';

export class RecurringOrderSignInFormController extends ReturningCustomerController {

    protected returnUrl: string;
    public initialize() {
        super.initialize();

        this.returnUrl = this.context.container.data('product-url');
    }

    protected loginImpl(actionContext: IControllerActionContext): Promise<any> {
        let formData: any = (<ISerializeObjectJqueryPlugin>actionContext.elementContext).serializeObject();

        return this.membershipService.login(formData, this.returnUrl);
    }
}
