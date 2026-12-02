/// <reference path='./Mvc/IControllerConfiguration.ts' />
/// <reference path='./Plugins/IPlugin.ts' />

namespace Orckestra.Composer {
    export interface IComposerConfiguration {
        plugins?: PluginClass[];
        paymentProvider?: {
            name: string;
            origin: string;
            profileId: string;
        };
        controllers: IControllerConfiguration[];
    }
}
