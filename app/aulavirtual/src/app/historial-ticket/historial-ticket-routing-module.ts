import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HistorialTicketIndex } from './historial-ticket-index/historial-ticket-index';
import { HistorialTicketDetalle } from './historial-ticket-detalle/historial-ticket-detalle';

const routes: Routes = [
  {path: "historialticket", component: HistorialTicketIndex},
  {path: "historialticket/:id", component: HistorialTicketDetalle},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistorialTicketRoutingModule { }
