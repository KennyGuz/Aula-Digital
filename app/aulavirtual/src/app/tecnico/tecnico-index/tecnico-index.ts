import { Component, signal } from '@angular/core';
import { TecnicoModel } from '../../share/models/TecnicoModel';
import { UsuarioService } from '../../share/services/api/usuario.service';
import { Router } from '@angular/router';
import { UsuarioModel } from '../../share/models/UsuarioModel';

@Component({
  selector: 'app-tecnico-index',
  standalone: false,
  templateUrl: './tecnico-index.html',
  styleUrl: './tecnico-index.css',
})
export class TecnicoIndex {
  datos = signal<UsuarioModel[]>([]);

  constructor(private vjService: UsuarioService, 
    private router: Router){
      this.listTickets()
    }

  listTickets(){
    this.vjService.get().subscribe((respuesta: UsuarioModel[]) => {
      var lista = respuesta.filter(x => x.rol == "Tecnico");
      console.log(lista);
      this.datos.set(lista);
    })
  }

  detalle(id: number){
    this.router.navigate(['/usuario', id]);
  }
}
