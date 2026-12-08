import type { IMembershipService } from '../../../Typescript/Composer.MyAccount/Common/IMembershipService';
import { ComposerClient } from '../../../Typescript/Mvc/ComposerClient';
import { MembershipRepository } from '../../../Typescript/Repositories/MembershipRepository';
import { MembershipService } from '../../../Typescript/Composer.MyAccount/Common/MembershipService';

(() => {
    describe('WHEN MembershipService.register', () => {
        var membershipService: IMembershipService,
            composerClientStub: SinonStub;

        beforeEach(function() {
            composerClientStub = sinon.stub(ComposerClient, 'post', () => {
                return Promise.resolve().then(() => {
                    return true;
                });
            });
            composerClientStub.withArgs('/api/membership/register');

            membershipService = new MembershipService(new MembershipRepository());
            membershipService.register({}, '');
        });

        afterEach(() => {
            composerClientStub.restore();
        });

        it('SHOULD call the regiser web api', () => {
            expect(composerClientStub.calledOnce).toBe(true);
        });
    });
})();
