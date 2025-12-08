import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuarioIndex } from './usuario-index/usuario-index';
import { UsuarioLogin } from './usuario-login/usuario-login';


const routes: Routes = [
  {path: "login", component: UsuarioLogin},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsuarioRoutingModule { }
