import type { IController } from '../Mvc/IController';
import type { IControllerContext } from '../Mvc/IControllerContext';
import { ComposerClient } from '../Mvc/ComposerClient';
import { Controller } from '../Mvc/Controller';
import { ControllerFactory } from '../Mvc/ControllerFactory';
import { ControllerRegistry } from '../Mvc/ControllerRegistry';

export class LazyController extends Controller {
public initialize() {
  super.initialize();
  this.loadContent();
}

public loadContent() {
  let request = this.context.container.data('request');
  if (request) {
    ComposerClient.post('/api/function/body', request).then((payload) => {
      this.replaceContent(payload);
    });
  }
}

private replaceContent(newContent: string) {
  var controllerRegistry: ControllerRegistry = new ControllerRegistry(),
    controller: IController;

  let newHtml = $(newContent);
  this.context.container.replaceWith(newHtml);

  var blades = newHtml.find('[data-oc-controller]').addBack('[data-oc-controller]'),
    controllers: IController[] = [];

  blades.each((index: number, item: HTMLElement) => {

    var bladeName: string = item.getAttribute('data-oc-controller'),
      context: IControllerContext;

    if (controllerRegistry.isRegistered(bladeName)) {
      context = {
        container: $(item),
        dataItemId: item.getAttribute('data-item-id'),
        templateName: bladeName,
        viewModel: JSON.parse(item.getAttribute('data-context') || window[item.getAttribute('data-context-var')] || '{}'),
        window: window
      };

      controller = ControllerFactory.createController({
        controllerName: bladeName,
        context: context,
        eventHub: this.eventHub,
        composerContext: this.composerContext,
        composerConfiguration: this.composerConfiguration
      });

      controller.initialize();
      controllers.push(controller);
    }
  });

  $(window).on('beforeunload', () => {
    controllers.forEach(controller => controller.dispose());
  });
}
  }
