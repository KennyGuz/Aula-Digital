import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignacionPendiente } from './asignacion-pendiente';

describe('AsignacionPendiente', () => {
  let component: AsignacionPendiente;
  let fixture: ComponentFixture<AsignacionPendiente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AsignacionPendiente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignacionPendiente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
