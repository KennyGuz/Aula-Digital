import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { PageNotFound } from '../share/page-not-found/page-not-found';

const routes: Routes = [
  { path: 'inicio', component: Inicio }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
