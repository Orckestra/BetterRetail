import type { IController } from './IController';
import type { ICreateControllerOptions } from './ICreateControllerOptions';
import { ControllerRegistry } from './ControllerRegistry';

/**
* Factory for creating controllers.
*/
export class ControllerFactory {
    private static _controllerRegistry = new ControllerRegistry();

    /**
    * Creates and returns an instance of a controller.
    */
    static createController(options: ICreateControllerOptions) : IController {

        var controllerConstructor =
            ControllerFactory._controllerRegistry.retrieveController(options.controllerName);

        return new controllerConstructor(
            options.context,
            options.eventHub,
            options.composerContext,
            options.composerConfiguration);
    }
}
