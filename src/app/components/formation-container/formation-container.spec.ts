import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormationContainer } from './formation-container';

describe('FormationContainer', () => {
  let component: FormationContainer;
  let fixture: ComponentFixture<FormationContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormationContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(FormationContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
