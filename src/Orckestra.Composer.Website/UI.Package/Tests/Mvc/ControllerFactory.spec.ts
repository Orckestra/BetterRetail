import type { IComposerConfiguration } from '../../Typescript/IComposerConfiguration';
import type { IComposerContext } from '../../Typescript/IComposerContext';
import type { IController } from '../../Typescript/Mvc/IController';
import { ControllerFactory } from '../../Typescript/Mvc/ControllerFactory';
import { ControllerRegistry } from '../../Typescript/Mvc/ControllerRegistry';
import { EventHub } from '../../Typescript/Events/EventHub';
import { MockController } from '../Mocks/MockController';
import { MockControllerContext } from '../Mocks/MockControllerContext';

(() => {
    'use strict';

    // TODO: Move this in to it's own file once the composer.mocks.js is built.

    var composerContext: IComposerContext = {
        language: 'en-CA'
    };
    var composerConfiguration: IComposerConfiguration = {
        controllers: []
    };
    // Visit http://jasmine.github.io for more information on unit testing with Jasmine.
    // For more info on the Karma test runner, visit http://karma-runner.github.io

    describe('When the controller factory creates a controller', () => {
        var controllerRegistry: ControllerRegistry,
            controller: IController,
            controllerName: string;

        beforeEach(() => {
            controllerName = 'mock';
            controllerRegistry = new ControllerRegistry();
            controllerRegistry.register(controllerName, MockController);
            controller = ControllerFactory
                .createController({
                    controllerName: controllerName,
                    context: MockControllerContext,
                    eventHub: EventHub.instance(),
                    composerContext: composerContext,
                    composerConfiguration: composerConfiguration
                });
        });

        afterEach(() => {
            controllerRegistry.unregister(controllerName);
        });

        it('should not be null', () => {
            expect(controller).not.toBeNull();
        });

        it('should not be undefined', () => {
            expect(controller).not.toBeUndefined();
        });
    });
})();
