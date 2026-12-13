import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskForm } from './task-form';
import { mockDialog } from '../../testing/dialog.mock';

describe('TaskForm', () => {

    let component: TaskForm;
    let fixture: ComponentFixture<TaskForm>;

    beforeEach(async () => {

        mockDialog();

        await TestBed.configureTestingModule({
            imports: [TaskForm],
        }).compileComponents();

        fixture = TestBed.createComponent(TaskForm);
        component = fixture.componentInstance;

        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});