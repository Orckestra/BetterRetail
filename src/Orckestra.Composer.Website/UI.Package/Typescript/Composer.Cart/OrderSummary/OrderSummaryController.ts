import type { ICartService } from '../CartSummary/ICartService';
import type { ICartStateService } from '../CartSummary/ICartStateService';
import { AnalyticsPlugin } from '../../Composer.Analytics/Analytics/AnalyticsPlugin';
import { CartEvents } from '../CartSummary/CartEvents';
import { CartService } from '../CartSummary/CartService';
import { CartStateService } from '../CartSummary/CartStateService';
import { Controller } from '../../Mvc/Controller';
import { ErrorHandler } from '../../ErrorHandling/ErrorHandler';
import { OrderService } from '../OrderHistory/Services/OrderService';
import { OrderSummaryService } from './OrderSummaryService';

export class OrderSummaryController extends Controller {

    private cartService: ICartService = CartService.getInstance();
    private cartStateService: ICartStateService = CartStateService.getInstance();
    protected orderService = new OrderService();
    private orderSummaryService: OrderSummaryService = new OrderSummaryService(this.cartService, this.eventHub);

    public initialize() {
        super.initialize();
        let self: OrderSummaryController = this;

        let cartOrderSummaryMixins = {
            data: {
                EstimateShippingPostalCode: undefined,
                PostalCodeEmpty: false,
                PostalCodeMalformed: false
            },
            methods: {
                openEstimateShippingModal() {
                    this.postalCodeModal = $('#postalCodeModal');
                    this.postalCodeModal.modal('show');
                },
                closeModal() {
                    this.postalCodeModal.modal('hide');
                    this.postalCodeModal.off('shown.bs.modal');
                },
                estimateShipping(postalCodePattern) {

                    if (!this.EstimateShippingPostalCode) {
                        this.PostalCodeEmpty = true;
                        return;
                    }

                    let postalCode = this.EstimateShippingPostalCode.toUpperCase();

                    if (postalCodePattern) {
                        let postalCodeRegexPattern = new RegExp(postalCodePattern.toString());
                        this.PostalCodeMalformed = postalCodeRegexPattern.test(postalCode);
                        if (!this.PostalCodeMalformed) {
                            return;
                        }
                    }

                    this.Mode.Loading = true;
                    self.orderSummaryService.setCheapestShippingMethodUsing(postalCode)
                        .then((data: any) => {
                            this.closeModal();
                            return data;
                        }, (reason: any) => {
                            ErrorHandler.instance().outputErrorFromCode('PostalCodeUpdateFailed');
                        })
                        .finally(() => this.Mode.Loading = false);

                },
                cancelEditOrder() {
                    this.Mode.Loading = true;
                    self.orderService.cancelEditOrder(this.Cart.OrderSummary.OrderNumberForOrderDraft)
                        .finally(() => this.Mode.Loading = false);
                },
                saveEditOrder() {
                    this.Mode.Loading = true;
                    self.orderService.saveEditOrder(this.Cart.OrderSummary.OrderNumberForOrderDraft)
                        .finally(() => this.Mode.Loading = false);
                },
                proceedToCheckout() {
                    let nextStepUrl = this.OrderSummary.CheckoutUrlTarget;
                    if (!nextStepUrl) {
                        throw 'No next step Url was defined.';
                    }

                    AnalyticsPlugin.setCheckoutOrigin('Checkout');

                    this.Mode.Loading = true;
                    self.orderSummaryService.cleanCart().then(() => {
                        this.Mode.Loading = false;
                        window.location.href = nextStepUrl;
                    }, reason => {
                        this.Mode.Loading = false;
                        console.error('Error while proceeding to Checkout', reason);
                        ErrorHandler.instance().outputErrorFromCode('ProceedToCheckoutFailed');
                    });
                },
                removeInvalidLineItems() {
                    this.Mode.Loading = true;
                    self.cartService.invalidateCache();
                    self.orderSummaryService.cleanCart()
                        .then(cart =>
                            self.eventHub.publish(CartEvents.CartUpdated, { data: cart })
                    ).finally(() => this.Mode.Loading = false);
                }
            }
        };

        this.cartStateService.VueCartMixins.push(cartOrderSummaryMixins);
    }
}
