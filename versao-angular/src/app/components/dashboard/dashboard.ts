import { Component, computed, inject } from '@angular/core';

import { Task } from '../../services/task';
import { TaskStatus } from '../../models/task';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.css',
    host: {
        style: 'display: contents'
    }
})
export class Dashboard {

    readonly taskService = inject(Task);

    readonly indicators = computed(() => [

        {
            label: 'Total de tarefas',
            status: 'total',
            filter: 'all' as const,
            count: this.taskService.totalTasks()
        },
        {
            label: 'Por Fazer',
            status: 'todo',
            filter: 'todo' as const,
            count: this.taskService.todoTasks()
        },
        {
            label: 'Em Progresso',
            status: 'progress',
            filter: 'progress' as const,
            count: this.taskService.progressTasks()
        },
        {
            label: 'Concluídas',
            status: 'completed',
            filter: 'completed' as const,
            count: this.taskService.completedTasks()
        }

    ]);

    changeStatus(status: TaskStatus | 'all'): void {
        this.taskService.statusFilter.set(status);
    }
}