namespace Orckestra.Composer {
    export interface IPlugin {
        initialize(window: Window, document: HTMLDocument): void;
    }

    export type PluginClass = { prototype: IPlugin };
}
