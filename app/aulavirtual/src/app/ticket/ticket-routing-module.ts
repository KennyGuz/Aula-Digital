import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TicketIndex } from './ticket-index/ticket-index';
import { TicketDetalle } from './ticket-detalle/ticket-detalle';

const routes: Routes = [
  {path: "ticket", component: TicketIndex},
  {path: "ticket/:id", component: TicketDetalle}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TicketRoutingModule { }
