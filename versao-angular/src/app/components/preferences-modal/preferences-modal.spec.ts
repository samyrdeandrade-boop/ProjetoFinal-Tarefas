import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreferencesModal } from './preferences-modal';
import { mockDialog } from '../../testing/dialog.mock';

describe('PreferencesModal', () => {

    let component: PreferencesModal;
    let fixture: ComponentFixture<PreferencesModal>;

    beforeEach(async () => {

        mockDialog();

        await TestBed.configureTestingModule({
            imports: [PreferencesModal],
        }).compileComponents();

        fixture = TestBed.createComponent(PreferencesModal);
        component = fixture.componentInstance;

        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});