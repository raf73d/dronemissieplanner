import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Nieuwemissietoevoegen } from './nieuwemissietoevoegen';

describe('Nieuwemissietoevoegen', () => {
  let component: Nieuwemissietoevoegen;
  let fixture: ComponentFixture<Nieuwemissietoevoegen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nieuwemissietoevoegen],
    }).compileComponents();

    fixture = TestBed.createComponent(Nieuwemissietoevoegen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
