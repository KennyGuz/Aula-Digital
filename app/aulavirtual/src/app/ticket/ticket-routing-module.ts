import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TicketIndex } from './ticket-index/ticket-index';
import { TicketDetalle } from './ticket-detalle/ticket-detalle';
import { TicketForm } from './ticket-form/ticket-form';

const routes: Routes = [
  {path: "ticket", component: TicketIndex},
  {path: "ticket/create", component: TicketForm},
  {path: "ticket/:id", component: TicketDetalle},
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TicketRoutingModule { }
