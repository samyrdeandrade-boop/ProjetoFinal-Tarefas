import { Component, inject, output } from '@angular/core';

import { Task } from '../../services/task';
import { TaskPriority } from '../../models/task';

@Component({
    selector: 'app-toolbar',
    standalone: true,
    templateUrl: './toolbar.html',
    styleUrl: './toolbar.css',
    host: {
        style: 'display: contents'
    }
})
export class Toolbar {

    readonly taskService = inject(Task);

    readonly newTask = output<void>();

    changeSearch(value: string): void {
        this.taskService.searchTerm.set(value);
    }

    changePriority(value: string): void {
        this.taskService.priorityFilter.set(
            value as TaskPriority | 'all'
        );
    }

    clearSearch(input: HTMLInputElement): void {
        this.taskService.searchTerm.set('');
        input.focus();
    }
}