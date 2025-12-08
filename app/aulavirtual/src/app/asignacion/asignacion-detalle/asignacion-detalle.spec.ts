import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignacionDetalle } from './asignacion-detalle';

describe('AsignacionDetalle', () => {
  let component: AsignacionDetalle;
  let fixture: ComponentFixture<AsignacionDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AsignacionDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignacionDetalle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
