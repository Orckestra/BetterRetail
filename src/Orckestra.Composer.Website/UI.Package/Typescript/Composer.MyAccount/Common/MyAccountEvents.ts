export enum MyAccountEvents {
    AccountCreated,
    AccountUpdated,
    AddressCreated,
    AddressUpdated,
    AddressDeleted,
    LoggedIn,
    LoggedOut,
    PasswordChanged,
    ForgotPasswordInstructionSent,
    StartEditOrder = 'startEditOrder',
    EditOrderStarted = 'editOrderStarted',
    EditOrderCanceled = 'editOrderCanceled',
    EditOrderFinished = 'editOrderFinished',
    OrderCanceled = 'orderCanceled'
}
