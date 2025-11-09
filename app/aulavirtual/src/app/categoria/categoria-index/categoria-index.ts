import { Component, signal } from '@angular/core';
import { CategoriaModel } from '../../share/models/CategoriaModel';
import { CategoriaService } from '../../share/services/api/categotia.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categoria-index',
  standalone: false,
  templateUrl: './categoria-index.html',
  styleUrl: './categoria-index.css',
})
export class CategoriaIndex {
   datos = signal<CategoriaModel[]>([]);
   numero = 0 
  constructor(private vjService: CategoriaService, 
    private router: Router){
      this.listTickets()
    }

  listTickets(){
    this.vjService.get().subscribe((respuesta: CategoriaModel[]) => {
      console.log(respuesta);
      this.datos.set(respuesta);
    })
  }

  detalle(id: number){
    this.router.navigate(['/categoria', id]);
  }
  
  
}
