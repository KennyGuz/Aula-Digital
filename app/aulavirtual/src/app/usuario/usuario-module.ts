import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsuarioRoutingModule } from './usuario-routing-module';
import { UsuarioIndex } from './usuario-index/usuario-index';
import { MatCard, MatCardHeader, MatCardTitle, MatCardContent, MatCardActions } from "@angular/material/card";
import { MatFormField, MatLabel, MatError, MatInputModule } from "@angular/material/input";
import { MatIcon } from "@angular/material/icon";
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { UsuarioLogin } from './usuario-login/usuario-login';


@NgModule({
  declarations: [
    UsuarioIndex,
    UsuarioLogin,

  ],
  imports: [
    CommonModule,
    UsuarioRoutingModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatFormField,
    MatLabel,
    MatError,
    MatIcon,
    MatCardActions
]
})
export class UsuarioModule { }
