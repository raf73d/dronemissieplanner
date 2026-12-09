import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Dronespecificaties } from './dronespecificaties';

describe('Dronespecificaties', () => {
  let component: Dronespecificaties;
  let fixture: ComponentFixture<Dronespecificaties>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dronespecificaties],
    }).compileComponents();

    fixture = TestBed.createComponent(Dronespecificaties);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
