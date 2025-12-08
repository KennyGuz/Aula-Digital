import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeModule } from './home/home-module';
import { UsuarioLogin } from './usuario/usuario-login/usuario-login';

const routes: Routes = [
  { path: 'login', component: UsuarioLogin },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
