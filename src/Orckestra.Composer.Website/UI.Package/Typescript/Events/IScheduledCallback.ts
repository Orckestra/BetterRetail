export interface IScheduledCallback {

    (data: any): Promise<any>;
}
