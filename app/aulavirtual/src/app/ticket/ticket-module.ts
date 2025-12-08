import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TicketRoutingModule } from './ticket-routing-module';
import { TicketIndex } from './ticket-index/ticket-index';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDialogModule } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { TicketDetalle } from './ticket-detalle/ticket-detalle';
import { A11yModule } from "@angular/cdk/a11y";
import { TicketForm } from './ticket-form/ticket-form';
import { TicketPendiente } from './ticket-pendiente/ticket-pendiente';
import { TicketHistorial } from './ticket-historial/ticket-historial';
import { TicketHistorialDetalle } from './ticket-historial-detalle/ticket-historial-detalle';

@NgModule({
  declarations: [
    TicketIndex,
    TicketDetalle,
    TicketForm,
    TicketPendiente,
    TicketHistorial,
    TicketHistorialDetalle
  ],
  imports: [
    CommonModule,
    MatMenuModule,
    MatInputModule,
    MatSelectModule,
    MatGridListModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatChipsModule,
    MatBadgeModule,
    MatDialogModule,
    MatRadioModule,
    MatDividerModule,
    MatTooltipModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    TicketRoutingModule,
    A11yModule
]
})
export class TicketModule { }
