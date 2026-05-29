import { TestBed } from '@angular/core/testing';

import { ProductosPython } from './productos-python';

describe('ProductosPython', () => {
  let service: ProductosPython;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductosPython);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
