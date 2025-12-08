import { Component, inject, signal } from '@angular/core';
import { TicketModel } from '../../share/models/TicketModel';

import { TicketService } from '../../share/services/api/ticket.service';
import { Route, Router } from '@angular/router';
import { AuthenticationService } from '../../share/services/app/authentication.service';
import { AsignacionService } from '../../share/services/api/asignacion.service';
import { AsignacionModel } from '../../share/models/AsignacionesModel';

@Component({
  selector: 'app-ticket-index',
  standalone: false,
  templateUrl: './ticket-index.html',
  styleUrl: './ticket-index.css',
})
export class TicketIndex {
  datos = signal<TicketModel[]>([]);
  private authService = inject(AuthenticationService);
  readonly isAuthenticated = this.authService.authenticated;
  get usuario(){
    return this.authService.usuario();
  }

  constructor(private vjService: TicketService, private asignacionService: AsignacionService ,private router: Router) {
    this.listTickets();
  }

  listTickets() {
    this.vjService.get().subscribe((respuesta: TicketModel[]) => {
      const user = this.authService.usuario();
      var list;
      if(user?.rol === 'Cliente'){
        list = respuesta.filter(t => t.id_solicitante === user?.id);
      }

      if(user?.rol === 'Tecnico'){
        list = respuesta;
      }

      if(user?.rol === 'Administrador'){
        list = respuesta;
      }

      
      this.datos.set(list as any);
    });
  }

  detalle(id: number) {
    this.router.navigate(['/ticket', id]);
  }
}
