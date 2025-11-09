import { Component, inject, signal } from '@angular/core';
import { UsuarioModel } from '../../share/models/UsuarioModel';
import { UsuarioService } from '../../share/services/api/usuario.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-tecnico-detalle',
  standalone: false,
  templateUrl: './tecnico-detalle.html',
  styleUrl: './tecnico-detalle.css',
})
export class TecnicoDetalle {
  // Signal para almacenar los datos del videojuego
  categoria = "";
  datos = signal<UsuarioModel | null>(null);
  // Inyectar servicios0000
  private vjService = inject(UsuarioService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  constructor(){
    const id= Number(this.route.snapshot.paramMap.get('id'))
    if(!isNaN(id)){
      this.obtenerVideojuego(id)
    }
  }

// Obtener videojuego y actualizar la Signal
  obtenerVideojuego(id: number) {
    this.vjService.getById(id).subscribe((data: UsuarioModel) => {
      console.log(data);
      this.datos.set(data); 
    });
  }

  goBack(): void {
    this.router.navigate(['/ticket/']);
  }
}
