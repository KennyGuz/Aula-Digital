import { NgModule, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategoriaRoutingModule } from './categoria-routing-module';
import { CategoriaIndex } from './categoria-index/categoria-index';
import { CategoriaDetalle } from './categoria-detalle/categoria-detalle';
import { CategoriaService } from '../share/services/api/categotia.service';
import { Router } from '@angular/router';
import { CategoriaModel } from '../share/models/CategoriaModel';


@NgModule({
  declarations: [
    CategoriaIndex,
    CategoriaDetalle
  ],
  imports: [
    CommonModule,
    CategoriaRoutingModule
  ]
})
export class CategoriaModule {}
