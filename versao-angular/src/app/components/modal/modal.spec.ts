import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Modal } from './modal';
import { mockDialog } from '../../testing/dialog.mock';

describe('Modal', () => {

    let component: Modal;
    let fixture: ComponentFixture<Modal>;

    beforeEach(async () => {

        mockDialog();

        await TestBed.configureTestingModule({
            imports: [Modal],
        }).compileComponents();

        fixture = TestBed.createComponent(Modal);
        component = fixture.componentInstance;

        fixture.componentRef.setInput('titleId', 'test-title');

        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});