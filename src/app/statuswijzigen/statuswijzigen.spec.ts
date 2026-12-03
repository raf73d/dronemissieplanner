import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Statuswijzigen } from './statuswijzigen';

describe('Statuswijzigen', () => {
  let component: Statuswijzigen;
  let fixture: ComponentFixture<Statuswijzigen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Statuswijzigen],
    }).compileComponents();

    fixture = TestBed.createComponent(Statuswijzigen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
