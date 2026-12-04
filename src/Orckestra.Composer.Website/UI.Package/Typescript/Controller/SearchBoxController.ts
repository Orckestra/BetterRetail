import { Controller } from '../Mvc/Controller';

export class SearchBoxController extends Controller {
    public initialize() {
        super.initialize();
        this.registerFormsForValidation(this.context.container.find('form'));
    }
}
