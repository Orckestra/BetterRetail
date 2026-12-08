import { Controller } from '../../Typescript/Mvc/Controller';
import { MockController } from '../Mocks/MockController';

(() => {
    'use strict';

    // Visit http://jasmine.github.io for more information on unit testing with Jasmine.
    // For more info on the Karma test runner, visit http://karma-runner.github.io
    var dummyActionName = 'dummy',
        dummyActionDelegate = () => {
            console.log('dummy controller action');
        };

    describe('Controller_registerAction.spect.ts', () => {
        describe('When registering an action that does not exist on the controller', () => {
            it('SHOULD add the action to the controller', () => {
                Controller.registerAction(MockController, {
                    actionName: dummyActionName,
                    actionDelegate: dummyActionDelegate
                });

                expect(MockController.prototype.hasOwnProperty(dummyActionName)).toBe(true);
                expect(_.isFunction(MockController.prototype[dummyActionName])).toBe(true);
            });
        });

        describe('When registering an action that exists on the controller but is not set to overwrite', () => {
            it('SHOULD throw error', () => {
                expect(() => {
                    Controller.registerAction(MockController, {
                        actionName: dummyActionName,
                        actionDelegate: dummyActionDelegate
                    });

                    Controller.registerAction(MockController, {
                        actionName: dummyActionName,
                        actionDelegate: dummyActionDelegate
                    });
                }).toThrowError(Error);
            });
        });

        describe('When registering an action that exists on the controller and overwrite is set to true', () => {
            it('SHOULD not throw error', () => {
                expect(() => {
                    Controller.registerAction(MockController, {
                        actionName: dummyActionName,
                        actionDelegate: dummyActionDelegate,
                        overwrite: true
                    });

                    Controller.registerAction(MockController, {
                        actionName: dummyActionName,
                        actionDelegate: dummyActionDelegate,
                        overwrite: true
                    });
                }).not.toThrowError(Error);
            });
        });

        afterEach(() => {
            if (MockController.prototype[dummyActionName] !== void 0) {
                delete MockController.prototype[dummyActionName];
            }
        });
    });
})();
