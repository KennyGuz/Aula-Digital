import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketHistorial } from './ticket-historial';

describe('TicketHistorial', () => {
  let component: TicketHistorial;
  let fixture: ComponentFixture<TicketHistorial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TicketHistorial]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketHistorial);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
