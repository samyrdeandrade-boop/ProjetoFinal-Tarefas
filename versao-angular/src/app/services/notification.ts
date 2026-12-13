import { Injectable, signal } from '@angular/core';

import {
    Notification as NotificationModel,
    NotificationMode,
    NotificationAction,
    NotificationType
} from '../models/notification';

import { TaskAction } from '../models/task';

import taskMessages from '../data/messages';

const STORAGE_KEY = 'taskflow-pro-angular-notification-mode';

const MODES: NotificationMode[] = [
    'professional',
    'fun',
    'silent'
];

const TYPES: Record<NotificationAction, NotificationType> = {

    created: {
        title: 'Tarefa criada!',
        icon: '+',
        color: 'success'
    },

    edited: {
        title: 'Tarefa atualizada!',
        icon: '✎',
        color: 'info'
    },

    deleted: {
        title: 'Tarefa excluída!',
        icon: '−',
        color: 'info'
    },

    moved: {
        title: 'Tarefa movimentada!',
        icon: '↔',
        color: 'warning'
    },

    completed: {
        title: 'Tarefa concluída!',
        icon: '✓',
        color: 'success'
    },

    allCompleted: {
        title: 'Todas as tarefas concluídas!',
        icon: '🏆',
        color: 'achievement'
    },

    error: {
        title: 'Atenção!',
        icon: '!',
        color: 'error'
    }

};

@Injectable({
    providedIn: 'root'
})
export class Notification {

    // ESTADO DAS PREFERÊNCIAS

    private readonly modeState =
        signal<NotificationMode>('professional');

    readonly mode = this.modeState.asReadonly();

    // ESTADO DAS NOTIFICAÇÕES

    private readonly notificationState =
        signal<NotificationModel[]>([]);

    readonly notifications =
        this.notificationState.asReadonly();

    private readonly lastMessages:
        Record<string, string> = {};

    private nextId = 1;

    constructor() {
        this.loadPreferences();
    }

    // RECUPERAR PREFERÊNCIAS

    private loadPreferences(): void {

        try {

            const savedMode = localStorage.getItem(
                STORAGE_KEY
            ) as NotificationMode | null;

            if (savedMode && MODES.includes(savedMode)) {

                this.modeState.set(savedMode);

            }

        } catch (error) {

            console.error(error);

            this.notifyError(
                'Não foi possível recuperar suas preferências.'
            );

        }

    }

    // ADICIONAR NOTIFICAÇÃO

    private addNotification(
        action: NotificationAction,
        message: string
    ): void {

        const notification: NotificationModel = {

            id: this.nextId++,

            action,

            message,

            ...TYPES[action]

        };

        this.notificationState.update(previous => [
            ...previous,
            notification
        ]);

    }

    // MENSAGENS MOTIVACIONAIS

    notifyTask(action: TaskAction): void {

        const mode = this.mode();

        if (mode === 'silent') return;

        const messages = taskMessages[mode][action];

        if (!messages?.length) return;

        const key = `${mode}-${action}`;

        const available = messages.filter(
            message => message !== this.lastMessages[key]
        );

        const options = available.length
            ? available
            : messages;

        const index = Math.floor(
            Math.random() * options.length
        );

        const message = options[index];

        this.lastMessages[key] = message;

        this.addNotification(action, message);

    }

    // NOTIFICAÇÕES DE ERRO

    notifyError(message: string): void {

        this.addNotification('error', message);

    }

    // REMOVER NOTIFICAÇÃO

    dismiss(id: number): void {

        this.notificationState.update(previous =>
            previous.filter(item => item.id !== id)
        );

    }

    // ALTERAR PREFERÊNCIAS

    changeMode(newMode: NotificationMode): void {

        if (!MODES.includes(newMode)) return;

        try {

            localStorage.setItem(
                STORAGE_KEY,
                newMode
            );

            this.modeState.set(newMode);

            if (newMode === 'silent') {

                this.notificationState.update(previous =>
                    previous.filter(
                        item => item.action === 'error'
                    )
                );

            }

        } catch (error) {

            console.error(error);

            this.notifyError(
                'Não foi possível guardar suas preferências.'
            );

        }

    }
}