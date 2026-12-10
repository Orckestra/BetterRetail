import type { IComposerConfiguration } from './IComposerConfiguration';
import { AccountHeaderController } from './Composer.MyAccount/AccountHeader/AccountHeaderController';
import { AddToCartNotificationController } from './Composer.Cart/AddToCartNotification/AddToCartNotificationController';
import { AddressListController } from './Composer.MyAccount/AddressList/AddressListController';
import { AntiIFrameClickJackingPlugin } from './Plugins/AntiIFrameClickJackingPlugin';
import { AutocompleteSearchBoxVueController } from './Controller/AutocompleteSearchBoxVueController';
import { BillingAddressRegisteredSingleCheckoutController } from './Composer.SingleCheckout/BillingAddressRegisteredSingleCheckoutController';
import { BillingAddressSingleCheckoutController } from './Composer.SingleCheckout/BillingAddressSingleCheckoutController';
import { CartChangeRecurringFrequencyController } from './Composer.Cart/CartSummary/CartChangeRecurringFrequencyController';
import { CartSummaryController } from './Composer.Cart/CartSummary/CartSummaryController';
import { ChangePasswordController } from './Composer.MyAccount/ChangePassword/ChangePasswordController';
import { ChangeRecurringFrequencyCheckoutController } from './Composer.SingleCheckout/ChangeRecurringFrequencyCheckoutController';
import { CheckoutSignInAsGuestController } from './Composer.MyAccount/CheckoutSignInAsGuest/CheckoutSignInAsGuestController';
import { ComposerValidationLocalizationPlugin } from './Plugins/ComposerValidationPlugin';
import { ContentFacetSearchController } from './Composer.ContentSearch/FacetSearchController';
import { ContentSearchResultsController } from './Composer.ContentSearch/SearchResultsController';
import { CouponController } from './Composer.Cart/Coupons/CouponController';
import { CreateAccountController } from './Composer.MyAccount/CreateAccount/CreateAccountController';
import { CurrentOrdersController } from './Composer.Cart/OrderHistory/CurrentOrdersController';
import { EditAddressController } from './Composer.MyAccount/EditAddress/EditAddressController';
import { EditOrderBannerController } from './Composer.Cart/EditOrder/EditOrderBannerController';
import { ErrorController } from './ErrorHandling/ErrorController';
import { FacetSearchController } from './Composer.Product/ProductSearch/FacetSearchController';
import { FindMyOrderController } from './Composer.Cart/FindMyOrder/FindMyOrderController';
import { FocusElementPlugin } from './Plugins/FocusElementPlugin';
import { ForgotPasswordController } from './Composer.MyAccount/ForgotPassword/ForgotPasswordController';
import { GoogleAnalyticsPlugin } from './Composer.Analytics/Analytics/GoogleAnalyticsPlugin';
import { GuestCustomerInfoSingleCheckoutController } from './Composer.SingleCheckout/GuestCustomerInfoSingleCheckoutController';
import { HelpBubblesPlugin } from './Plugins/HelpBubblesPlugin';
import { LanguageSwitchController } from './Controller/LanguageSwitchController';
import { LazyController } from './Controller/LazyController';
import { MiniCartButtonController } from './Composer.Cart/MiniCartButton/MiniCartButtonController';
import { MiniCartController } from './Composer.Cart/MiniCart/MiniCartController';
import { MiniCartSummaryController } from './Composer.Cart/MiniCart/MiniCartSummaryController';
import { MonerisCanadaPaymentProvider } from './Composer.SingleCheckout/Payment/MonerisPaymentProvider/MonerisCanadaPaymentProvider';
import { MyRecurringCartDetailsController } from './Composer.MyAccount/RecurringCart/MyRecurringCartDetailsController';
import { MyRecurringCartsController } from './Composer.MyAccount/RecurringCart/MyRecurringCartsController';
import { MyRecurringScheduleController } from './Composer.MyAccount/RecurringSchedule/MyRecurringScheduleController';
import { MyRecurringScheduleDetailsController } from './Composer.MyAccount/RecurringSchedule/MyRecurringScheduleDetailsController';
import { MyWishListController } from './Composer.MyAccount/WishList/MyWishListController';
import { NewPasswordController } from './Composer.MyAccount/NewPassword/NewPasswordController';
import { OnSitePOSPaymentProvider } from './Composer.SingleCheckout/Payment/OnSitePaymentProvider/OnSitePOSPaymentProvider';
import { OrderConfirmationController } from './Composer.SingleCheckout/OrderConfirmationController';
import { OrderDetailsController } from './Composer.Cart/OrderDetails/OrderDetailsController';
import { OrderSummaryController } from './Composer.Cart/OrderSummary/OrderSummaryController';
import { OrderSummarySingleCheckoutController } from './Composer.SingleCheckout/OrderSummarySingleCheckoutController';
import { PageNotFoundAnalyticsController } from './Controller/PageNotFoundAnalyticsController';
import { PastOrdersController } from './Composer.Cart/OrderHistory/PastOrdersController';
import { PaymentSingleCheckoutController } from './Composer.SingleCheckout/PaymentSingleCheckoutController';
import { PickUpAddressSingleCheckoutController } from './Composer.SingleCheckout/PickUpAddressSingleCheckoutController';
import { ProductDetailController } from './Composer.Product/ProductDetail/ProductDetailController';
import { ProductVideoController } from './Composer.Product/ProductDetail/ProductVideoController';
import { ProductZoomController } from './Composer.Product/ProductDetail/ProductZoomController';
import { RecurringOrderSignInFormController } from './Composer.Product/ProductDetail/RecurringOrderSignInFormController';
import { RelatedProductController } from './Composer.Product/RelatedProducts/RelatedProductsController';
import { ReturningCustomerController } from './Composer.MyAccount/ReturningCustomer/ReturningCustomerController';
import { ReviewCartSingleCheckoutController } from './Composer.SingleCheckout/ReviewCartSingleCheckoutController';
import { SearchBoxController } from './Controller/SearchBoxController';
import { SearchResultsController } from './Composer.Product/ProductSearch/SearchResultsController';
import { SearchSummaryController } from './Composer.Product/ProductSearch/SearchSummaryController';
import { SelectedFacetSearchController } from './Composer.Product/ProductSearch/SelectedFacetSearchController';
import { SharedWishListController } from './Composer.MyAccount/WishListShared/SharedWishListController';
import { ShippingAddressRegisteredSingleCheckoutController } from './Composer.SingleCheckout/ShippingAddressRegisteredSingleCheckoutController';
import { ShippingAddressSingleCheckoutController } from './Composer.SingleCheckout/ShippingAddressSingleCheckoutController';
import { ShippingSingleCheckoutController } from './Composer.SingleCheckout/ShippingSingleCheckoutController';
import { SignInHeaderController } from './Composer.MyAccount/SignInHeader/SignInHeaderController';
import { SingleCheckoutCouponsController } from './Composer.SingleCheckout/SingleCheckoutCouponsController';
import { SlickCarouselPlugin } from './Plugins/SlickCarouselPlugin';
import { SortBySearchController } from './Composer.Product/ProductSearch/SortBySearchController';
import { StoreDetailsController } from './Composer.Store/StoreLocator/StoreDetailsController';
import { StoreInventoryController } from './Composer.Store/StoreInventory/StoreInventoryController';
import { StoreLocatorController } from './Composer.Store/StoreLocator/StoreLocatorController';
import { StoresDirectoryController } from './Composer.Store/StoreDirectory/StoresDirectoryController';
import { UpdateAccountController } from './Composer.MyAccount/UpdateAccount/UpdateAccountController';
import { WishListInHeaderController } from './Composer.MyAccount/WishList/WishListInHeaderController';
import { bootstrap } from './Bootstrap';
import './Handlebars/Helpers/EscapeHelper';
import './Handlebars/Helpers/IfEqualsHelper';
import './Handlebars/Helpers/IfExistsHelper';
import './Handlebars/Helpers/IfGreaterThanHelper';
import './Handlebars/Helpers/IfGreaterThanOrEqualHelper';
import './Handlebars/Helpers/IfLessThanHelper';
import './Handlebars/Helpers/IfLessThanOrEqualHelper';
import './Handlebars/Helpers/IfLocalizedHelper';
import './Handlebars/Helpers/IfNotEqualsHelper';
import './Handlebars/Helpers/LocalizeFormatHelper';
import './Handlebars/Helpers/LocalizeHelper';

