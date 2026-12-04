import type { IAddRecurringOrderCartLineItemParam, IRecurringOrderCartParam, IRecurringOrderCartUpdatePaymentMethodParam, IRecurringOrderCartUpdateShippingMethodParam, IRecurringOrderGetCartPaymentMethods, IRecurringOrderGetCartShippingMethods, IRecurringOrderGetTemplatePaymentMethods, IRecurringOrderLineItemDeleteParam, IRecurringOrderLineItemsDeleteParam, IRecurringOrderLineItemsUpdateDateParam, IRecurringOrderProgramsByNamesParam, IRecurringOrderTemplateLineItemDeleteParam, IRecurringOrderTemplateLineItemUpdateParam, IRecurringOrderTemplateLineItemsDeleteParam, IRecurringOrderTemplateUpdateLineItemQuantityParam, IRecurringOrderUpdateCartAddressParam, IRecurringOrderUpdateLineItemQuantityParam, IRecurringOrderUpdateTemplateAddressParam, IRecurringOrderUpdateTemplatePaymentMethodParam } from '../IRecurringOrderParameters';

/**
 * Separates the logic that retrieves the data and maps it to the entity model from the application services that acts on the model.
 */
export interface IRecurringOrderService {
    updateLineItemsDate(updateLineItemsParam: IRecurringOrderLineItemsUpdateDateParam): Promise<any>;
    deleteLineItem(deleteLineItemParam: IRecurringOrderLineItemDeleteParam): Promise<any>;
    deleteLineItems(deleteLineItemsParam: IRecurringOrderLineItemsDeleteParam): Promise<any>;
    getCustomerAddresses(): Promise<any>;
    getCustomerPaymentMethods(): Promise<any>;
    updateCartShippingAddress(updateCartAddressParam: IRecurringOrderUpdateCartAddressParam): Promise<any>;
    updateCartBillingAddress(updateTemplateAddressParam: IRecurringOrderUpdateTemplateAddressParam): Promise<any>;
    updateTemplatePaymentMethod(updateTemplatePaymentMethodParam: IRecurringOrderUpdateTemplatePaymentMethodParam): Promise<any>;
    updateLineItemQuantity(updateLineItemQuantityParam: IRecurringOrderUpdateLineItemQuantityParam): Promise<any>;
    getRecurringOrderCartsByUser(): Promise<any>;
    getRecurringOrderTemplatesByUser(): Promise<any>;
    updateTemplateLineItemQuantity(updateLineItemQuantityParam: IRecurringOrderTemplateUpdateLineItemQuantityParam): Promise<any>;
    getRecurringOrderProgramsByUser(): Promise<any>;
    getRecurringOrderProgramsByNames(programsByNamesParam : IRecurringOrderProgramsByNamesParam): Promise<any>;
    updateTemplateLineItem(templateLineItemUpdateParam: IRecurringOrderTemplateLineItemUpdateParam): Promise<any>;
    deleteTemplateLineItem(deleteTemplateLineItemParam: IRecurringOrderTemplateLineItemDeleteParam): Promise<any>;
    deleteTemplateLineItems(deleteTemplateLineItemsParam: IRecurringOrderTemplateLineItemsDeleteParam): Promise<any>;
    getCartContainsRecurrence(): Promise<any>;
    getRecurrenceConfigIsActive(): Promise<any>;
    getCanRemovePaymentMethod(paymentMethodId: string): Promise<any>;
    getRecurringOrderCartSummaries(): Promise<any>;
    addRecurringOrderCartLineItem(addRecurringOrderCartLineItemParam: IAddRecurringOrderCartLineItemParam): Promise<any>;
    getAnonymousCartSignInUrl(): Promise<any>;
    updateCartShippingMethod(updateCartShippingMethodParam: IRecurringOrderCartUpdateShippingMethodParam): Promise<any>;
    getCartShippingMethods(getCartShippingMethodsParam: IRecurringOrderGetCartShippingMethods): Promise<any>;
    getOrderTemplateShippingMethods(): Promise<any>;
    getInactifProductsFromCustomer(): Promise<any>;
    clearCustomerInactifItems(): Promise<any>;
    getRecurringCart(getRecurringCartParam: IRecurringOrderCartParam): Promise<any>;
    getCartPaymentMethods(getCartPaymentMethodsParam: IRecurringOrderGetCartPaymentMethods): Promise<any>;
    updateCartPaymentMethod(updateCartPaymentMethodParam: IRecurringOrderCartUpdatePaymentMethodParam): Promise<any>;
    getRecurringTemplateDetail(recurringOrderTemplateId: string): Promise<any>;
    getTemplatePaymentMethods(getTemplatePaymentMethodsParam: IRecurringOrderGetTemplatePaymentMethods): Promise<any>;
}
