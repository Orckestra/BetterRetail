import type { ICheckoutPaymentProviderClass } from './Composer.SingleCheckout/Payment/ICheckoutPaymentProviderClass';
import type { IControllerConfiguration } from './Mvc/IControllerConfiguration';
import type { PluginClass } from './Plugins/IPlugin';

export interface IComposerConfiguration {
    plugins?: PluginClass[];
    paymentProviders?: ICheckoutPaymentProviderClass[];
    controllers: IControllerConfiguration[];
}
