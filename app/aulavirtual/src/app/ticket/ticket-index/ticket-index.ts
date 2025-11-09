import { Component, signal } from '@angular/core';
import { TicketModel } from '../../share/models/TicketModel';
import { TicketService } from '../../share/services/api/ticket.service';
import { Route, Router } from '@angular/router';


@Component({
  selector: 'app-ticket-index',
  standalone: false,
  templateUrl: './ticket-index.html',
  styleUrl: './ticket-index.css',
})
export class TicketIndex {
  datos = signal<TicketModel[]>([]);

  constructor(private vjService: TicketService, 
    private router: Router){
      this.listTickets()
    }

  listTickets(){
    this.vjService.get().subscribe((respuesta: TicketModel[]) => {
      console.log(respuesta);
      this.datos.set(respuesta);
    })
  }

  detalle(id: number){
    this.router.navigate(['/ticket', id]);
  }
}
