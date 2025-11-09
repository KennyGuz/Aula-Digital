import { Component, signal } from '@angular/core';
import { AsignacionModel } from '../../share/models/AsignacionesModel';
import { TicketService } from '../../share/services/api/ticket.service';
import { Router } from '@angular/router';
import { TicketModel } from '../../share/models/TicketModel';
import { AsignacionService } from '../../share/services/api/asignacion.service';

@Component({
  selector: 'app-asignacion-index',
  standalone: false,
  templateUrl: './asignacion-index.html',
  styleUrl: './asignacion-index.css',
})
export class AsignacionIndex {
  datos = signal<AsignacionModel[]>([]);

  constructor(private vjService: AsignacionService, 
    private router: Router){
      this.listTickets()
    }

  listTickets(){
    this.vjService.get().subscribe((respuesta: AsignacionModel[]) => {
      console.log(respuesta);
      this.datos.set(respuesta);
    })
  }
}
