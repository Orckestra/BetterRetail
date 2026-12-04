Handlebars.registerHelper('if_lte', function(left, right, options) {
    if (left <= right) {
        return options.fn(this);
    } else {
        return options.inverse(this);
    }
});
