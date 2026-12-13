import {
    Component,
    input,
    output,
    viewChild,
    ElementRef,
    AfterViewInit,
    OnDestroy
} from '@angular/core';
import { ToastContainer } from '../toast-container/toast-container';

@Component({
    selector: 'app-modal',
    standalone: true,
    imports: [ToastContainer],
    templateUrl: './modal.html',
    styleUrl: './modal.css',
    host: {
        style: 'display: contents'
    }
    
})
export class Modal implements AfterViewInit, OnDestroy {

    readonly titleId = input.required<string>();

    readonly className = input('');

    readonly close = output<void>();

    private readonly dialog =
        viewChild<ElementRef<HTMLDialogElement>>('dialog');

    ngAfterViewInit(): void {

        this.dialog()?.nativeElement.showModal();

    }

    handleCancel(event: Event): void {

        event.preventDefault();

        this.close.emit();

    }

    ngOnDestroy(): void {

        this.dialog()?.nativeElement.close();

    }
}