import type { IRegionService } from './IRegionService';
import { ComposerClient } from '../Mvc/ComposerClient';

export class RegionService implements IRegionService {

    private _memoizeGetRegions: Function;

    public getRegions(): Promise<any> {

         if (_.isUndefined(this._memoizeGetRegions)) {

            this._memoizeGetRegions = _.memoize(arg => this.getRegionsImpl());
        }

        return this._memoizeGetRegions();
    }

     private getRegionsImpl(): Promise<any> {

        return ComposerClient.get('/api/address/regions');
    }
}
