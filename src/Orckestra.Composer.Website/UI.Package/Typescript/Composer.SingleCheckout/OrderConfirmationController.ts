import type { ICacheProvider } from '../Cache/ICacheProvider';
import type { ICompleteCheckoutResult } from '../Repositories/ICartRepository';
import type { IFindOrderService } from '../Composer.Cart/FindMyOrder/IFindOrderService';
import type { IGetOrderDetailsUrlRequest } from '../Composer.Cart/FindMyOrder/IGetOrderDetailsUrlRequest';
import type { IGuestOrderDetailsViewModel } from '../Composer.Cart/FindMyOrder/IGuestOrderDetailsViewModel';
import type { IMembershipService } from '../Composer.MyAccount/Common/IMembershipService';
import { CacheProvider } from '../Cache/CacheProvider';
import { Controller } from '../Mvc/Controller';
import { ErrorHandler } from '../ErrorHandling/ErrorHandler';
import { FindOrderService } from '../Composer.Cart/FindMyOrder/FindOrderService';
import { MembershipRepository } from '../Repositories/MembershipRepository';
import { MembershipService } from '../Composer.MyAccount/Common/MembershipService';
import { MyAccountEvents } from '../Composer.MyAccount/Common/MyAccountEvents';
import { MyAccountStatus } from '../Composer.MyAccount/Common/MyAccountStatus';
import { PasswordCheckService } from '../Utils/PasswordCheckService';

export class OrderConfirmationController extends Controller {

    private cacheProvider: ICacheProvider;
    private findOrderService: IFindOrderService;
    private membershipService: IMembershipService;
    private passwordCheckService: PasswordCheckService;

    private orderConfirmationCacheKey = 'orderConfirmationCacheKey';
    private orderCacheKey = 'orderCacheKey';
    public VueCheckoutOrderConfirmation: Vue;

    public initialize() {
        let self: OrderConfirmationController = this;
        super.initialize();
        this.cacheProvider = CacheProvider.instance();
        this.findOrderService = new FindOrderService(this.eventHub);
        this.membershipService = new MembershipService(new MembershipRepository());
        let form = this.context.container.find('form');
        this.passwordCheckService = new PasswordCheckService({
            passwordPattern: RegExp(form.data('password-pattern')),
            minimumLength: form.data('password-length')
        });

        this.cacheProvider.defaultCache.get<any>(this.orderCacheKey)
            .then((result: ICompleteCheckoutResult) => {

                this.eventHub.publish('CheckoutConfirmation', { data: result });
                this.cacheProvider.defaultCache.clear(this.orderCacheKey);
            })
            .catch((reason: any) => {

                console.error('Unable to retrieve order number from cache, attempt to redirect.');
            });

        this.cacheProvider.defaultCache.get<any>(this.orderConfirmationCacheKey)
            .then((result: ICompleteCheckoutResult) => {
                if (!result) {
                    console.error('Order was placed but it is not possible to retrieve order number from cache.');
                    return;
                }

                this.VueCheckoutOrderConfirmation = new Vue({
                    el: '#vueCheckoutOrderConfirmation',
                    data: {
                        Password: null,
                        IsUserExist: true,
                        IsLoading: false,
                        IsAuthenticated: false,
                        PasswordStrength: '',
                        ShowPassword: false,
                        IsUpdatedOrder: result.IsUpdatedOrder ? result.IsUpdatedOrder : false,
                        ...result
                    },
                    mounted() {
                        self.findUserAsync(result.CustomerEmail).then(isExist => {
                            this.IsUserExist = isExist;
                        });

                        self.IsAuthenticated().then(isAuthenticated => {
                            this.IsAuthenticated = isAuthenticated;
                        });
                    },
                    computed: {
                        ShowCreateAccountForm() {
                            return !this.IsUserExist && !this.IsAuthenticated;
                        }
                    },
                    methods: {
                        getCreateAccountForm(): JQuery {
                            return $('#formCreateAccount');
                        },
                        findMyOrder() {
                            let findMyOrderRequest = {
                                OrderNumber: this.OrderNumber,
                                Email: this.CustomerEmail
                            };
                            self.findOrderAsync(findMyOrderRequest).then(result => {
                                window.location.href = result.Url;
                            });
                        },
                        createAccount() {
                            let parsleyInit = this.getCreateAccountForm().parsley();
                            if (parsleyInit && !parsleyInit.validate()) { return; }

                            this.IsLoading = true;
                            self.createCustomer(this.CustomerFirstName, this.CustomerLastName, this.CustomerEmail, this.Password)
                                .then(result => self.findOrderService.addOrderToCurrentUser(this.OrderNumber)
                                    .then(() => {
                                        if (result.ReturnUrl) {
                                            window.location.replace(decodeURIComponent(result.ReturnUrl));
                                        }
                                    })
                                )
                                .finally(() => {
                                    this.IsLoading = false;
                                });
                        },
                        onChangePassword(e: any) {
                            let { value } = e.target;
                            this.PasswordStrength = self.passwordCheckService.checkPasswordStrength(value);
                        },
                        showPasswordToggle() {
                            this.ShowPassword = !this.ShowPassword;
                        }
                    }
                });

                this.eventHub.publish('checkoutStepRendered', {
                    data: { StepNumber: 'confirmation' }
                });

                this.cacheProvider.defaultCache.clear(this.orderConfirmationCacheKey);
            })
            .catch((reason: any) => {

                console.error('Unable to retrieve order number from cache, attempt to redirect.');

                let redirectUrl: string = this.context.container.data('redirecturl');

                if (redirectUrl) {
                    window.location.href = redirectUrl;
                } else {
                    console.error('Redirect url was not detected.');
                }
            });
    }

    private findOrderAsync(request: IGetOrderDetailsUrlRequest): Promise<IGuestOrderDetailsViewModel> {
        return this.findOrderService.getOrderDetailsUrl(request);
    }

    private findUserAsync(email: string): Promise<boolean> {
        return this.membershipService.isUserExist(email)
            .then(result => result.IsExist);
    }

    private createCustomer(FirstName: string, LastName: string, Email: string, Password: string): Promise<any> {
        let formData = { FirstName, LastName, Email, Password };
        return this.membershipService.register(formData, null).then(result => {
            this.eventHub.publish(MyAccountEvents[MyAccountEvents.AccountCreated], { data: result });
            if (result.Status === MyAccountStatus[MyAccountStatus.Success]) {
                this.eventHub.publish(MyAccountEvents[MyAccountEvents.LoggedIn], { data: result });
            }

            return result;
        }).catch(({ Errors: [error] }) => {
            ErrorHandler.instance().outputErrorFromCode(error.ErrorCode);
            throw error;
        });
    }

    private IsAuthenticated(): Promise<boolean> {
        return this.membershipService.isAuthenticated().then(result => result.IsAuthenticated);
    }
}
