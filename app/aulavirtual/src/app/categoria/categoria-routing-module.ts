import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriaIndex } from './categoria-index/categoria-index';
import { CategoriaDetalle } from './categoria-detalle/categoria-detalle';
import { CategoriaForm } from './categoria-form/categoria-form';

const routes: Routes = [
   { path: 'categoria', component: CategoriaIndex },
   { path: 'categoria/create', component: CategoriaForm },
   { path: 'categoria/:id', component: CategoriaDetalle },
   { path: 'categoria/update/:id', component: CategoriaForm },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoriaRoutingModule { }
