import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificacionDetalle } from './notificacion-detalle';

describe('NotificacionDetalle', () => {
  let component: NotificacionDetalle;
  let fixture: ComponentFixture<NotificacionDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NotificacionDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotificacionDetalle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
