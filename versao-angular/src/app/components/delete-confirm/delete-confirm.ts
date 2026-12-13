import { Component, input, output } from '@angular/core';

import { Task } from '../../models/task';
import { Modal } from '../modal/modal';
import { ActionIcon } from '../action-icon/action-icon';

@Component({
    selector: 'app-delete-confirm',
    standalone: true,
    imports: [Modal, ActionIcon],
    templateUrl: './delete-confirm.html',
    styleUrl: './delete-confirm.css',
    host: {
        style: 'display: contents'
    }
})
export class DeleteConfirm {

    readonly task = input.required<Task>();

    readonly confirm = output<string>();

    readonly close = output<void>();

}