import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotificacionIndex } from './notificacion-index/notificacion-index';
import { NotificacionDetalle } from './notificacion-detalle/notificacion-detalle';

const routes: Routes = [
  {path: "notificacion", component: NotificacionIndex},
  {path: "notificacion/:id", component: NotificacionDetalle},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NotificacionRoutingModule { }
