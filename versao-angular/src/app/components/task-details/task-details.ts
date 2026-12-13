import { Component, input, output } from '@angular/core';

import { Task } from '../../models/task';
import { Modal } from '../modal/modal';
import { ActionIcon } from '../action-icon/action-icon';

@Component({
    selector: 'app-task-details',
    standalone: true,
    imports: [Modal, ActionIcon],
    templateUrl: './task-details.html',
    styleUrl: './task-details.css',
    host: {
        style: 'display: contents'
    }
})
export class TaskDetails {

    readonly task = input.required<Task>();

    readonly close = output<void>();
    readonly edit = output<Task>();
    readonly delete = output<Task>();

    readonly priorities = {
        high: 'Alta',
        medium: 'Média',
        low: 'Baixa'
    };

    readonly statuses = {
        todo: 'Por Fazer',
        progress: 'Em Progresso',
        completed: 'Concluída'
    };
}