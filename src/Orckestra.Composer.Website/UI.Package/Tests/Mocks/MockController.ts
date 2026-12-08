import { Controller } from '../../Typescript/Mvc/Controller';

export class MockController extends Controller {
    public initialize() {
        console.log('just a mock.');
    }

    public dispose() {
        console.log('just a mock.');
    }
}
