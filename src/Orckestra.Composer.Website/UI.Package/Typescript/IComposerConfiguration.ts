/// <reference path='./Mvc/IControllerConfiguration.ts' />
/// <reference path='./Plugins/IPlugin.ts' />
/// <reference path='./Composer.SingleCheckout/Payment/ICheckoutPaymentProviderClass.ts' />

namespace Orckestra.Composer {
    export interface IComposerConfiguration {
        plugins?: PluginClass[];
        paymentProviders?: ICheckoutPaymentProviderClass[];
        controllers: IControllerConfiguration[];
    }
}
