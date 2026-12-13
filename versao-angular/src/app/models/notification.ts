import { TaskAction } from './task';

export type NotificationMode =
    | 'professional'
    | 'fun'
    | 'silent';

export type NotificationAction =
    | TaskAction
    | 'error';

export type NotificationColor =
    | 'success'
    | 'info'
    | 'warning'
    | 'achievement'
    | 'error';

export interface Notification {
    id: number;
    action: NotificationAction;
    title: string;
    message: string;
    icon: string;
    color: NotificationColor;
}

export interface NotificationType {
    title: string;
    icon: string;
    color: NotificationColor;
}

export type MotivationalMessages = Record<
    'professional' | 'fun',
    Record<TaskAction, string[]>
>;