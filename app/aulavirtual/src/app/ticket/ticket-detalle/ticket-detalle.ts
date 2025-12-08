import { Component, inject, signal } from '@angular/core';
import { TicketModel } from '../../share/models/TicketModel';
import { TicketService } from '../../share/services/api/ticket.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoriaModel } from '../../share/models/CategoriaModel';
import { ValoracionService } from '../../share/services/api/valoracion.service';

@Component({
  selector: 'app-ticket-detalle',
  standalone: false,
  templateUrl: './ticket-detalle.html',
  styleUrl: './ticket-detalle.css',
})
export class TicketDetalle {
  // Signal para almacenar los datos del videojuego
  categoria = "";
  datos = signal<TicketModel | null>(null);
  // Inyectar servicios0000
  private vjService = inject(TicketService);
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
    this.vjService.getById(id).subscribe((data: TicketModel) => {
      console.log(data);
      this.datos.set(data); 
    });
  }

  goBack(): void {
    this.router.navigate(['/ticket/']);
  }

  estrellas(){
    var star = "";
    for(let i=0; i < (this.datos()?.valoracion?.puntaje || 0); i++){
      star += "★";
    }
    
    return star;
  }

  resolverTicket() {
  const ticket = this.datos();

  if (!ticket) return;

  console.log("Resolviendo ticket:", ticket.id);

  this.vjService.resolverTicket(ticket.id).subscribe({
    next: (resp: any) => {
      console.log("Ticket resuelto:", resp);

      // ✅ Actualizar estado en pantalla sin recargar
      this.datos.set({
        ...ticket,
        estado: "Resuelto",
        fecha_cierre: new Date()
      });

    },
    error: (err: any) => {
      console.error("Error al resolver el ticket:", err);
    }
  });
}


}
