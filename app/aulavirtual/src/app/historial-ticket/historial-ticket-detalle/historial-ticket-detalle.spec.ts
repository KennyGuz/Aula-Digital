import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistorialTicketDetalle } from './historial-ticket-detalle';

describe('HistorialTicketDetalle', () => {
  let component: HistorialTicketDetalle;
  let fixture: ComponentFixture<HistorialTicketDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HistorialTicketDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistorialTicketDetalle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
