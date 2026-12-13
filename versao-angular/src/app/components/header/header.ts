import {
    Component,
    signal,
    computed,
    output,
    OnDestroy
} from '@angular/core';

@Component({
    selector: 'app-header',
    standalone: true,
    templateUrl: './header.html',
    styleUrl: './header.css',
    host: {
        style: 'display: contents'
    }
})
export class Header implements OnDestroy {

    readonly openPreferences = output<void>();

    readonly now = signal(new Date());

    private readonly interval = setInterval(() => {
        this.now.set(new Date());
    }, 1000);

    readonly time = computed(() =>
        this.now().toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        })
    );

    readonly date = computed(() =>
        this.now().toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    );

    ngOnDestroy(): void {
        clearInterval(this.interval);
    }
}