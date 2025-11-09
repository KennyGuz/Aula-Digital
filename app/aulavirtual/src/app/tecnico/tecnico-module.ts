import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TecnicoRoutingModule } from './tecnico-routing-module';
import { TecnicoIndex } from './tecnico-index/tecnico-index';
import { TecnicoDetalle } from './tecnico-detalle/tecnico-detalle';


@NgModule({
  declarations: [
    TecnicoIndex,
    TecnicoDetalle
  ],
  imports: [
    CommonModule,
    TecnicoRoutingModule
  ]
})
export class TecnicoModule { }
