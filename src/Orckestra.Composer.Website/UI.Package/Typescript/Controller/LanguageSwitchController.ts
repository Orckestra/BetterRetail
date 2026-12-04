import type { ICacheProvider } from '../Cache/ICacheProvider';
import { CacheProvider } from '../Cache/CacheProvider';
import { Controller } from '../Mvc/Controller';

export class LanguageSwitchController extends Controller {

    private languageSwitchEvent: string = 'languageSwitchEvent';
    private cacheProvider: ICacheProvider;

    public initialize() {
        super.initialize();

        this.cacheProvider = CacheProvider.instance();
    }

    public onLanguageSwitch() {
        this.cacheProvider.defaultCache.set(this.languageSwitchEvent, true);
    }
}
