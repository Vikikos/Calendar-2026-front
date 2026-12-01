import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoDayModal } from './no-day-modal';

describe('NoDayModal', () => {
  let component: NoDayModal;
  let fixture: ComponentFixture<NoDayModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoDayModal],
    }).compileComponents();

    fixture = TestBed.createComponent(NoDayModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
