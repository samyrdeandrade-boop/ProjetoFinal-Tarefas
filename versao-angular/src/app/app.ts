import { Component, inject } from '@angular/core';

import { Header } from './components/header/header';
import { Dashboard } from './components/dashboard/dashboard';
import { Toolbar } from './components/toolbar/toolbar';
import { KanbanBoard } from './components/kanban-board/kanban-board';

import { Task as TaskService } from './services/task';
import { TaskStatus } from './models/task';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        Header,
        Dashboard,
        Toolbar,
        KanbanBoard
    ],
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App {

    readonly taskService = inject(TaskService);

    moveTask(event: {
        taskId: string;
        status: TaskStatus;
    }): void {

        const result = this.taskService.moveTask(
            event.taskId,
            event.status
        );

        if (!result.success && result.error) {
            console.error(result.error);
        }

    }
}