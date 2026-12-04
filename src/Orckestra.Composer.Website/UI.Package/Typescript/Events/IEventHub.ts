import type { IEventInformation } from './IEventInformation';
import type { IListener } from './IListener';
import type { ISubscription } from './ISubscription';

/**
 * An event hub for subscribing to and publishing events.
*/
export interface IEventHub {
    /**
     * Subscribe to an event.
     *
     * @param eventName The name of the event to subscribe to.
     * @param listener The listener subscribing to the event.
    */
    subscribe(eventName: string, listener: IListener): ISubscription;

    /**
     * Publishes an event.
     *
     * @param eventName The name of the event to subscribe to.
     * @param eventInformation The information to provide all subscribers when the event is published.
    */
    publish(eventName: string, eventInformation: IEventInformation): void;
}
