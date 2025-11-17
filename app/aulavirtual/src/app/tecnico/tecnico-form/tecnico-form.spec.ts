import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnicoForm } from './tecnico-form';

describe('TecnicoForm', () => {
  let component: TecnicoForm;
  let fixture: ComponentFixture<TecnicoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TecnicoForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecnicoForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
