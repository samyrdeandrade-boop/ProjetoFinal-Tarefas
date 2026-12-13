import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteConfirm } from './delete-confirm';
import { mockDialog } from '../../testing/dialog.mock';

describe('DeleteConfirm', () => {

    let component: DeleteConfirm;
    let fixture: ComponentFixture<DeleteConfirm>;

    beforeEach(async () => {

        mockDialog();

        await TestBed.configureTestingModule({
            imports: [DeleteConfirm],
        }).compileComponents();

        fixture = TestBed.createComponent(DeleteConfirm);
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