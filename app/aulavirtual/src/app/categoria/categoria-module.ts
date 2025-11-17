import { NgModule, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CategoriaRoutingModule } from './categoria-routing-module';
import { CategoriaIndex } from './categoria-index/categoria-index';
import { CategoriaDetalle } from './categoria-detalle/categoria-detalle';
import { CategoriaService } from '../share/services/api/categotia.service';
import { Router } from '@angular/router';
import { CategoriaModel } from '../share/models/CategoriaModel';
import { CategoriaForm } from './categoria-form/categoria-form';
import { MatFormField, MatLabel, MatError, MatInput, MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCard, MatCardActions } from "@angular/material/card";
import { MatSelect, MatOption } from "@angular/material/select";
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from "@angular/material/button";
import { MatTooltip } from "@angular/material/tooltip";
import { MatIcon } from "@angular/material/icon";



@NgModule({
  declarations: [
    CategoriaIndex,
    CategoriaDetalle,
    CategoriaForm,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    CategoriaRoutingModule,
    MatFormField,
    MatLabel,
    MatError,
    MatCard,
    MatCardActions,
    MatSelect,
    MatOption,
    MatSelectModule,
    MatOptionModule,
    MatCardModule,
    MatButtonModule,
    MatTooltip,
    MatIcon
],
  providers: [CategoriaService

]
})
export class CategoriaModule {}
