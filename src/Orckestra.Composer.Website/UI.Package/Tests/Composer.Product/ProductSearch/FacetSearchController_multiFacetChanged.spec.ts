import type { IComposerConfiguration } from '../../../Typescript/IComposerConfiguration';
import type { IComposerContext } from '../../../Typescript/IComposerContext';
import type { IControllerActionContext } from '../../../Typescript/Mvc/IControllerActionContext';
import type { IEventHub } from '../../../Typescript/Events/IEventHub';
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

    describe('WHEN calling the FacetSearchController.multiFacetChanged method', () => {
        beforeEach((done) => {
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

            eventHub.subscribe('multiFacetChanged', () => {
                spy();
                done();
            });

            controller.multiFacetChanged('', '');
        });

        it('SHOULD publish the multiFacetChanged event.', () => {
            expect(spy.called).toBe(true);
        });
    });
})();
