import {
    Component,
    inject,
    signal,
    computed
} from '@angular/core';

import { Header } from './components/header/header';
import { Dashboard } from './components/dashboard/dashboard';
import { Toolbar } from './components/toolbar/toolbar';
import { KanbanBoard } from './components/kanban-board/kanban-board';
import { TaskForm } from './components/task-form/task-form';
import { TaskDetails } from './components/task-details/task-details';
import { DeleteConfirm } from './components/delete-confirm/delete-confirm';

import { Task as TaskService } from './services/task';

import {
    Task,
    TaskStatus,
    TaskResult
} from './models/task';

// TIPAGEM DOS MODAIS

type ModalState =
    | { type: 'form'; taskId: string | null }
    | { type: 'details'; taskId: string }
    | {
        type: 'delete';
        taskId: string;
        returnToDetails: boolean;
    }
    | null;

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        Header,
        Dashboard,
        Toolbar,
        KanbanBoard,
        TaskForm,
        TaskDetails,
        DeleteConfirm
    ],
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App {

    readonly taskService = inject(TaskService);

    // ESTADO DOS MODAIS

    readonly modal = signal<ModalState>(null);

    readonly selectedTask = computed(() => {

        const taskId = this.modal()?.taskId;

        return taskId
            ? this.taskService.getTaskById(taskId)
            : undefined;

    });

    // ABRIR FORMULÁRIO DE CRIAÇÃO

    openTaskForm(): void {

        if (!this.taskService.storageAvailable()) {

            console.error('O armazenamento não está disponível.');

            return;
        }

        this.modal.set({
            type: 'form',
            taskId: null
        });

    }

    // ABRIR FORMULÁRIO DE EDIÇÃO

    openEditForm(task: Task): void {

        this.modal.set({
            type: 'form',
            taskId: task.id
        });

    }

    // ABRIR DETALHES

    openTaskDetails(task: Task): void {

        this.modal.set({
            type: 'details',
            taskId: task.id
        });

    }

    // ABRIR CONFIRMAÇÃO DE EXCLUSÃO

    openDeleteConfirm(task: Task): void {

        this.modal.set({
            type: 'delete',
            taskId: task.id,
            returnToDetails: this.modal()?.type === 'details'
        });

    }

    // FECHAR MODAL

    closeModal(): void {

        this.modal.set(null);

    }

    // CANCELAR EXCLUSÃO

    cancelDelete(): void {

        const modal = this.modal();

        const task = this.selectedTask();

        if (
            modal?.type === 'delete' &&
            modal.returnToDetails &&
            task
        ) {

            this.openTaskDetails(task);

        } else {

            this.closeModal();

        }

    }

    // TRATAR RESULTADO DAS OPERAÇÕES

    private handleResult(result: TaskResult): boolean {

        if (!result.success) {

            if (result.error) {
                console.error(result.error);
            }

            return false;
        }

        return true;

    }

    // CRIAÇÃO E EDIÇÃO

    saveTask(task: Task): void {

        const result = this.taskService.saveTask(task);

        if (this.handleResult(result)) {

            this.closeModal();

        }

    }

    // EXCLUSÃO

    deleteTask(taskId: string): void {

        const result = this.taskService.deleteTask(taskId);

        if (this.handleResult(result)) {

            this.closeModal();

        }

    }

    // MOVIMENTAÇÃO

    moveTask(event: {
        taskId: string;
        status: TaskStatus;
    }): void {

        const result = this.taskService.moveTask(
            event.taskId,
            event.status
        );

        this.handleResult(result);

    }
}