import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnicoIndex } from './tecnico-index';

describe('TecnicoIndex', () => {
  let component: TecnicoIndex;
  let fixture: ComponentFixture<TecnicoIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TecnicoIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecnicoIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
