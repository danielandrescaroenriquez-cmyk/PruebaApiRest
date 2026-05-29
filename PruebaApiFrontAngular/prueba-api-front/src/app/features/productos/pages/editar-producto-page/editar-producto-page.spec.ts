import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarProductoPage } from './editar-producto-page';

describe('EditarProductoPage', () => {
  let component: EditarProductoPage;
  let fixture: ComponentFixture<EditarProductoPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarProductoPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarProductoPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
