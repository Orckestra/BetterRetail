import type { IHandlebarsLocalization } from './IHandlebarsLocalization';

Handlebars.registerHelper('localize', function(categoryName, keyName) {
    var value = (<IHandlebarsLocalization>Handlebars).localizationProvider.handleBarsHelper_localize(categoryName, keyName);
    return new Handlebars.SafeString(value);
});
