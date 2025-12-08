import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignacionManual } from './asignacion-manual';

describe('AsignacionManual', () => {
  let component: AsignacionManual;
  let fixture: ComponentFixture<AsignacionManual>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AsignacionManual]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignacionManual);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
