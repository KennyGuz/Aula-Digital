import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketHistorialDetalle } from './ticket-historial-detalle';

describe('TicketHistorialDetalle', () => {
  let component: TicketHistorialDetalle;
  let fixture: ComponentFixture<TicketHistorialDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TicketHistorialDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketHistorialDetalle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
