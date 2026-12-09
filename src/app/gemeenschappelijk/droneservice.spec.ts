import { TestBed } from '@angular/core/testing';
import { Droneservice } from './droneservice';

describe('Droneservice', () => {
  let service: Droneservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Droneservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
