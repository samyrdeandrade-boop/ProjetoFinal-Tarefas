import { Component, input, output } from '@angular/core';

import { Task, TaskStatus } from '../../models/task';
import { TaskCard } from '../task-card/task-card';

@Component({
    selector: 'app-kanban-column',
    standalone: true,
    imports: [TaskCard],
    templateUrl: './kanban-column.html',
    styleUrl: './kanban-column.css',
    host: {
        style: 'display: contents'
    }
})
export class KanbanColumn {

    readonly title = input.required<string>();
    readonly status = input.required<TaskStatus>();
    readonly tasks = input.required<Task[]>();
    readonly hasFilters = input(false);

    readonly edit = output<Task>();
    readonly delete = output<Task>();
    readonly details = output<Task>();

    readonly move = output<{
        taskId: string;
        status: TaskStatus;
    }>();

}