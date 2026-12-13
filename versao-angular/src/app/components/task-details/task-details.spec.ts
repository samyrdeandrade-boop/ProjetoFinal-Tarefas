import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskDetails } from './task-details';
import { mockDialog } from '../../testing/dialog.mock';

describe('TaskDetails', () => {

    let component: TaskDetails;
    let fixture: ComponentFixture<TaskDetails>;

    beforeEach(async () => {

        mockDialog();

        await TestBed.configureTestingModule({
            imports: [TaskDetails],
        }).compileComponents();

        fixture = TestBed.createComponent(TaskDetails);
        component = fixture.componentInstance;

        fixture.componentRef.setInput('task', {
            id: 'test-1',
            title: 'Tarefa de teste',
            description: 'Descrição de teste',
            priority: 'high',
            status: 'todo'
        });

        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});