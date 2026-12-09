import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkillContainer } from './skill-container';

describe('SkillContainer', () => {
  let component: SkillContainer;
  let fixture: ComponentFixture<SkillContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
