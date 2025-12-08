import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TicketIndex } from './ticket-index/ticket-index';
import { TicketDetalle } from './ticket-detalle/ticket-detalle';
import { TicketForm } from './ticket-form/ticket-form';
import { TicketPendiente } from './ticket-pendiente/ticket-pendiente';
import { TicketHistorial } from './ticket-historial/ticket-historial';

const routes: Routes = [
  {path: "ticket", component: TicketIndex},
  {path: "ticket/pendiente", component: TicketPendiente},
  {path: "ticket/create", component: TicketForm},
  {path: "ticket/:id", component: TicketDetalle},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TicketRoutingModule { }