// Read by code outside the bundle: composer-templates.min.js adds Templates to it,
// and bootstrap is kept for scripts outside the bundle.
(<any>window).Orckestra = { Composer: { bootstrap } };

(() => {
    'use strict';

    // This file is currently used for the composer team so that we can deploy and hook into
    // our client-side code, but the starter site that ships, will ship with an App.ts
    // that will look like this.

    $(document).ready(() => {
        let composerConfiguration: IComposerConfiguration = {
            plugins: [
                AntiIFrameClickJackingPlugin,
                ComposerValidationLocalizationPlugin,
                HelpBubblesPlugin,
                //Orckestra.Composer.StickyAffixPlugin,
                SlickCarouselPlugin,
                FocusElementPlugin,
                GoogleAnalyticsPlugin
            ],

            paymentProviders: [
                MonerisCanadaPaymentProvider,
                OnSitePOSPaymentProvider
            ],

            controllers: [
                { name: 'General.ErrorController', controller: ErrorController },
                { name: 'General.SearchBox', controller: SearchBoxController },
                { name: 'General.LanguageSwitch', controller: LanguageSwitchController },
                { name: 'General.AutocompleteSearchBoxVue', controller: AutocompleteSearchBoxVueController },
                { name: 'General.Lazy', controller: LazyController },

                { name: 'Cart.CartSummary', controller: CartSummaryController },
                { name: 'Cart.OrderSummary', controller: OrderSummaryController },
                { name: 'Cart.MiniCart', controller: MiniCartController },
                { name: 'Cart.MiniCartSummary', controller: MiniCartSummaryController },
                { name: 'Cart.MiniCartButton', controller: MiniCartButtonController },
                { name: 'Cart.Coupons', controller: CouponController },
                { name: 'Cart.AddToCartNotification', controller: AddToCartNotificationController },
                { name: 'Cart.ChangeRecurringFrequency', controller: CartChangeRecurringFrequencyController },
                { name: 'Cart.EditOrderBanner', controller: EditOrderBannerController },

                { name: 'Product.SortBySearch', controller: SortBySearchController },
                { name: 'Product.FacetSearch', controller: FacetSearchController },
                { name: 'Product.ProductDetail', controller: ProductDetailController },
                { name: 'Product.RelatedProducts', controller: RelatedProductController },
                { name: 'Product.SearchResults', controller: SearchResultsController },
                { name: 'Product.SearchSummary', controller: SearchSummaryController },
                { name: 'Product.SelectedSearchFacets', controller: SelectedFacetSearchController },
                { name: 'Product.ProductZoom', controller: ProductZoomController },
                { name: 'Product.Videos', controller: ProductVideoController },
                { name: 'Product.RecurringOrderSignInForm', controller: RecurringOrderSignInFormController },
                { name: 'ContentSearch.SearchResults', controller: ContentSearchResultsController },
                { name: 'ContentSearch.Facets', controller: ContentFacetSearchController },

                { name: 'SingleCheckout.GuestCustomerInfo', controller: GuestCustomerInfoSingleCheckoutController },
                { name: 'SingleCheckout.Shipping', controller: ShippingSingleCheckoutController },
                { name: 'SingleCheckout.ShippingAddress', controller: ShippingAddressSingleCheckoutController },
                {
                    name: 'SingleCheckout.ShippingAddressRegistered',
                    controller: ShippingAddressRegisteredSingleCheckoutController
                },
                { name: 'SingleCheckout.ReviewCart', controller: ReviewCartSingleCheckoutController },
                { name: 'SingleCheckout.OrderSummary', controller: OrderSummarySingleCheckoutController },
                { name: 'SingleCheckout.Payment', controller: PaymentSingleCheckoutController },
                { name: 'SingleCheckout.BillingAddress', controller: BillingAddressSingleCheckoutController },
                { name: 'SingleCheckout.BillingAddressRegistered', controller: BillingAddressRegisteredSingleCheckoutController },
                { name: 'SingleCheckout.PickUpStoreAddress', controller: PickUpAddressSingleCheckoutController },
                { name: 'SingleCheckout.ChangeRecurringFrequency', controller: ChangeRecurringFrequencyCheckoutController },
                { name: 'SingleCheckout.OrderConfirmation', controller: OrderConfirmationController },
                { name: 'SingleCheckout.Coupons', controller: SingleCheckoutCouponsController },

                { name: 'MyAccount.AddressList', controller: AddressListController },
                { name: 'MyAccount.ChangePassword', controller: ChangePasswordController },
                { name: 'MyAccount.CreateAccount', controller: CreateAccountController },
                { name: 'MyAccount.EditAddress', controller: EditAddressController },
                { name: 'MyAccount.ForgotPassword', controller: ForgotPasswordController },
                { name: 'MyAccount.AccountHeader', controller: AccountHeaderController },
                { name: 'MyAccount.UpdateAccount', controller: UpdateAccountController },
                { name: 'MyAccount.NewPassword', controller: NewPasswordController },
                { name: 'MyAccount.ReturningCustomer', controller: ReturningCustomerController },
                { name: 'MyAccount.CheckoutSignInAsGuest', controller: CheckoutSignInAsGuestController },
                { name: 'MyAccount.SignInHeader', controller: SignInHeaderController },
                { name: 'MyAccount.MyWishList', controller: MyWishListController },
                { name: 'MyAccount.SharedWishList', controller: SharedWishListController },
                { name: 'MyAccount.WishListInHeader', controller: WishListInHeaderController },
                { name: 'MyAccount.MyRecurringSchedule', controller: MyRecurringScheduleController },
                { name: 'MyAccount.MyRecurringScheduleDetails', controller: MyRecurringScheduleDetailsController },
                { name: 'MyAccount.MyRecurringCarts', controller: MyRecurringCartsController },
                { name: 'MyAccount.MyRecurringCartDetails', controller: MyRecurringCartDetailsController },

                { name: 'Orders.CurrentOrders', controller: CurrentOrdersController },
                { name: 'Orders.PastOrders', controller: PastOrdersController },
                { name: 'Orders.OrderDetails', controller: OrderDetailsController },
                { name: 'Orders.FindMyOrder', controller: FindMyOrderController },

                { name: 'Store.Locator', controller: StoreLocatorController },
                { name: 'Store.Details', controller: StoreDetailsController },
                { name: 'Store.Directory', controller: StoresDirectoryController },
                { name: 'Store.Inventory', controller: StoreInventoryController },
                { name: 'PageNotFound.Analytics', controller: PageNotFoundAnalyticsController }
            ]
        };

        bootstrap(window, document, composerConfiguration);
    });
})();
