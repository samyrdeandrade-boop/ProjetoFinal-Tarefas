import { Component, input } from '@angular/core';

@Component({
    selector: 'app-action-icon',
    standalone: true,
    templateUrl: './action-icon.html',
    styleUrl: './action-icon.css',
    host: {
        style: 'display: contents'
    }
})
export class ActionIcon {

    readonly type = input.required<'edit' | 'delete' | 'move'>();

}