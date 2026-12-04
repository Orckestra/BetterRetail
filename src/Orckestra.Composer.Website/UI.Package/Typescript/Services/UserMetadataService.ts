import type { ICachePolicy } from '../Cache/ICachePolicy';
import type { ICacheProvider } from '../Cache/ICacheProvider';
import type { IMembershipRepository } from '../Repositories/IMembershipRepository';
import { CacheError } from '../Cache/CacheError';
import { CacheProvider } from '../Cache/CacheProvider';
import { MembershipRepository } from '../Repositories/MembershipRepository';
import { Utils } from '../Utils/Utils';

export class UserMetadataService {

    private cacheKey: string = 'UserMetadata';
    private cachePolicy: ICachePolicy = { slidingExpiration: 300 }; // 5min
    private cacheProvider: ICacheProvider;
    private membershipRepository: IMembershipRepository;
    private static instance: UserMetadataService;

    constructor(membershipRepository: IMembershipRepository) {

        if (!membershipRepository) {
            throw new Error('Error: membershipRepository is required');
        }

        this.cacheProvider = CacheProvider.instance();
        this.membershipRepository = membershipRepository;
        UserMetadataService.instance = this;
    }

    public static getInstance(): UserMetadataService {

        if (!UserMetadataService.instance) {
            UserMetadataService.instance = new UserMetadataService(new MembershipRepository());
        }

        return UserMetadataService.instance;
    }

    public getUserMetadata(): Promise<any> {

        return this.getFromCache()
            .catch(reason => {

                if (this.canHandle(reason)) {
                    return this.getFreshMetadata();
                }

                throw reason;
            });
    }

    private canHandle(reason: any): boolean {

        return reason === CacheError.Expired || reason === CacheError.NotFound;
    }

    public getFreshMetadata(): Promise<any> {

        return this.membershipRepository.userMetadata()
            .then(result => this.setToCache(result));
    }

    public buildCacheKey(): string {

        return `${this.cacheKey}.${Utils.getCulture()}.${Utils.getWebsiteId()}`;
    }

    public invalidateCache(): Promise<void> {

        return this.cacheProvider.defaultCache.clear(this.buildCacheKey());
    }

    private getFromCache(): Promise<any> {

        var composedKey = this.buildCacheKey();
        return this.cacheProvider.defaultCache.get<any>(composedKey);
    }

    private setToCache(cart: any): Promise<any> {

        var composedKey = this.buildCacheKey();
        return this.cacheProvider.defaultCache.set(composedKey, cart, this.cachePolicy);
    }
}
