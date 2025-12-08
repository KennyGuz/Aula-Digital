import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificacionIndex } from './notificacion-index';

describe('NotificacionIndex', () => {
  let component: NotificacionIndex;
  let fixture: ComponentFixture<NotificacionIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NotificacionIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotificacionIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
