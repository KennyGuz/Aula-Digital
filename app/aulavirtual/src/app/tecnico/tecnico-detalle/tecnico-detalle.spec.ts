import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnicoDetalle } from './tecnico-detalle';

describe('TecnicoDetalle', () => {
  let component: TecnicoDetalle;
  let fixture: ComponentFixture<TecnicoDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TecnicoDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecnicoDetalle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
