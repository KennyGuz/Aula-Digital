import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TecnicoIndex } from './tecnico-index/tecnico-index';
import { TecnicoDetalle } from './tecnico-detalle/tecnico-detalle';
import { TecnicoForm } from './tecnico-form/tecnico-form';

const routes: Routes = [
    {path: "tecnico", component: TecnicoIndex},
    {path: "tecnico/create", component: TecnicoForm},
    {path: "tecnico/update/:id", component: TecnicoForm},      
    {path: "tecnico/:id", component: TecnicoDetalle},
    
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TecnicoRoutingModule { }
