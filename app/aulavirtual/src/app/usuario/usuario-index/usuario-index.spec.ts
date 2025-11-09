import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuarioIndex } from './usuario-index';

describe('UsuarioIndex', () => {
  let component: UsuarioIndex;
  let fixture: ComponentFixture<UsuarioIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UsuarioIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuarioIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
