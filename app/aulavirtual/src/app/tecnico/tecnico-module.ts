import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TecnicoRoutingModule } from './tecnico-routing-module';
import { TecnicoIndex } from './tecnico-index/tecnico-index';
import { TecnicoDetalle } from './tecnico-detalle/tecnico-detalle';
import { TecnicoForm } from './tecnico-form/tecnico-form';
import { MatFormField, MatLabel, MatError, MatInputModule } from "@angular/material/input";
import { MatSelect, MatOption, MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAnchor } from "@angular/material/button";
import { MatCard } from '@angular/material/card';


@NgModule({
  declarations: [
    TecnicoIndex,
    TecnicoDetalle,
    TecnicoForm
  ],
  imports: [
    CommonModule,
    TecnicoRoutingModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatFormField,
    MatCard,
    MatLabel,
    MatError,
    MatSelect,
    MatOption,
    MatAnchor
]
})
export class TecnicoModule { }
