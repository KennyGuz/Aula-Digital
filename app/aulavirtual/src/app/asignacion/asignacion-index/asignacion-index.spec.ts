import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignacionIndex } from './asignacion-index';

describe('AsignacionIndex', () => {
  let component: AsignacionIndex;
  let fixture: ComponentFixture<AsignacionIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AsignacionIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignacionIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
