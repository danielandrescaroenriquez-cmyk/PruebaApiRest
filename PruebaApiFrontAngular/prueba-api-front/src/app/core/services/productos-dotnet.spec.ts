import { TestBed } from '@angular/core/testing';

import { ProductosDotnet } from './productos-dotnet';

describe('ProductosDotnet', () => {
  let service: ProductosDotnet;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductosDotnet);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
