import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotFoundView } from './not-found-view';

describe('NotFoundView', () => {
  let component: NotFoundView;
  let fixture: ComponentFixture<NotFoundView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFoundView],
    }).compileComponents();

    fixture = TestBed.createComponent(NotFoundView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
