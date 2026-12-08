// (() => {
//     'use strict';
//
//     var spy: jasmine.Spy,
//         eventHub: Orckestra.Composer.IEventHub,
//         productInventoryService: Orckestra.Composer.ProductInventoryService;
//
//     describe('WHEN calling the ProductInventoryService.findInventoryItems method', () => {
//         beforeEach((done) => {
//             spy = jasmine.createSpy('inventoryChanged');
//             eventHub = Orckestra.Composer.EventHub.instance();
//
//             productInventoryService = new Orckestra.Composer.ProductInventoryService(eventHub);
//
//             eventHub.subscribe('inventoryChanged', (eventInformation: Orckestra.Composer.IEventInformation) => {
//                 spy(eventInformation);
//                 done();
//             });
//
//             var promise = Promise.resolve().then(() => {
//                     return ['SKU-Dummy'];
//                 });
//
//             spyOn(Orckestra.Composer.ComposerClient, 'post').and.returnValue(promise);
//
//             productInventoryService.findInventoryItems(['SKU-Dummy'], 'test');
//         });
//
//     it('SHOULD publish the inventoryChanged event.', () => {
//             expect(Orckestra.Composer.ComposerClient.post).toHaveBeenCalled();
//             expect(spy).toHaveBeenCalledWith({ data: ['SKU-Dummy'] });
//         });
//     });
// })();
