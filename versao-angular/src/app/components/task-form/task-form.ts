import { Component, input, output, computed } from '@angular/core';

import {
    Task,
    TaskPriority,
    TaskStatus
} from '../../models/task';

import { Modal } from '../modal/modal';

@Component({
    selector: 'app-task-form',
    standalone: true,
    imports: [Modal],
    templateUrl: './task-form.html',
    styleUrl: './task-form.css',
    host: {
        style: 'display: contents'
    }
})
export class TaskForm {

    readonly task = input<Task | undefined>();

    readonly save = output<Task>();

    readonly close = output<void>();

    readonly isEditing = computed(
        () => Boolean(this.task())
    );

    // GERAR IDENTIFICADOR

    private generateTaskId(): string {

        if (typeof crypto.randomUUID === 'function') {
            return crypto.randomUUID();
        }

        return Array.from(
            crypto.getRandomValues(new Uint8Array(16)),
            byte => byte.toString(16).padStart(2, '0')
        ).join('');
    }

    // VALIDAÇÃO E ENVIO DO FORMULÁRIO

    handleSubmit(event: Event): void {

        event.preventDefault();

        const form = event.currentTarget as HTMLFormElement;

        const formData = new FormData(form);

        const title = String(
            formData.get('title') ?? ''
        ).trim();

        if (!title) {

            const input = form.elements.namedItem(
                'title'
            ) as HTMLInputElement;

            input.setCustomValidity(
                'Informe o título da tarefa.'
            );

            input.reportValidity();

            return;
        }

        const updatedTask: Task = {

            id: this.task()?.id ?? this.generateTaskId(),

            title,

            description: String(
                formData.get('description') ?? ''
            ).trim(),

            priority: formData.get('priority') as TaskPriority,

            status: formData.get('status') as TaskStatus

        };

        this.save.emit(updatedTask);
    }

    clearValidation(input: HTMLInputElement): void {

        input.setCustomValidity('');

    }
}