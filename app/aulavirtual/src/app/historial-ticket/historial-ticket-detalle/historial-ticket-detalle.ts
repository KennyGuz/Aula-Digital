import { Component, inject, signal } from '@angular/core';
import { HistorialTicketModel } from '../../share/models/HistorialTicketModel';
import { HistorialTicketService } from '../../share/services/api/historialtocket.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-historial-ticket-detalle',
  standalone: false,
  templateUrl: './historial-ticket-detalle.html',
  styleUrl: './historial-ticket-detalle.css',
})
export class HistorialTicketDetalle {

    datos = signal<HistorialTicketModel | null>(null);
  // Inyectar servicios0000
  private vjService = inject(HistorialTicketService);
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
    this.vjService.getById(id).subscribe((data: HistorialTicketModel) => {
      console.log(data);
      this.datos.set(data); 
    });
  }

  goBack(): void {
    this.router.navigate(['/ticket/']);
  }
}
