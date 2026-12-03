import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Missiesoverzicht } from './missiesoverzicht';

describe('Missiesoverzicht', () => {
  let component: Missiesoverzicht;
  let fixture: ComponentFixture<Missiesoverzicht>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Missiesoverzicht],
    }).compileComponents();

    fixture = TestBed.createComponent(Missiesoverzicht);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
