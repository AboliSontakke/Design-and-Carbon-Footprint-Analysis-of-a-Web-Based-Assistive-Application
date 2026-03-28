import { TestBed } from '@angular/core/testing';
import { CarbonMonitorService } from './carbon-monitor';

describe('CarbonMonitor', () => {
  let service: CarbonMonitorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarbonMonitorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
