import {
    Component,
    input,
    output,
    signal,
    computed,
    OnInit,
    OnDestroy
} from '@angular/core';

import { Notification } from '../../models/notification';

@Component({
    selector: 'app-toast',
    standalone: true,
    templateUrl: './toast.html',
    styleUrl: './toast.css',
    host: {
        style: 'display: contents'
    }
})
export class Toast implements OnInit, OnDestroy {

    readonly notification = input.required<Notification>();

    readonly dismiss = output<number>();

    readonly isClosing = signal(false);

    readonly isError = computed(() =>
        this.notification().action === 'error'
    );

    private autoCloseTimer?: ReturnType<typeof setTimeout>;

    private exitTimer?: ReturnType<typeof setTimeout>;

    // FECHAMENTO AUTOMÁTICO

    ngOnInit(): void {

        if (!this.isError()) {

            this.autoCloseTimer = setTimeout(() => {
                this.close();
            }, 4000);

        }

    }

    // ANIMAÇÃO DE SAÍDA

    close(): void {

        if (this.isClosing()) return;

        clearTimeout(this.autoCloseTimer);

        this.isClosing.set(true);

        this.exitTimer = setTimeout(() => {

            this.dismiss.emit(this.notification().id);

        }, 200);

    }

    // LIMPEZA DOS TEMPORIZADORES

    ngOnDestroy(): void {

        clearTimeout(this.autoCloseTimer);

        clearTimeout(this.exitTimer);

    }
}