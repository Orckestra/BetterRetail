import type { IComposerContext } from '../Typescript/IComposerContext';
import { ComposerContext } from '../Typescript/ComposerContext';

// TODO: Move this in to it's own file once the composer.mocks.js is built.

// Init websiteId
$('html').data('website', '66cdae67-43e5-4b40-badb-69476f8ec94f');

(() => {
    // Visit http://jasmine.github.io for more information on unit testing with Jasmine.
    // For more info on the Karma test runner, visit http://karma-runner.github.io

    describe('ComposerContext.spect.ts', () => {
        describe('When instantiating the ComposerContext the language property', () => {
            var composerContext: IComposerContext;

            beforeEach(() => {
                document.getElementsByTagName('html')[0].setAttribute('lang', 'en-CA');
                composerContext = new ComposerContext();
            });

            it('SHOULD return the current locale', () => {
                var expected = 'en-CA';

                expect(composerContext.language).toBe(expected);
            });
        });
    });
})();
