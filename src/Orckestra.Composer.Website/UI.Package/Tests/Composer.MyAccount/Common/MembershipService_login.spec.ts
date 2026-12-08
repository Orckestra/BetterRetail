import type { IMembershipService } from '../../../Typescript/Composer.MyAccount/Common/IMembershipService';
import { ComposerClient } from '../../../Typescript/Mvc/ComposerClient';
import { MembershipRepository } from '../../../Typescript/Repositories/MembershipRepository';
import { MembershipService } from '../../../Typescript/Composer.MyAccount/Common/MembershipService';

(() => {
    describe('WHEN MembershipService.login', () => {
        var membershipService: IMembershipService,
            composerClientStub: SinonStub;

        beforeEach(function() {
            composerClientStub = sinon.stub(ComposerClient, 'post', () => {
                return Promise.resolve().then(() => {
                    return true;
                });
            });
            composerClientStub.withArgs('/api/membership/login');

            membershipService = new MembershipService(new MembershipRepository());
            membershipService.login({}, '');
        });

        afterEach(() => {
            composerClientStub.restore();
        });

        it('SHOULD call the login web api', () => {
            expect(composerClientStub.calledOnce).toBe(true);
        });
    });
})();
