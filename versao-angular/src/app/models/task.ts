export type TaskStatus = 'todo' | 'progress' | 'completed';

export type TaskPriority = 'high' | 'medium' | 'low';

export type TaskAction =
    | 'created'
    | 'edited'
    | 'deleted'
    | 'moved'
    | 'completed'
    | 'allCompleted';

export interface Task {
    id: string;
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
}

export type TaskResult =
    | { success: true; action: TaskAction }
    | { success: false; error?: string };

export const PRIORITY_ORDER: Record<TaskPriority, number> = {
    high: 1,
    medium: 2,
    low: 3
};