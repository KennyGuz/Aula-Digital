import { Component, inject, signal } from '@angular/core';
import { NotificacionModel } from '../../share/models/Notificacion';
import { NotificacionService } from '../../share/services/api/notificacion.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-notificacion-detalle',
  standalone: false,
  templateUrl: './notificacion-detalle.html',
  styleUrl: './notificacion-detalle.css',
})
export class NotificacionDetalle {
datos = signal<NotificacionModel | null>(null);
  // Inyectar servicios0000
  private vjService = inject(NotificacionService);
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
    this.vjService.getById(id).subscribe((data: NotificacionModel) => {
      console.log(data);
      this.datos.set(data); 
    });
  }

  goBack(): void {
    this.router.navigate(['/notificacion/']);
  }
}
