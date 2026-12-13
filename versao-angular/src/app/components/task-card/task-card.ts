import {
    Component,
    input,
    output,
    signal,
    ElementRef,
    inject,
    viewChild,
    HostListener
} from '@angular/core';

import { Task, TaskStatus } from '../../models/task';
import { ActionIcon } from '../action-icon/action-icon';

@Component({
    selector: 'app-task-card',
    standalone: true,
    imports: [ActionIcon],
    templateUrl: './task-card.html',
    styleUrl: './task-card.css',
    host: {
        style: 'display: contents'
    }
})
export class TaskCard {

    readonly task = input.required<Task>();

    readonly edit = output<Task>();
    readonly delete = output<Task>();
    readonly details = output<Task>();

    readonly move = output<{
        taskId: string;
        status: TaskStatus;
    }>();

    readonly isMoveOpen = signal(false);

    private readonly element = inject(ElementRef<HTMLElement>);

    private readonly moveButton =
        viewChild<ElementRef<HTMLButtonElement>>('moveButton');

    readonly priorities = {
        high: 'Alta',
        medium: 'Média',
        low: 'Baixa'
    };

    readonly statuses: {
        value: TaskStatus;
        label: string;
    }[] = [
        { value: 'todo', label: 'Por Fazer' },
        { value: 'progress', label: 'Em Progresso' },
        { value: 'completed', label: 'Concluída' }
    ];

    openDetails(): void {

        this.isMoveOpen.set(false);
        this.details.emit(this.task());

    }

    openEdit(): void {

        this.isMoveOpen.set(false);
        this.edit.emit(this.task());

    }

    openDelete(): void {

        this.isMoveOpen.set(false);
        this.delete.emit(this.task());

    }

    toggleMove(): void {

        this.isMoveOpen.update(previous => !previous);

    }

    handleMove(status: TaskStatus): void {

        this.isMoveOpen.set(false);

        this.move.emit({
            taskId: this.task().id,
            status
        });

    }

    @HostListener('document:pointerdown', ['$event'])
    handleOutsideClick(event: PointerEvent): void {

        if (!this.isMoveOpen()) return;

        if (
            event.target instanceof Node &&
            !this.element.nativeElement.contains(event.target)
        ) {
            this.isMoveOpen.set(false);
        }

    }

    @HostListener('document:keydown.escape')
    handleEscape(): void {

        if (!this.isMoveOpen()) return;

        this.isMoveOpen.set(false);
        this.moveButton()?.nativeElement.focus();

    }
}