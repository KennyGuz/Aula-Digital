import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsignacionIndex } from './asignacion-index/asignacion-index';
import { AsignacionPendiente } from './asignacion-pendiente/asignacion-pendiente';
import { AsignacionManual } from './asignacion-manual/asignacion-manual';
import { AsignacionDetalle } from './asignacion-detalle/asignacion-detalle';

const routes: Routes = [
  { path: 'asignacion', component: AsignacionIndex },
  { path: 'asignacion/pendiente', component: AsignacionPendiente },
  { path: 'asignacion/manual', component: AsignacionManual },
  { path: 'asignacion/:id', component: AsignacionDetalle },
//  { path: 'asignacion/:id', component: AsignacionIndex },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AsignacionRoutingModule { }
