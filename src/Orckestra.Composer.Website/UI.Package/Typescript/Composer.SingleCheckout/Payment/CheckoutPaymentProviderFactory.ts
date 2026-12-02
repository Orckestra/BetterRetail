/// <reference path='../../../Typings/tsd.d.ts' />
/// <reference path='../../Events/IEventHub.ts' />
/// <reference path='./BaseCheckoutPaymentProvider.ts' />
/// <reference path='./MonerisPaymentProvider/MonerisCanadaPaymentProvider.ts' />
/// <reference path='./OnSitePaymentProvider/OnSitePOSPaymentProvider.ts' />

namespace Orckestra.Composer {
    'use strict';

    export type CheckoutPaymentProviderClass =
        new (window: Window, providerName: string, eventHub: IEventHub) => BaseCheckoutPaymentProvider;

    export class CheckoutPaymentProviderFactory {
        private static providers: { [providerType: string]: CheckoutPaymentProviderClass } = {
            MonerisCanadaPaymentProvider,
            OnSitePOSPaymentProvider
        };

        private _eventHub: IEventHub;
        private _window: Window;

        /**
         * Registers a Checkout Payment Provider class for a provider type sent by the server.
         * Replaces any provider already registered for that type.
         */
        public static register(providerType: string, provider: CheckoutPaymentProviderClass): void {
            CheckoutPaymentProviderFactory.providers[providerType] = provider;
        }

        public constructor(window: Window, eventHub: IEventHub) {
            this._eventHub = eventHub;
            this._window = window;
        }

        /**
         * Determines if a Checkout Payment Provider is registered for the given type.
         */
        public hasProvider(providerType: string): boolean {
            return CheckoutPaymentProviderFactory.providers.hasOwnProperty(providerType);
        }

        /**
         * Gets an instance of the Checkout Payment Provider registered for the given type.
         * Throws an error if no provider is registered for that type.
         */
        public getInstance(providerType: string, providerName: string): BaseCheckoutPaymentProvider {
            if (!this.hasProvider(providerType)) {
                throw new Error('No checkout payment provider registered for type "' + providerType + '".');
            }

            const Provider = CheckoutPaymentProviderFactory.providers[providerType];
            return new Provider(this._window, providerName, this._eventHub);
        }
    }
}
