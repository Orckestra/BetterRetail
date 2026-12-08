import type { IComposerConfiguration } from '../../../Typescript/IComposerConfiguration';
import type { IComposerContext } from '../../../Typescript/IComposerContext';
import type { IControllerActionContext } from '../../../Typescript/Mvc/IControllerActionContext';
import type { IEventHub } from '../../../Typescript/Events/IEventHub';
import type { IEventInformation } from '../../../Typescript/Events/IEventInformation';
import { EventHub } from '../../../Typescript/Events/EventHub';
import { MockControllerContext } from '../../Mocks/MockControllerContext';
import { MockJqueryEventObject } from '../../Mocks/MockJqueryEventObject';
import { SortBySearchController } from '../../../Typescript/Composer.Product/ProductSearch/SortBySearchController';

(() => {
    'use strict';

    var composerContext: IComposerContext = {
        language: 'en-CA'
    };
    var composerConfiguration: IComposerConfiguration = {
        controllers: []
    };
    // Visit http://jasmine.github.io for more information on unit testing with Jasmine.
    // For more info on the Karma test runner, visit http://karma-runner.github.io
    var controller: SortBySearchController,
        eventHub: IEventHub,
        spy: SinonSpy,
        controllerActionContext: IControllerActionContext;

    describe('WHEN calling the SortBySearchController.sortingChanged method', () => {
        beforeEach(() => {
            spy = sinon.spy();
            eventHub = EventHub.instance();
            controller = new SortBySearchController(
                MockControllerContext,
                eventHub,
                composerContext,
                composerConfiguration);
            controllerActionContext = {
                elementContext: $(''),
                event: MockJqueryEventObject
            };
        });

        it('SHOULD publish the sortingChanged event.', () => {
            eventHub.subscribe('sortingChanged', (eventInformation: IEventInformation) => {
                spy();
            });

            controller.sortingChanged(controllerActionContext);
            expect(spy.called).toBe(true);
        });
    });
})();
