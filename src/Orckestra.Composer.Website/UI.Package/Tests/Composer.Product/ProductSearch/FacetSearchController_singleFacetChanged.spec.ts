import type { IComposerConfiguration } from '../../../Typescript/IComposerConfiguration';
import type { IComposerContext } from '../../../Typescript/IComposerContext';
import type { IControllerActionContext } from '../../../Typescript/Mvc/IControllerActionContext';
import type { IEventHub } from '../../../Typescript/Events/IEventHub';
import type { IEventInformation } from '../../../Typescript/Events/IEventInformation';
import { EventHub } from '../../../Typescript/Events/EventHub';
import { FacetSearchController } from '../../../Typescript/Composer.Product/ProductSearch/FacetSearchController';
import { MockControllerContext } from '../../Mocks/MockControllerContext';
import { MockJqueryEventObject } from '../../Mocks/MockJqueryEventObject';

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
    var controller: FacetSearchController,
        eventHub: IEventHub,
        spy: SinonSpy,
        controllerActionContext: IControllerActionContext;

    describe('WHEN calling the FacetSearchController.singleFacetChanged method', () => {
        beforeEach(() => {
            spy = sinon.spy();
            eventHub = EventHub.instance();
            controller = new FacetSearchController(
                MockControllerContext,
                eventHub,
                composerContext,
                composerConfiguration);
            controllerActionContext = {
                elementContext: $(''),
                event: MockJqueryEventObject
            };
        });

        it('SHOULD publish the singleFacetChanged event.', () => {
            eventHub.subscribe('singleFacetsChanged', (eventInformation: IEventInformation) => {
                spy();
            });

            controller.singleFacetChanged(controllerActionContext);
            expect(spy.called).toBe(true);
        });
    });
})();
