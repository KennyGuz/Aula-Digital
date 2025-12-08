import { Component, signal } from '@angular/core';
import { CategoriaModel } from '../../share/models/CategoriaModel';
import { CategoriaService } from '../../share/services/api/categotia.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketService } from '../../share/services/api/ticket.service';
import { TicketModel } from '../../share/models/TicketModel';
import { AsignacionService } from '../../share/services/api/asignacion.service';

@Component({
  selector: 'app-ticket-pendiente',
  standalone: false,
  templateUrl: './ticket-pendiente.html',
  styleUrl: './ticket-pendiente.css',
})
export class TicketPendiente {
   datos = signal<TicketModel[]>([]);
   numero = 0 
   
  constructor(
    private vjService: TicketService, 
    private router: Router,
    private route : ActivatedRoute,
    private asignacionService: AsignacionService
  ){
      this.listTickets()
    }


  listTickets(){
    this.vjService.get().subscribe((respuesta: TicketModel[]) => {
      
      var soloPendientes = respuesta.filter(
        tp => tp.estado === 'Pendiente'
      )
      console.log(soloPendientes);
      this.datos.set(soloPendientes);
    })
  }

  detalle(id: number){
    this.router.navigate(['/ticket', id]);
  }

  actualizarCategoria(id: number){
    this.router.navigate(['/update/', id]),
    { relativeTo: this.route };
  }

  runAutotriage() {
    this.asignacionService.autoAssignAll().subscribe({
      next: (res : any) => {
        console.log('Resultado autotriage:', res);
        alert('Autotriage ejecutado correctamente');
        this.listTickets();
      },
      error: (err : any) => {
        console.error('Error autotriage:', err);
        alert('Error al ejecutar autotriage');
      }
    });
  }


  
}
