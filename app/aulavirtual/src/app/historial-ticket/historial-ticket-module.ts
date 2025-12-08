import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HistorialTicketRoutingModule } from './historial-ticket-routing-module';
import { HistorialTicketIndex } from './historial-ticket-index/historial-ticket-index';
import { MatIcon } from "@angular/material/icon";
import { MatAnchor } from "@angular/material/button";
import { HistorialTicketDetalle } from './historial-ticket-detalle/historial-ticket-detalle';
import { MatCard } from "@angular/material/card";


@NgModule({
  declarations: [
    HistorialTicketIndex,
    HistorialTicketDetalle
  ],
  imports: [
    CommonModule,
    HistorialTicketRoutingModule,
    MatIcon,
    MatAnchor,
    MatCard
]
})
export class HistorialTicketModule { }
