import type { ICacheProvider } from './Cache/ICacheProvider';
import type { IComposerConfiguration } from './IComposerConfiguration';
import type { IComposerContext } from './IComposerContext';
import type { IController } from './Mvc/IController';
import type { IControllerConfiguration } from './Mvc/IControllerConfiguration';
import type { IControllerContext } from './Mvc/IControllerContext';
import type { IEventHub } from './Events/IEventHub';
import type { ILocalizationProvider } from './Mvc/Localization/ILocalizationProvider';
import type { PluginClass } from './Plugins/IPlugin';
import { CacheError } from './Cache/CacheError';
import { CacheProvider } from './Cache/CacheProvider';
import { CheckoutPaymentProviderFactory } from './Composer.SingleCheckout/Payment/CheckoutPaymentProviderFactory';
import { ComposerContext } from './ComposerContext';
import { ControllerFactory } from './Mvc/ControllerFactory';
import { ControllerRegistry } from './Mvc/ControllerRegistry';
import { CookieUtils } from './Utils/CookieUtils';
import { EventHub } from './Events/EventHub';
import { LocalizationProvider } from './Mvc/Localization/LocalizationProvider';
import { UnhandledRejectionLogger } from './Utils/UnhandledRejectionLogger';
import { getTemplates } from './Templating/ComposerTemplates';

/**
 * Initializes each plugin on its prototype. Plugins are never constructed.
 */
function loadPlugins(plugins: PluginClass[] = [], window: Window, document: HTMLDocument) {
    plugins.forEach(plugin => plugin.prototype.initialize(window, document));
}

function loadControllers(controllerRegistry: ControllerRegistry, controllers: IControllerConfiguration[]) {
    if (!_.isEmpty(controllers)) {
        controllers.forEach((controllerConfiguration) => {
            controllerRegistry.register(controllerConfiguration.name, controllerConfiguration.controller);
        });
    }
}

function raiseLanguageSwitchEventIfNeeded(cacheProvider: ICacheProvider, eventHub: IEventHub) {
    let cacheKey = 'languageSwitchEvent';
    return cacheProvider.defaultCache.get(cacheKey).then(function (value) {
        eventHub.publish('languageSwitched', null);
        cacheProvider.defaultCache.clear(cacheKey);
    }).catch(function (reason) {
        // NotFound is the normal case when no language switch happened
        if (reason !== CacheError.NotFound && reason !== CacheError.Expired) {
            throw reason;
        }
    });
}

function setTimezoneOffsetCookie(){
    var timezoneoffset = CookieUtils.getCookie('timeZoneOffset');
    if(!timezoneoffset){
        CookieUtils.setCookie('timeZoneOffset', new Date().getTimezoneOffset().toString());
    }
}

export var bootstrap = (window: Window, document: HTMLDocument, composerConfiguration: IComposerConfiguration) => {
    var controllerRegistry: ControllerRegistry = new ControllerRegistry(),
        controller: IController,
        eventHub: IEventHub = EventHub.instance(),
        cacheProvider: ICacheProvider = CacheProvider.instance(),
        localizationProvider: ILocalizationProvider = LocalizationProvider.instance(),
        composerContext: IComposerContext = new ComposerContext();

    UnhandledRejectionLogger.register(window);
    (composerConfiguration.paymentProviders || []).forEach(CheckoutPaymentProviderFactory.register);

    // TODO: Need a better solution that <any>.
    (<any>Handlebars).partials = getTemplates();
    (<any>Handlebars).localizationProvider = localizationProvider;

    localizationProvider.initialize(composerContext).catch(function() {
        console.log('Failed to initialize the localization provider');
    }).then(() => {
        var blades = $('[data-oc-controller]'),
            controllers: IController[] = [];

        loadPlugins(composerConfiguration.plugins, window, document);
        loadControllers(controllerRegistry, composerConfiguration.controllers);

        // Need a better query selector as this one is shit
        blades.each((index: number, item: HTMLElement) => {
            var bladeName: string = item.getAttribute('data-oc-controller'),
                context: IControllerContext;

            if (controllerRegistry.isRegistered(bladeName)) {
                context = {
                    container: $(item),
                    dataItemId: item.getAttribute('data-item-id'),
                    templateName: bladeName,
                    viewModel: JSON.parse(item.getAttribute('data-context') || window[item.getAttribute('data-context-var')] || '{}'),
                    window: window
                };

                controller = ControllerFactory.createController({
                    controllerName: bladeName,
                    context: context,
                    eventHub: eventHub,
                    composerContext: composerContext,
                    composerConfiguration: composerConfiguration
                });

                controller.initialize();
                controllers.push(controller);
            }
        });

        eventHub.publish('allControllersInitialized', null);

        raiseLanguageSwitchEventIfNeeded(cacheProvider, eventHub);

        /**
         * This part of the code is mostly created to clean up dom events
         * it was created to workaround a bug with IE8 that had memory leaks
         * when a circular reference was made with a dom element (ie event + update of the dom element)
         * see : http://com.hemiola.com/2009/11/23/memory-leaks-in-ie8/
         * and : http://stackoverflow.com/questions/3083196/in-internet-explorer-why-does-memory-leak-stay-even-when-navigating-away-from
         */
        $(window).on('beforeunload', () => {
            controllers.forEach(controller => controller.dispose());
        });
        setTimezoneOffsetCookie();
    });
};
