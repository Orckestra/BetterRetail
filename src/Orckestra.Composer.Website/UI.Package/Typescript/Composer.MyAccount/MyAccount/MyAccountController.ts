import type { IControllerActionContext } from '../../Mvc/IControllerActionContext';
import type { ISerializeObjectJqueryPlugin } from '../../JQueryPlugins/ISerializeObjectJqueryPlugin';
import { Controller } from '../../Mvc/Controller';

export class MyAccountController extends Controller {

    public initialize() {
        super.initialize();
    }

    protected getFormData(actionContext: IControllerActionContext): any {

        return (<ISerializeObjectJqueryPlugin>actionContext.elementContext).serializeObject();
    }

    protected renderFormErrorMessages(reason: any): void {

        this.render('FormErrorMessages', reason);
        this.context.container.find('input[type="password"]').val('');
        this.registerFormsForValidation(this.context.container.find('form'), {
            serverValidationContainer: '[data-templateid="FormErrorMessages"]'
        });
    }
}
