/// <reference path='../../Events/IEventHub.ts' />
/// <reference path='./BaseCheckoutPaymentProvider.ts' />

namespace Orckestra.Composer {
    /**
     * A Checkout Payment Provider class. Its static providerType must match the ProviderType sent by the server.
     */
    export interface ICheckoutPaymentProviderClass {
        new (window: Window, providerName: string, eventHub: IEventHub): BaseCheckoutPaymentProvider;
        readonly providerType: string;
    }
}
