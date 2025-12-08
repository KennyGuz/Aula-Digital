import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AsignacionRoutingModule } from './asignacion-routing-module';
import { AsignacionIndex } from './asignacion-index/asignacion-index';
import { AsignacionPendiente } from './asignacion-pendiente/asignacion-pendiente';
import { AsignacionManual } from './asignacion-manual/asignacion-manual';
import { ReactiveFormsModule } from '@angular/forms';
import { AsignacionDetalle } from './asignacion-detalle/asignacion-detalle';


@NgModule({
  declarations: [
    AsignacionIndex,
    AsignacionPendiente,
    AsignacionManual,
    AsignacionDetalle
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AsignacionRoutingModule
  ]
})
export class AsignacionModule { }
