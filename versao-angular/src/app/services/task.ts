import { Injectable, signal, computed } from '@angular/core';

import {
    Task as TaskModel,
    TaskStatus,
    TaskPriority,
    TaskAction,
    TaskResult,
    PRIORITY_ORDER
} from '../models/task';

const STORAGE_KEY = 'taskflow-pro-angular-tasks';

@Injectable({
    providedIn: 'root'
})
export class Task {

    // ESTADO DAS TAREFAS

    private readonly taskState = signal<TaskModel[] | null>(
        this.loadTasks()
    );

    readonly tasks = this.taskState.asReadonly();

    readonly storageAvailable = computed(
        () => this.tasks() !== null
    );

    // PESQUISA E FILTROS

    readonly searchTerm = signal('');

    readonly priorityFilter = signal<TaskPriority | 'all'>('all');

    readonly statusFilter = signal<TaskStatus | 'all'>('all');

    // INDICADORES

    readonly totalTasks = computed(
        () => this.tasks()?.length ?? 0
    );

    readonly todoTasks = computed(
        () => (this.tasks() ?? [])
            .filter(task => task.status === 'todo').length
    );

    readonly progressTasks = computed(
        () => (this.tasks() ?? [])
            .filter(task => task.status === 'progress').length
    );

    readonly completedTasks = computed(
        () => (this.tasks() ?? [])
            .filter(task => task.status === 'completed').length
    );

    // NORMALIZAÇÃO DO TEXTO

    private normalizeText(text: string): string {
        return String(text ?? '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }

    // FILTROS ATIVOS

    readonly hasFilters = computed(() =>
        this.normalizeText(this.searchTerm()) !== '' ||
        this.priorityFilter() !== 'all'
    );

    // PESQUISA, FILTROS E ORDENAÇÃO

    readonly filteredTasks = computed(() => {

        const search = this.normalizeText(this.searchTerm());

        return (this.tasks() ?? [])
            .filter(task => {

                const matchesSearch =
                    this.normalizeText(task.title).includes(search) ||
                    this.normalizeText(task.description).includes(search);

                const matchesPriority =
                    this.priorityFilter() === 'all' ||
                    task.priority === this.priorityFilter();

                const matchesStatus =
                    this.statusFilter() === 'all' ||
                    task.status === this.statusFilter();

                return matchesSearch &&
                       matchesPriority &&
                       matchesStatus;
            })
            .sort((a, b) =>
                PRIORITY_ORDER[a.priority] -
                PRIORITY_ORDER[b.priority]
            );
    });

    // RECUPERAR TAREFAS

    private loadTasks(): TaskModel[] | null {

        try {

            const savedTasks = localStorage.getItem(STORAGE_KEY);

            if (savedTasks === null) {
                return [];
            }

            const parsedTasks = JSON.parse(savedTasks);

            if (!Array.isArray(parsedTasks)) {
                throw new Error('Formato de dados inválido.');
            }

            return parsedTasks;

        } catch (error) {

            console.error('Erro ao recuperar tarefas:', error);

            return null;
        }
    }

    // VERIFICAR CONCLUSÃO DE TODAS AS TAREFAS

    private areAllTasksCompleted(taskList: TaskModel[]): boolean {

        return taskList.length > 0 &&
            taskList.every(task => task.status === 'completed');
    }

    // PERSISTÊNCIA E ATUALIZAÇÃO

    private updateTasks(
        updatedTasks: TaskModel[],
        action: TaskAction
    ): TaskResult {

        const currentTasks = this.tasks();

        if (currentTasks === null) {
            return {
                success: false,
                error: 'O armazenamento não está disponível.'
            };
        }

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedTasks)
            );

        } catch (error) {

            console.error('Erro ao guardar tarefas:', error);

            return {
                success: false,
                error: 'Não foi possível guardar as alterações. Tente novamente.'
            };
        }

        const wasCompleted =
            this.areAllTasksCompleted(currentTasks);

        const isCompleted =
            this.areAllTasksCompleted(updatedTasks);

        let notificationAction = action;

        if (
            (action === 'completed' || action === 'created') &&
            !wasCompleted &&
            isCompleted
        ) {
            notificationAction = 'allCompleted';
        }

        this.taskState.set(updatedTasks);

        return {
            success: true,
            action: notificationAction
        };
    }

    // LOCALIZAR TAREFA

    getTaskById(taskId: string): TaskModel | undefined {

        return this.tasks()?.find(task => task.id === taskId);
    }

    // CRIAÇÃO E EDIÇÃO

    saveTask(task: TaskModel): TaskResult {

        const currentTasks = this.tasks();

        if (currentTasks === null) {
            return {
                success: false,
                error: 'O armazenamento não está disponível.'
            };
        }

        const previousTask = this.getTaskById(task.id);

        let updatedTasks: TaskModel[];

        let action: TaskAction = 'created';

        if (previousTask) {

            updatedTasks = currentTasks.map(item =>
                item.id === task.id ? task : item
            );

            action = 'edited';

            if (
                previousTask.status !== 'completed' &&
                task.status === 'completed'
            ) {
                action = 'completed';
            }

        } else {

            updatedTasks = [...currentTasks, task];
        }

        return this.updateTasks(updatedTasks, action);
    }

    // EXCLUSÃO

    deleteTask(taskId: string): TaskResult {

        const currentTasks = this.tasks();

        if (currentTasks === null) {
            return {
                success: false,
                error: 'O armazenamento não está disponível.'
            };
        }

        if (!this.getTaskById(taskId)) {
            return { success: false };
        }

        const updatedTasks = currentTasks.filter(
            task => task.id !== taskId
        );

        return this.updateTasks(updatedTasks, 'deleted');
    }

    // MOVIMENTAÇÃO

    moveTask(taskId: string, newStatus: TaskStatus): TaskResult {

        const currentTasks = this.tasks();

        if (currentTasks === null) {
            return {
                success: false,
                error: 'O armazenamento não está disponível.'
            };
        }

        const validStatuses: TaskStatus[] = [
            'todo',
            'progress',
            'completed'
        ];

        if (!validStatuses.includes(newStatus)) {
            return { success: false };
        }

        const task = this.getTaskById(taskId);

        if (!task || task.status === newStatus) {
            return { success: false };
        }

        const updatedTasks = currentTasks.map(item =>
            item.id === taskId
                ? { ...item, status: newStatus }
                : item
        );

        const action: TaskAction = newStatus === 'completed'
            ? 'completed'
            : 'moved';

        return this.updateTasks(updatedTasks, action);
    }
}