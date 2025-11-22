import { TestBed } from '@angular/core/testing';

import { Externos } from './externos';

describe('Externos', () => {
  let service: Externos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Externos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
