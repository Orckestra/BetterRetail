import { AnalyticsPlugin } from '../../../Typescript/Composer.Analytics/Analytics/AnalyticsPlugin';

(() => {

    'use strict';

    describe('WHEN a date is given in any format', () => {
        it('SHOULD convert to yyyy-mm-dd', () => {
            // assemble
            var plugin = new AnalyticsPlugin();
            var date = 'Fri Sep 22,2016';

            // act -- send to formatDate
            var formattedDate = plugin.formatDate(date);

            // assert -- does it match
            expect(formattedDate).toEqual('2016-09-22');
        });
    });
})();
