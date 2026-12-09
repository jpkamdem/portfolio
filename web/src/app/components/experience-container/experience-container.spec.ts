import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExperienceContainer } from './experience-container';

describe('ExperienceContainer', () => {
  let component: ExperienceContainer;
  let fixture: ComponentFixture<ExperienceContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperienceContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienceContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
