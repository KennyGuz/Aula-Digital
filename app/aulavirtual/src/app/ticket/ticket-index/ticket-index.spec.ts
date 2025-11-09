import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketIndex } from './ticket-index';

describe('TicketIndex', () => {
  let component: TicketIndex;
  let fixture: ComponentFixture<TicketIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TicketIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
