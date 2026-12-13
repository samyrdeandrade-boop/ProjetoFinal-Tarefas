import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TaskDrag } from './task-drag';

@Component({
    standalone: true,
    imports: [TaskDrag],
    template: '<section appTaskDrag></section>'
})
class TestComponent {}

describe('TaskDrag', () => {

    it('should create the directive', () => {
        const fixture = TestBed.createComponent(TestComponent);

        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });

});