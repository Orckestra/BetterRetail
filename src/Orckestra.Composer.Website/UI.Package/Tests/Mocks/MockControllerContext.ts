///<reference path='../../Typings/tsd.d.ts' />
///<reference path='../../Typescript/Mvc/IControllerContext.ts' />

namespace Orckestra.Composer {
    'use strict';

    export var MockControllerContext: IControllerContext = {
        container: $(),
        dataItemId: 'SomeDataItemId',
        templateName: 'SomeTemplateName',
        viewModel: {},
        window: window
    };
}
