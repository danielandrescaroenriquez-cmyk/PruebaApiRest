import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearProductoPage } from './crear-producto-page';

describe('CrearProductoPage', () => {
  let component: CrearProductoPage;
  let fixture: ComponentFixture<CrearProductoPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearProductoPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearProductoPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
