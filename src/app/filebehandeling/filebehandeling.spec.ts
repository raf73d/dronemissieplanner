import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Filebehandeling } from './filebehandeling';

describe('Filebehandeling', () => {
  let component: Filebehandeling;
  let fixture: ComponentFixture<Filebehandeling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Filebehandeling],
    }).compileComponents();

    fixture = TestBed.createComponent(Filebehandeling);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
