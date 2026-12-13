import {
    Component,
    computed,
    inject,
    output
} from '@angular/core';

import { Task as TaskService } from '../../services/task';
import { Task, TaskStatus } from '../../models/task';
import { KanbanColumn } from '../kanban-column/kanban-column';
import { TaskDrag } from '../../directives/task-drag';

@Component({
    selector: 'app-kanban-board',
    standalone: true,
    imports: [KanbanColumn, TaskDrag],
    templateUrl: './kanban-board.html',
    styleUrl: './kanban-board.css',
    host: {
        style: 'display: contents'
    }
})
export class KanbanBoard {

    readonly taskService = inject(TaskService);

    readonly edit = output<Task>();
    readonly delete = output<Task>();
    readonly details = output<Task>();

    readonly move = output<{
        taskId: string;
        status: TaskStatus;
    }>();

    readonly columns: {
        title: string;
        status: TaskStatus;
    }[] = [
        { title: 'Por Fazer', status: 'todo' },
        { title: 'Em Progresso', status: 'progress' },
        { title: 'Concluídas', status: 'completed' }
    ];

    readonly visibleColumns = computed(() =>

        this.columns.filter(column =>
            this.taskService.statusFilter() === 'all' ||
            column.status === this.taskService.statusFilter()
        )

    );

    readonly tasksByStatus = computed(() => {

        const tasks = this.taskService.filteredTasks();

        return {
            todo: tasks.filter(task => task.status === 'todo'),

            progress: tasks.filter(task => task.status === 'progress'),

            completed: tasks.filter(task => task.status === 'completed')
        };

    });
}