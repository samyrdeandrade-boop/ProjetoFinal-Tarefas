import {
    Component,
    input,
    inject,
    computed
} from '@angular/core';

import {
    Notification as NotificationService
} from '../../services/notification';

import { Toast } from '../toast/toast';

@Component({
    selector: 'app-toast-container',
    standalone: true,
    imports: [Toast],
    templateUrl: './toast-container.html',
    styleUrl: './toast-container.css',
    host: {
        style: 'display: contents'
    }
})
export class ToastContainer {

    readonly notificationService =
        inject(NotificationService);

    readonly showErrors = input(true);

    readonly inline = input(false);

    readonly errors = computed(() =>

        this.notificationService.notifications().filter(
            item => item.action === 'error'
        )

    );

    readonly messages = computed(() =>

        this.notificationService.notifications().filter(
            item => item.action !== 'error'
        )

    );

    dismiss(id: number): void {

        this.notificationService.dismiss(id);

    }
}