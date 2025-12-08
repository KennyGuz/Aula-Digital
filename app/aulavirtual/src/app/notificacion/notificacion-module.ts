import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotificacionRoutingModule } from './notificacion-routing-module';
import { NotificacionIndex } from './notificacion-index/notificacion-index';
import { NotificacionDetalle } from './notificacion-detalle/notificacion-detalle';


@NgModule({
  declarations: [
    NotificacionIndex,
    NotificacionDetalle
  ],
  imports: [
    CommonModule,
    NotificacionRoutingModule
  ]
})
export class NotificacionModule { }
