import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Filterfunctie } from './filterfunctie';

describe('Filterfunctie', () => {
  let component: Filterfunctie;
  let fixture: ComponentFixture<Filterfunctie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Filterfunctie],
    }).compileComponents();

    fixture = TestBed.createComponent(Filterfunctie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
