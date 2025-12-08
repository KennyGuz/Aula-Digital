import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketPendiente } from './ticket-pendiente';

describe('TicketPendiente', () => {
  let component: TicketPendiente;
  let fixture: ComponentFixture<TicketPendiente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TicketPendiente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketPendiente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
