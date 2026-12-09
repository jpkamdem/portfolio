import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HobbyContainer } from './hobby-container';

describe('HobbyContainer', () => {
  let component: HobbyContainer;
  let fixture: ComponentFixture<HobbyContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HobbyContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(HobbyContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
