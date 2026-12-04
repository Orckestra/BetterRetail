import type { IHandlebarsLocalization } from './IHandlebarsLocalization';

Handlebars.registerHelper('if_localized', function(categoryName, keyName, options) {
    if ((<IHandlebarsLocalization>Handlebars).localizationProvider.handleBarsHelper_isLocalized(categoryName, keyName)) {
        return options.fn(this);
    } else {
        return options.inverse(this);
    }
});
