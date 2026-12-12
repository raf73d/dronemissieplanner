import { TestBed } from '@angular/core/testing';
import { StorageExportService } from './storage-export-service';

describe('StorageExportService', () => {
  let service: StorageExportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StorageExportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
