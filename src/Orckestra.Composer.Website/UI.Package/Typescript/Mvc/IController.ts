import type { IDisposable } from '../System/IDisposable';

export interface IController extends IDisposable {
    /*
     * Initializes a view controller.
     */
    initialize(): void;

    /*
     * Disposes any resources used by a view controller.
     */
    dispose(): void;
}
