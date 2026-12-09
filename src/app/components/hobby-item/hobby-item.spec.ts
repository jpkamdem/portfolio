import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HobbyItem } from './hobby-item';

describe('HobbyItem', () => {
  let component: HobbyItem;
  let fixture: ComponentFixture<HobbyItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HobbyItem],
    }).compileComponents();

    fixture = TestBed.createComponent(HobbyItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
