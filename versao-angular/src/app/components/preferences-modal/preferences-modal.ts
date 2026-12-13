import {
    Component,
    inject,
    output
} from '@angular/core';

import {
    Notification as NotificationService
} from '../../services/notification';

import {
    NotificationMode
} from '../../models/notification';

import { Modal } from '../modal/modal';

@Component({
    selector: 'app-preferences-modal',
    standalone: true,
    imports: [Modal],
    templateUrl: './preferences-modal.html',
    styleUrl: './preferences-modal.css',
    host: {
        style: 'display: contents'
    }
})
export class PreferencesModal {

    readonly notificationService =
        inject(NotificationService);

    readonly close = output<void>();

    readonly modes: {
        value: NotificationMode;
        title: string;
        description: string;
    }[] = [

        {
            value: 'professional',
            title: 'Profissional',
            description: 'Mensagens sérias e motivadoras.'
        },

        {
            value: 'fun',
            title: 'Divertido',
            description: 'Motivação com criatividade e bom humor.'
        },

        {
            value: 'silent',
            title: 'Não Perturbe',
            description: 'Uma experiência mais silenciosa.'
        }

    ];

    changeMode(mode: NotificationMode): void {

        this.notificationService.changeMode(mode);

    }
}