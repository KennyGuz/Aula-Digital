import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriaIndex } from './categoria-index/categoria-index';
import { CategoriaDetalle } from './categoria-detalle/categoria-detalle';

const routes: Routes = [
   { path: 'categoria', component: CategoriaIndex },
   { path: 'categoria/:id', component: CategoriaDetalle },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoriaRoutingModule { }
