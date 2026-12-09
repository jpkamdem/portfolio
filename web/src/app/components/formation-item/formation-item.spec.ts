import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormationItem } from './formation-item';

describe('FormationItem', () => {
  let component: FormationItem;
  let fixture: ComponentFixture<FormationItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormationItem],
    }).compileComponents();

    fixture = TestBed.createComponent(FormationItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
