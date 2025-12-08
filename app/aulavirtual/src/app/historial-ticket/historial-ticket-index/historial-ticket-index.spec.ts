import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistorialTicketIndex } from './historial-ticket-index';

describe('HistorialTicketIndex', () => {
  let component: HistorialTicketIndex;
  let fixture: ComponentFixture<HistorialTicketIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HistorialTicketIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistorialTicketIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
