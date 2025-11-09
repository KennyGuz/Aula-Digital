import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AsignacionRoutingModule } from './asignacion-routing-module';
import { AsignacionIndex } from './asignacion-index/asignacion-index';


@NgModule({
  declarations: [
    AsignacionIndex
  ],
  imports: [
    CommonModule,
    AsignacionRoutingModule
  ]
})
export class AsignacionModule { }
