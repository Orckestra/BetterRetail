import type { IControllerContext } from '../../Typescript/Mvc/IControllerContext';

export var MockControllerContext: IControllerContext = {
    container: $(),
    dataItemId: 'SomeDataItemId',
    templateName: 'SomeTemplateName',
    viewModel: {},
    window: window
};
